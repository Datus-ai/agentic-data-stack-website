const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const settings = require('../../content/analytics-settings.json');
const source = fs.readFileSync('public/analytics.js', 'utf8');

function browser({host = 'agenticdatastack.org', locale = 'en', canonical = 'https://agenticdatastack.org/newsletter/confirmed?token=private#email', id = settings.measurementId} = {}) {
  const events = {}, scripts = [];
  const document = {
    currentScript: { getAttribute: () => id },
    documentElement: { lang: locale },
    referrer: 'https://example.org/story?email=private@example.org#private',
    querySelector: () => ({href: canonical}),
    createElement: () => ({}),
    head: { appendChild: node => scripts.push(node) },
    addEventListener: (name, handler) => { events[name] = handler; },
  };
  const window = {};
  const context = vm.createContext({ window, document, URL, Date,
    location: { hostname: host, protocol: 'https:', origin: 'https://' + host } });
  vm.runInContext(source, context);
  return {window, events, scripts, context, calls: () => (window.dataLayer || []).map(args => Array.from(args))};
}

function form({resource = false, consent = false, placement = 'footer', valid = true, action = 'https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack'} = {}) {
  return {
    tagName: 'FORM', action,
    checkValidity: () => valid,
    classList: {contains: value => resource && value === 'resource-request-form'},
    closest: selector => ({footer: 'footer', hero: '.home-hero', article: 'article'}[placement] === selector ? {} : null),
    querySelector: selector => {
      assert.equal(selector, 'input[type="checkbox"][name="metadata__newsletter_consent"]');
      return {checked: consent};
    },
    get elements() { throw Error('Analytics must not inspect personal fields'); },
  };
}

test('production loader sends one sanitized pageview configuration, even on confirmation URLs', () => {
  const b = browser();
  assert.equal(b.scripts.length, 1);
  assert.equal(b.scripts[0].src, 'https://www.googletagmanager.com/gtag/js?id=' + settings.measurementId);
  const config = b.calls().find(call => call[0] === 'config');
  assert.equal(config[2].page_location, 'https://agenticdatastack.org/newsletter/confirmed');
  assert.equal(config[2].page_referrer, 'https://example.org/');
  assert.equal(b.calls().filter(call => call[0] === 'event').length, 0);
  vm.runInContext(source, b.context);
  assert.equal(b.scripts.length, 1);
  assert.equal(b.calls().filter(call => call[0] === 'config').length, 1);
});

test('preview hosts and invalid measurement IDs generate no Analytics traffic', () => {
  for (const options of [{host: 'localhost'}, {host: '127.0.0.1'}, {host: 'preview.example.org'}, {id: ''}]) {
    const b = browser(options);
    assert.equal(b.scripts.length, 0);
    assert.equal(b.calls().length, 0);
    assert.equal(b.events.submit, undefined);
  }
});

test('newsletter attempts record placement and locale without interfering with native submission', () => {
  for (const placement of ['footer', 'hero', 'article', 'page']) {
    const b = browser({locale: 'zh-CN'});
    const event = {target: form({placement}), defaultPrevented: false,
      preventDefault() { throw Error('Tracking must not block Buttondown'); }};
    b.events.submit(event);
    const call = b.calls().at(-1);
    assert.equal(call[1], 'newsletter_signup_submit');
    assert.equal(call[2].form_location, placement);
    assert.equal(call[2].site_language, 'zh');
    assert.equal(call[2].newsletter_opt_in, true);
    assert.equal(Object.keys(call[2]).sort().join(','), 'form_location,newsletter_opt_in,site_language,transport_type');
  }
});

test('resource requests retain optional consent and never masquerade as confirmed newsletter signup', () => {
  for (const consent of [false, true]) {
    const b = browser();
    b.events.submit({target: form({resource: true, consent}), defaultPrevented: false});
    const call = b.calls().at(-1);
    assert.equal(call[1], 'resource_request_submit');
    assert.equal(call[2].newsletter_opt_in, consent);
  }
});

test('invalid, unrelated and cancelled forms are not counted', () => {
  const b = browser();
  for (const event of [
    {target: form({valid: false})},
    {target: form({action: 'https://example.org/api/emails/embed-subscribe/fake'})},
    {target: form({action: 'https://buttondown.com/unrelated'})},
    {target: form(), defaultPrevented: true},
  ]) b.events.submit(event);
  assert.equal(b.calls().filter(call => call[0] === 'event').length, 0);
});

test('all final exported pages load exactly one shared tracker and export its asset', () => {
  function htmlFiles(dir) {
    return fs.readdirSync(dir, {withFileTypes: true}).flatMap(entry => {
      const file = path.join(dir, entry.name);
      return entry.isDirectory() ? htmlFiles(file) : file.endsWith('.html') ? [file] : [];
    });
  }
  const files = htmlFiles('out');
  assert(files.length > 200);
  for (const file of files) {
    const html = fs.readFileSync(file, 'utf8');
    assert.equal((html.match(/src="\/analytics.js\?v=[a-f0-9]+"/g) || []).length, 1, file);
    assert(html.includes('data-measurement-id="' + settings.measurementId + '"'), file);
    assert(!html.includes('src="https://www.googletagmanager.com/gtag/js'), file + ' no duplicate loader');
  }
  assert.equal(fs.readFileSync('out/analytics.js', 'utf8'), source);
});
