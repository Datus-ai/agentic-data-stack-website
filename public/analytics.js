// Shared by the Next.js prototype and the designer static export.
(function () {
  'use strict';
  var script = document.currentScript;
  var id = script && script.getAttribute('data-measurement-id');
  // Preview builds and repeat execution must not generate production traffic.
  if (location.hostname !== 'agenticdatastack.org' || location.protocol !== 'https:' ||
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
  } catch (_) {}
  var referrer = '';
  try { referrer = new URL(document.referrer).origin + '/'; } catch (_) {}
  window.gtag('js', new Date());
  window.gtag('config', id, {page_location: page.href, page_referrer: referrer});
  // Public, predeclared distribution links only. Never forward arbitrary query
  // values, including free-form UTM values, tokens or email addresses.
  var distributionLinks = {
    'linkedin-metabase-guide': ['linkedin', 'metabase_guide', '/resources/bi-tools/metabase'],
    'linkedin-semantic-example': ['linkedin', 'semantic_layer_example', '/semantic-layer-example'],
    'dbt-semantic-example': ['dbt_community', 'semantic_layer_example', '/semantic-layer-example'],
    'locally-optimistic-semantic-example': ['locally_optimistic', 'semantic_layer_example', '/semantic-layer-example'],
    'datatalks-semantic-example': ['datatalks_club', 'semantic_layer_example', '/semantic-layer-example'],
    'data-engineering-weekly-semantic-example': ['data_engineering_weekly', 'semantic_layer_example', '/semantic-layer-example']
  };
  try {
    var arrival = new URL(location.href);
    var codes = arrival.searchParams.getAll('via');
    var code = codes.length === 1 ? codes[0] : '';
    var distribution = Object.prototype.hasOwnProperty.call(distributionLinks, code) ? distributionLinks[code] : null;
    var arrivalPath = arrival.pathname.replace(/^\/zh(?=\/)/, '').replace(/\/$/, '');
    var toolProfileShare = code === 'tool-profile-share' &&
      /^\/(?:zh\/)?resources\/[a-z0-9-]+\/[a-z0-9-]+$/.test(page.pathname) &&
      arrivalPath === page.pathname.replace(/^\/zh(?=\/)/, '').replace(/\/$/, '') &&
      !!document.querySelector('.tool-share');
    if (toolProfileShare) {
      window.gtag('event', 'distribution_landing', {
        distribution_channel: 'reader_share', content_campaign: 'tool_profiles',
        item_id: page.pathname.replace(/^\/zh(?=\/)/, ''),
        site_language: document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'
      });
    }
    if (distribution && arrivalPath === distribution[2]) {
      // This records a tagged page load, not proof that the named community
      // endorsed the resource, nor a confirmed newsletter subscription.
      window.gtag('event', 'distribution_landing', {
        distribution_channel: distribution[0],
        content_campaign: distribution[1],
        site_language: document.documentElement.lang.startsWith('zh') ? 'zh' : 'en'
      });
    }
  } catch (_) {}
  var loader = document.createElement('script');
  loader.async = true;
  loader.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
  document.head.appendChild(loader);

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!form || form.tagName !== 'FORM' || event.defaultPrevented || !form.checkValidity()) return;
    var action;
    try { action = new URL(form.action); } catch (_) { return; }
    if (action.origin !== 'https://buttondown.com' || !action.pathname.startsWith('/api/emails/embed-subscribe/')) return;
    var resource = form.classList.contains('resource-request-form');
    var consent = form.querySelector('input[type="checkbox"][name="metadata__newsletter_consent"]');
    var placement = form.closest('footer') ? 'footer' :
      form.closest('.home-hero') ? 'hero' : form.closest('article') ? 'article' : 'page';
    // These are attempts, not confirmed subscriptions or successful deliveries.
    // Never serialize FormData, input values, query strings or email addresses.
    window.gtag('event', resource ? 'resource_request_submit' : 'newsletter_signup_submit', {
      form_location: placement,
      site_language: document.documentElement.lang.startsWith('zh') ? 'zh' : 'en',
      newsletter_opt_in: resource ? !!(consent && consent.checked) : true,
      transport_type: 'beacon'
    });
  });
})();
