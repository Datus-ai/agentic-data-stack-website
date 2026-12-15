const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const settings = require('../../content/analytics-settings.json');
const source = fs.readFileSync('public/analytics.js', 'utf8');

function browser({host = 'agenticdatastack.org', locale = 'en', canonical = 'https://agenticdatastack.org/newsletter/confirmed?token=private#email', href = canonical, toolProfile = false, framed = false, id = settings.measurementId} = {}) {
  const events = {}, scripts = [];
  const document = {
    currentScript: { getAttribute: name => name === 'data-newsletter' ? 'agentic-data-stack' : id },
    documentElement: { lang: locale },
    referrer: 'https://example.org/story?email=private@example.org#private',
    querySelector: selector => selector==='link[rel="canonical"]'?{href:canonical}:selector==='.tool-share'&&toolProfile?{}:null,
    createElement: () => ({}),
    head: { appendChild: node => scripts.push(node) },
    addEventListener: (name, handler) => { const previous=events[name]; events[name]=event=>{ if(previous)previous(event); handler(event); }; },
  };
  const window = {};
  window.self=window;window.top=framed?{}:window;
  const context = vm.createContext({ window, document, URL, Date,
    location: { hostname: host, protocol: 'https:', origin: 'https://' + host, href } });
  vm.runInContext(source, context);
  return {window, events, scripts, context, calls: () => (window.dataLayer || []).map(args => Array.from(args))};
}

function form({resource = false, consent = false, placement = 'footer', valid = true, action = 'https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack'} = {}) {
  return {
    tagName: 'FORM', action,
    checkValidity: () => valid,
    classList: {contains: value => resource && value === 'resource-request-form'},
    closest: selector => ({footer: 'footer', hero: '.home-hero', article: 'article', tool_sidebar: '.tool-aside', tool_intro: '.tool-subscribe-mobile'}[placement] === selector ? {} : null),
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
    assert.equal(typeof b.events.submit, options.id === '' ? 'function' : 'undefined');
  }
});

test('embedded pages never load GA4 or register attribution and submission handlers',()=>{
 const b=browser({framed:true,canonical:'https://agenticdatastack.org/semantic-layer-example',href:'https://agenticdatastack.org/semantic-layer-example?embed=1&via=embedded-semantic-example'});
 assert.equal(b.scripts.length,0);
 assert.equal(b.calls().length,0);
 assert.equal(b.events.submit,undefined);
 assert.equal(b.window.adsWebsiteSource,undefined);
});

test('predeclared distribution links queue static channel labels without forwarding private input', () => {
  for (const [code, channel] of [
    ['linkedin-semantic-example','linkedin'], ['dbt-semantic-example','dbt_community'],
    ['embedded-semantic-example','community_embed'],
    ['locally-optimistic-semantic-example','locally_optimistic'], ['datatalks-semantic-example','datatalks_club'],
    ['data-engineering-weekly-semantic-example','data_engineering_weekly'],
  ]) {
    const b = browser({locale:'zh-CN',canonical:'https://agenticdatastack.org/zh/semantic-layer-example',
      href:'https://agenticdatastack.org/zh/semantic-layer-example?via='+code+'&email=private@example.org&token=private&utm_source=private#private'});
    const events=b.calls().filter(c=>c[0]==='event');
    assert.equal(events.length,1);
    assert.deepEqual(JSON.parse(JSON.stringify(events[0])),['event','distribution_landing',{
      distribution_channel:channel,content_campaign:'semantic_layer_example',site_language:'zh'
    }]);
    assert(!JSON.stringify(b.calls()).includes('private'));
    vm.runInContext(source,b.context);
    assert.equal(b.calls().filter(c=>c[1]==='distribution_landing').length,1);
  }
  const metabase=browser({canonical:'https://agenticdatastack.org/resources/bi-tools/metabase',
    href:'https://agenticdatastack.org/resources/bi-tools/metabase/?via=linkedin-metabase-guide'});
  assert.equal(metabase.calls().find(c=>c[1]==='distribution_landing')[2].content_campaign,'metabase_guide');
});

test('unknown, duplicate, prototype and wrong-destination distribution codes are ignored', () => {
  for(const [path,query] of [
    ['/semantic-layer-example','via=private@example.org'],
    ['/semantic-layer-example','via=__proto__'],
    ['/semantic-layer-example','via=constructor'],
    ['/semantic-layer-example','via=linkedin-semantic-example&via=dbt-semantic-example'],
    ['/semantic-layer-example','via=linkedin-semantic-example&via=linkedin-semantic-example'],
    ['/semantic-layer-example','via=LINKEDIN-SEMANTIC-EXAMPLE'],
    ['/semantic-layer-example','utm_source=linkedin'],
    ['/newsletter/confirmed','via=linkedin-semantic-example'],
    ['/resources/bi-tools/metabase','via=linkedin-semantic-example'],
  ]) {
    const b=browser({canonical:'https://agenticdatastack.org'+path,href:'https://agenticdatastack.org'+path+'?'+query});
    assert.equal(b.calls().filter(c=>c[0]==='event').length,0,path+'?'+query);
    assert.equal(b.calls().filter(c=>c[0]==='config').length,1);
  }
});

