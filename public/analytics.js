// Preserve only a recognized public link label for the next native form submission.
// This runs independently of GA4; it never reads subscriber input or sends a request.
(function () {
  'use strict';
  if (window.self !== window.top || location.hostname !== 'agenticdatastack.org' || location.protocol !== 'https:' ||
      window.adsSignupSourceLoaded) return;
  window.adsSignupSourceLoaded = true;
  var script = document.currentScript;
  var newsletter = script && script.getAttribute('data-newsletter');
  var key = 'ads-website-source-v1', ttl = 30 * 60 * 1000;
  var distributionLinks = {
    'biweekly-newsletter': ['newsletter', 'biweekly_digest', null],
    'linkedin-metabase-guide': ['linkedin', 'metabase_guide', '/resources/bi-tools/metabase'],
    'linkedin-semantic-example': ['linkedin', 'semantic_layer_example', '/semantic-layer-example'],
    'embedded-semantic-example': ['community_embed', 'semantic_layer_example', '/semantic-layer-example'],
    'embedded-semantic-newsletter': ['community_embed', 'semantic_layer_example', '/newsletter'],
    'dbt-semantic-example': ['dbt_community', 'semantic_layer_example', '/semantic-layer-example'],
    'locally-optimistic-semantic-example': ['locally_optimistic', 'semantic_layer_example', '/semantic-layer-example'],
    'datatalks-semantic-example': ['datatalks_club', 'semantic_layer_example', '/semantic-layer-example'],
    'data-engineering-weekly-semantic-example': ['data_engineering_weekly', 'semantic_layer_example', '/semantic-layer-example']
  };
  // Keep these public page families aligned with scripts/prepare-newsletter-links.mjs.
  // Confirmation/redirect endpoints, assets and free-form destinations are excluded.
  function newsletterDestination(path) {
    return /^(?:|\/(?:about|cfp|events|insights|newsletter|resources|stack|agentic-data-tools|compare-tools|semantic-layer-example|ontology-example))$/.test(path) ||
      /^\/(?:blog|resources|events|speakers|compare-tools)\/(?:[a-z0-9-]+\/)*[a-z0-9-]+$/.test(path);
  }
  function labels(code) {
    if (code === 'tool-profile-share') return ['reader_share', 'tool_profiles'];
    return Object.prototype.hasOwnProperty.call(distributionLinks, code) ? distributionLinks[code].slice(0, 2) : null;
  }
  function valid(record) {
    return record && typeof record.at === 'number' && isFinite(record.at) &&
      record.at <= Date.now() && Date.now() - record.at <= ttl &&
      typeof record.code === 'string' && labels(record.code);
  }
  var current = null, memory = null;
  try {
    var arrival = new URL(location.href);
    var canonical = document.querySelector('link[rel="canonical"]');
    var page = canonical && new URL(canonical.href);
    var codes = arrival.searchParams.getAll('via');
    var code = codes.length === 1 ? codes[0] : '';
    var path = arrival.pathname.replace(/^\/zh(?=\/|$)/, '').replace(/\/$/, '');
    var pagePath = page && page.pathname.replace(/^\/zh(?=\/|$)/, '').replace(/\/$/, '');
    var known = Object.prototype.hasOwnProperty.call(distributionLinks, code) ? distributionLinks[code] : null;
    var tool = code === 'tool-profile-share' && /^\/resources\/[a-z0-9-]+\/[a-z0-9-]+$/.test(path) &&
      !!document.querySelector('.tool-share');
    var newsletterLink = code === 'biweekly-newsletter' && newsletterDestination(path);
    if (page && page.origin === arrival.origin && path === pagePath && (tool || newsletterLink || (known && path === known[2]))) {
      var pair = labels(code);
      current = {channel: pair[0], campaign: pair[1]};
      if (tool) current.itemId = path;
      memory = {code: code, at: Date.now()};
      try { sessionStorage.setItem(key, JSON.stringify(memory)); } catch {}
    }
  } catch {}
  function signupSource() {
    var saved;
    try {
      saved = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (!valid(saved)) { sessionStorage.removeItem(key); saved = null; }
    } catch {}
    var pair = labels((valid(saved) ? saved : valid(memory) ? memory : {}).code);
    return pair ? {channel: pair[0], campaign: pair[1]} : {channel: 'unattributed', campaign: 'none'};
  }
  window.adsWebsiteSource = {current: function () { return current; }};
  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || form.tagName !== 'FORM' || event.defaultPrevented || !form.checkValidity() ||
        !/^[a-z0-9-]+$/.test(newsletter || '')) return;
    var action;
    try { action = new URL(form.action); } catch { return; }
    var resource = form.classList.contains('resource-request-form');
    if ((!resource && !form.classList.contains('compact-subscribe')) ||
        action.origin !== 'https://buttondown.com' || action.username || action.password ||
        action.pathname !== '/api/emails/embed-subscribe/' + newsletter) return;
    try {
      var source = signupSource();
      var placement = form.closest('footer') ? 'footer' : form.closest('.home-hero') ? 'hero' : form.closest('.tool-aside') ? 'tool_sidebar' : form.closest('.tool-subscribe-mobile') ? 'tool_intro' : form.closest('article') ? 'article' : 'page';
      var values = {website_source: source.channel, website_campaign: source.campaign,
        website_form_location: placement, website_form_kind: resource ? 'resources' : 'newsletter'};
      Object.keys(values).forEach(function (name) {
        var fieldName = 'metadata__' + name;
        var field = form.querySelector('input[name="' + fieldName + '"]');
        if (field && field.type !== 'hidden') return;
        if (!field) {
          field = document.createElement('input'); field.type = 'hidden'; field.name = fieldName;
          form.appendChild(field);
        }
        field.value = values[name];
      });
    } catch {} // Metadata must never prevent the native Buttondown submission.
  });
})();