test('newsletter arrivals use fixed GA4 email campaign fields while keeping URLs sanitized', () => {
  for (const prefix of ['', '/zh']) for (const path of ['/blog/example', '/resources/semantic-layer/cube', '/semantic-layer-example', '/newsletter', '']) {
    const canonical='https://agenticdatastack.org'+prefix+path;
    const b=browser({canonical,href:canonical+'?via=biweekly-newsletter&email=private@example.org&utm_source=PRIVATE_SOURCE#PRIVATE_TOKEN'});
    const config=b.calls().find(c=>c[0]==='config')[2];
    assert.equal(config.campaign_source,'agentic_data_stack');
    assert.equal(config.campaign_medium,'email');
    assert.equal(config.campaign_name,'biweekly_digest');
    assert(!JSON.stringify(b.calls()).includes('PRIVATE'));
    assert(!JSON.stringify(b.calls()).includes('private@example'));
    assert(!config.page_location.includes('?'));
    const landing=b.calls().filter(c=>c[1]==='distribution_landing');
    assert.equal(landing.length,1);assert.equal(landing[0][2].distribution_channel,'newsletter');
    assert.equal(landing[0][2].content_campaign,'biweekly_digest');
    assert(!b.calls().some(c=>c[1]==='newsletter_signup_submit'));
  }
  for (const path of ['/newsletter/confirmed','/newsletter/submitted','/404','/images/card.png','/analytics.js']) {
    const canonical='https://agenticdatastack.org'+path;
    const b=browser({canonical,href:canonical+'?via=biweekly-newsletter'});
    assert.equal(b.calls().find(c=>c[0]==='config')[2].campaign_source,undefined);
    assert(!b.calls().some(c=>c[1]==='distribution_landing'));
  }
  for (const options of [{framed:true},{host:'localhost'}]) {
    const b=browser({...options,canonical:'https://agenticdatastack.org/newsletter',href:'https://agenticdatastack.org/newsletter?via=biweekly-newsletter'});
    assert.equal(b.calls().length,0);
  }
  const duplicate=browser({canonical:'https://agenticdatastack.org/newsletter',href:'https://agenticdatastack.org/newsletter?via=biweekly-newsletter&via=biweekly-newsletter'});
  assert.equal(duplicate.calls().find(c=>c[0]==='config')[2].campaign_source,undefined);
  const mismatch=browser({canonical:'https://agenticdatastack.org/newsletter',href:'https://agenticdatastack.org/blog/example?via=biweekly-newsletter'});
  assert.equal(mismatch.calls().find(c=>c[0]==='config')[2].campaign_source,undefined);
});

test('a tagged preview remains silent and a tagged page does not create a signup', () => {
  const href='https://agenticdatastack.org/semantic-layer-example?via=linkedin-semantic-example';
  const local=browser({host:'localhost',canonical:href,href});
  assert.equal(local.scripts.length,0);
  assert.equal(local.calls().length,0);
  const b=browser({canonical:href,href});
  assert.equal(b.calls().filter(c=>c[1]==='newsletter_signup_submit').length,0);
  b.events.submit({target:form({placement:'page'}),defaultPrevented:false});
  assert.equal(b.calls().filter(c=>c[1]==='newsletter_signup_submit').length,1);
});

test('newsletter attempts record placement and locale without interfering with native submission', () => {
  for (const placement of ['footer', 'hero', 'article', 'page', 'tool_sidebar', 'tool_intro']) {
    const b = browser({locale: 'zh-CN'});
    const event = {target: form({placement}), defaultPrevented: false,
      preventDefault() { throw Error('Tracking must not block Buttondown'); }};
    b.events.submit(event);
    const call = b.calls().at(-1);
    assert.equal(call[1], 'newsletter_signup_submit');
    assert.equal(call[2].form_location, placement);
    assert.equal(call[2].site_language, 'zh');
    assert.equal(call[2].newsletter_opt_in, true);
    assert.equal(call[2].form_kind, 'newsletter');
    assert.equal(b.calls().filter(call => call[1] === 'newsletter_signup_submit').length, 1);
    assert.equal(Object.keys(call[2]).sort().join(','), 'form_kind,form_location,newsletter_opt_in,site_language,transport_type');
  }
});

test('resource requests count a newsletter attempt only with explicit optional consent', () => {
  for (const locale of ['en', 'zh-CN']) for (const consent of [false, true]) {
    const b = browser({locale});
    const event = {target: form({resource: true, consent, placement: 'page'}), defaultPrevented: false,
      preventDefault() { throw Error('Analytics must not cancel the single native POST'); }};
    b.events.submit(event);
    const attempts = b.calls().filter(call => call[0] === 'event');
    const resourceCalls = attempts.filter(call => call[1] === 'resource_request_submit');
    const signupCalls = attempts.filter(call => call[1] === 'newsletter_signup_submit');
    assert.equal(resourceCalls.length, 1);
    assert.equal(signupCalls.length, consent ? 1 : 0);
    assert.equal(attempts.length, consent ? 2 : 1);
    for (const call of attempts) {
      assert.equal(call[2].newsletter_opt_in, consent);
      assert.equal(call[2].form_kind, 'resources');
      assert.equal(call[2].site_language, locale === 'en' ? 'en' : 'zh');
      assert.equal(call[2].form_location, 'page');
      assert(!/confirm|success/i.test(call[1]));
    }
  }
});

test('missing resource consent, invalid submissions and confirmation views never create signup attempts', () => {
  const b = browser();
  const missing = form({resource: true});
  missing.querySelector = () => null;
  b.events.submit({target: missing, defaultPrevented: false});
  b.events.submit({target: form({resource: true, consent: true, valid: false}), defaultPrevented: false});
  b.events.submit({target: form({resource: true, consent: true}), defaultPrevented: true});
  assert.equal(b.calls().filter(call => call[1] === 'newsletter_signup_submit').length, 0);
  assert.equal(b.calls().filter(call => call[1] === 'resource_request_submit').length, 1);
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

test('published content loads one shared tracker while retired comparison-index redirects do not track', () => {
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
    if (['out/compare-tools/pairs.html', 'out/zh/compare-tools/pairs.html'].includes(file)) {
      const target = file.includes('/zh/') ? '/zh/agentic-data-tools' : '/agentic-data-tools';
      assert(html.includes('name="robots" content="noindex, follow"'), file);
      assert(html.includes('http-equiv="refresh" content="0; url=' + target + '"'), file);
      assert(!html.includes('/analytics.js'), file + ' redirect must not add a second pageview');
      continue;
    }
    assert.equal((html.match(/src="\/analytics.js\?v=[a-f0-9]+"/g) || []).length, 1, file);
    assert(html.includes('data-measurement-id="' + settings.measurementId + '"'), file);
    assert(html.includes('data-newsletter="agentic-data-stack"'), file);
    assert(!html.includes('src="https://www.googletagmanager.com/gtag/js'), file + ' no duplicate loader');
  }
  assert.equal(fs.readFileSync('out/analytics.js', 'utf8'), source);
});


test('tool-profile share arrivals use static labels and only the current canonical profile',()=>{
 for(const prefix of ['', '/zh']){
  const path=prefix+'/resources/semantic-layer/cube';
  const b=browser({locale:prefix?'zh-CN':'en',toolProfile:true,canonical:'https://agenticdatastack.org'+path,href:'https://agenticdatastack.org'+path+'?via=tool-profile-share&email=private@example.org&token=private#private'});
  const events=b.calls().filter(c=>c[0]==='event');assert.equal(events.length,1);
  assert.deepEqual(JSON.parse(JSON.stringify(events[0])),['event','distribution_landing',{distribution_channel:'reader_share',content_campaign:'tool_profiles',item_id:'/resources/semantic-layer/cube',site_language:prefix?'zh':'en'}]);
  assert(!JSON.stringify(b.calls()).includes('private'));
 }
 for(const options of [
  {canonical:'https://agenticdatastack.org/newsletter',toolProfile:true},
  {canonical:'https://agenticdatastack.org/resources/semantic-layer/cube',toolProfile:false},
  {canonical:'https://agenticdatastack.org/resources/semantic-layer/cube',toolProfile:true,extra:'&via=tool-profile-share'},
  {canonical:'https://agenticdatastack.org/resources/semantic-layer/cube',toolProfile:true,path:'/resources/data-agents/datusai'},
 ]){
  const b=browser({...options,href:(options.path?'https://agenticdatastack.org'+options.path:options.canonical)+'?via=tool-profile-share'+(options.extra||'')});
  assert(!b.calls().some(c=>c[1]==='distribution_landing'));
 }
});