// Shared by the Next.js prototype and the designer static export.
(function () {
  'use strict';
  var script = document.currentScript;
  var id = script && script.getAttribute('data-measurement-id');
  // Preview builds and repeat execution must not generate production traffic.
  if (window.self !== window.top || location.hostname !== 'agenticdatastack.org' || location.protocol !== 'https:' ||
      !/^G-[A-Z0-9]+$/.test(id || '') || window.adsAnalyticsLoaded) return;
  window.adsAnalyticsLoaded = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  // Use the published canonical without query strings or fragments. In particular,
  // provider confirmation URLs must not send their query values to Analytics.
  var page = new URL(location.origin);
  var canonical = document.querySelector('link[rel="canonical"]');
  try {
    var candidate = new URL(canonical && canonical.href);
    if (candidate.origin === location.origin) page.pathname = candidate.pathname;
  } catch {}
  var referrer = '';
  try { referrer = new URL(document.referrer).origin + '/'; } catch {}
  window.gtag('js', new Date());
  var distribution = null;
  try { distribution = window.adsWebsiteSource && window.adsWebsiteSource.current(); } catch {}
  var configuration = {page_location: page.href, page_referrer: referrer};
  // Fixed email campaign fields survive the sanitized page URL. Never use raw UTMs.
  if (distribution && distribution.channel === 'newsletter' && distribution.campaign === 'biweekly_digest') {
    configuration.campaign_source = 'agentic_data_stack';
    configuration.campaign_medium = 'email';
    configuration.campaign_name = 'biweekly_digest';
  }
  window.gtag('config', id, configuration);
  // Public, predeclared distribution links only. Never forward arbitrary query
  // values, including free-form UTM values, tokens or email addresses.
  try {
    if (distribution) {
      var payload = {distribution_channel: distribution.channel, content_campaign: distribution.campaign,
        site_language: document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'};
      if (distribution.itemId) payload.item_id = distribution.itemId;
      window.gtag('event', 'distribution_landing', payload);
    }
  } catch {}
  var loader = document.createElement('script');
  loader.async = true;
  loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(loader);

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || form.tagName !== 'FORM' || event.defaultPrevented || !form.checkValidity()) return;
    var action;
    try { action = new URL(form.action); } catch { return; }
    if (action.origin !== 'https://buttondown.com' || !action.pathname.startsWith('/api/emails/embed-subscribe/')) return;
    var resource = form.classList.contains('resource-request-form');
    var consent = form.querySelector('input[type="checkbox"][name="metadata__newsletter_consent"]');
    var placement = form.closest('footer') ? 'footer' :
      form.closest('.home-hero') ? 'hero' : form.closest('.tool-aside') ? 'tool_sidebar' : form.closest('.tool-subscribe-mobile') ? 'tool_intro' : form.closest('article') ? 'article' : 'page';
    // These are attempts, not confirmed subscriptions or successful deliveries.
    // Never serialize FormData, input values, query strings or email addresses.
    var payload = {
      form_location: placement,
      form_kind: resource ? 'resources' : 'newsletter',
      site_language: document.documentElement.lang.startsWith('zh') ? 'zh' : 'en',
      newsletter_opt_in: resource ? !!(consent && consent.checked) : true,
      transport_type: 'beacon'
    };
    if (resource) window.gtag('event', 'resource_request_submit', payload);
    // One native POST can request a resource and explicitly request a newsletter.
    if (payload.newsletter_opt_in) window.gtag('event', 'newsletter_signup_submit', payload);
  });
})();
