/* Agentic Data Stack — site interactions (no dependencies) */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement, body = doc.body;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };
  var i18n = {}; try { i18n = JSON.parse(body.getAttribute('data-i18n') || '{}'); } catch (e) {}
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var desktop = window.matchMedia('(min-width: 861px)');

  /* header: hairline once the page scrolls */
  var header = $('.site-header');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile menu */
  var toggle = $('.menu-toggle'), menu = $('#main-menu');
  function setMenu(open) {
    if (!toggle || !menu) return;
    menu.classList.toggle('is-open', open); body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? toggle.getAttribute('data-close') : toggle.getAttribute('data-open');
  }
  if (toggle) toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  if (menu) menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  desktop.addEventListener ? desktop.addEventListener('change', function () { setMenu(false); }) : desktop.addListener(function () { setMenu(false); });

  /* Shared dropdown behavior for The Stack and Learn, including keyboard access. */
  var dropdowns=$$('.nav-learn').map(function(group){return {group:group,button:$('.nav-learn-toggle',group),menu:$('.nav-learn-menu',group),timer:null};});
  function setDropdown(item,open){
    if(!item.button||!item.menu)return;
    if(open)dropdowns.forEach(function(other){if(other!==item)setDropdown(other,false);});
    item.button.setAttribute('aria-expanded',String(open));item.menu.hidden=!open;
  }
  dropdowns.forEach(function(item){
    if(!item.button||!item.menu)return;
    item.button.addEventListener('click',function(){setDropdown(item,item.button.getAttribute('aria-expanded')!=='true');});
    item.group.addEventListener('mouseenter',function(){if(!desktop.matches)return;clearTimeout(item.timer);item.timer=setTimeout(function(){setDropdown(item,true);},120);});
    item.group.addEventListener('mouseleave',function(){if(!desktop.matches)return;clearTimeout(item.timer);item.timer=setTimeout(function(){setDropdown(item,false);},160);});
    item.group.addEventListener('focusout',function(event){if(!item.group.contains(event.relatedTarget))setDropdown(item,false);});
    item.group.addEventListener('keydown',function(event){
      if(event.key==='Escape'){setDropdown(item,false);item.button.focus();event.stopPropagation();}
      if(event.key==='ArrowDown'||event.key==='ArrowUp'){event.preventDefault();setDropdown(item,true);var links=$$('a',item.menu),index=links.indexOf(doc.activeElement);if(links.length){var next=index<0?(event.key==='ArrowDown'?0:links.length-1):(index+(event.key==='ArrowDown'?1:links.length-1))%links.length;links[next].focus();}}
    });
  });
  doc.addEventListener('click',function(event){dropdowns.forEach(function(item){if(!item.group.contains(event.target))setDropdown(item,false);});});
  doc.addEventListener('keydown',function(event){if(event.key!=='Escape')return;dropdowns.forEach(function(item){setDropdown(item,false);});if(toggle&&toggle.getAttribute('aria-expanded')==='true'){setMenu(false);toggle.focus();}});

  /* Newsletter uses Buttondown's native POST embed. Browser validation and the
     provider's response handle subscription; do not infer success from opaque CORS responses. */

  /* copy buttons on install commands */
  $$('.code-wrap .copy').forEach(function (btn) {
    var label = btn.textContent, t;
    btn.addEventListener('click', function () {
      var code = ($('code', btn.parentNode) || {}).textContent || '';
      var done = function () { btn.textContent = (i18n.copied || 'Copied') + ' ✓'; btn.classList.add('is-done'); clearTimeout(t); t = setTimeout(function () { btn.textContent = label; btn.classList.remove('is-done'); }, 1500); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code).then(done, function () {});
      else { var ta = doc.createElement('textarea'); ta.value = code; ta.style.position = 'fixed'; ta.style.opacity = '0'; body.appendChild(ta); ta.select(); try { doc.execCommand('copy'); done(); } catch (e) {} body.removeChild(ta); }
    });
  });

  /* Agent prompts: report actual clipboard success and offer manual selection on failure. */
  $$('.tool-prompt-copy').forEach(function (btn) {
    var input = doc.getElementById(btn.getAttribute('aria-controls'));
    var panel = btn.closest('.tool-agent-submission');
    var status = panel && $('.tool-prompt-status', panel);
    if (!input || !status) return;
    var zh = root.lang.toLowerCase().indexOf('zh') === 0;
    btn.addEventListener('click', function () {
      function copied() { status.textContent = zh ? '已复制，可粘贴给你的 Agent。' : 'Copied. Paste it into your agent.'; }
      function manual() {
        var details = input.closest('details');
        if (details) details.open = true;
        input.focus(); input.select();
        status.textContent = zh ? '请复制已选中的提示词，或使用下载链接。' : 'Copy the selected prompt, or use the download link.';
      }
      function fallback() {
        var text = doc.createElement('textarea');
        text.value = input.value; text.style.position = 'fixed'; text.style.opacity = '0';
        body.appendChild(text); text.select();
        var success = false;
        try { success = doc.execCommand('copy'); } catch (e) {}
        body.removeChild(text);
        if (success) { btn.focus(); copied(); } else manual();
      }
      status.textContent = '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        try { navigator.clipboard.writeText(input.value).then(copied, fallback); } catch (e) { fallback(); }
      } else fallback();
    });
  });

  /* Luma embeds fade in once loaded */
  $$('.luma-frame').forEach(function (f) { f.addEventListener('load', function () { f.classList.add('is-loaded'); }); setTimeout(function () { f.classList.add('is-loaded'); }, 4000); });

  /* event page: sticky register bar on small screens */
  var sticky = $('.sticky-cta'), heroBtn = $('.event-hero .button'), reg = $('#register');
  if (sticky && heroBtn && reg && 'IntersectionObserver' in window) {
    var past = false, atReg = false, upd = function () { sticky.classList.toggle('is-shown', past && !atReg); };
    new IntersectionObserver(function (es) { past = !es[0].isIntersecting && es[0].boundingClientRect.top < 0; upd(); }).observe(heroBtn);
    new IntersectionObserver(function (es) { atReg = es[0].isIntersecting; upd(); }, { rootMargin: '0px 0px -30% 0px' }).observe(reg);
  }

  /* long-form pages: heading anchors + table of contents highlight */
  $$('.prose h2[id], .prose h3[id]').forEach(function (h) {
    var a = doc.createElement('a'); a.className = 'heading-anchor'; a.href = '#' + h.id; a.textContent = '#'; a.setAttribute('aria-label', h.textContent); h.insertBefore(a, h.firstChild);
  });
  var tocLinks = $$('.toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var map = {}; tocLinks.forEach(function (a) { map[decodeURIComponent(a.getAttribute('href').slice(1))] = a; });
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting && map[en.target.id]) { tocLinks.forEach(function (a) { a.classList.remove('is-active'); }); map[en.target.id].classList.add('is-active'); } });
    }, { rootMargin: '-96px 0px -70% 0px' });
    Object.keys(map).forEach(function (id) { var el = doc.getElementById(id); if (el) io2.observe(el); });
  }

  /* diagrams. .is-paused: a loop has scrolled out of view. .is-live: the architecture tour may run. .in-view: line art draws in, once.
     Nothing waits on an observer to become visible: what is on screen at load is handled straight away. */
  var liveEls = $$('.hero-visual, .event-hero-art'), drawEls = $$('.event-hero-art, .event-card-art, .page-hero-art, .rail-divider');
  var onScreen = function (el) { var r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < window.innerHeight; };
  var later = window.requestAnimationFrame ? function (fn) { requestAnimationFrame(function () { requestAnimationFrame(fn); }); } : function (fn) { setTimeout(fn, 32); };
  var hasIO = 'IntersectionObserver' in window;
  var drawIO = hasIO ? new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in-view'); drawIO.unobserve(en.target); } }); }, { threshold: 0.15 }) : null;
  drawEls.forEach(function (el) {
    if (!drawIO || onScreen(el)) later(function () { el.classList.add('in-view'); });
    else drawIO.observe(el);
  });
  if (hasIO) {
    var liveIO = new IntersectionObserver(function (es) { es.forEach(function (en) { en.target.classList.toggle('is-live', en.isIntersecting); en.target.classList.toggle('is-paused', !en.isIntersecting); }); }, { threshold: 0.3 });
    liveEls.forEach(function (el) { liveIO.observe(el); });
  } else liveEls.forEach(function (el) { el.classList.add('is-live'); });

  /* reference architecture (home): the nodes are HTML, the wires are an SVG layer measured from them.
     The sentence under the diagram is its legend: each clause lights the nodes it talks about. On screen, the four clauses take turns. */
  var arch = $('.arch');
  if (arch && $('.arch-wires', arch)) (function () {
    var grid = $('.arch-grid', arch), svg = $('.arch-wires', arch), NS = 'http://www.w3.org/2000/svg';
    var wideQ = window.matchMedia('(min-width: 1101px)');
    var at = function (el) { var x = 0, y = 0, n = el; while (n && n !== grid) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; } return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight, r: x + el.offsetWidth, b: y + el.offsetHeight, cx: x + el.offsetWidth / 2, cy: y + el.offsetHeight / 2 }; };
    var el = function (cls, d, attrs) { var p = doc.createElementNS(NS, 'path'); p.setAttribute('class', cls); p.setAttribute('d', d); for (var k in attrs || {}) p.setAttribute(k, attrs[k]); svg.appendChild(p); return p; };
    var R = function (v) { return Math.round(v * 2) / 2; };
    var wire = function (d) { el('aw', d, { pathLength: 1 }); };
    var beam = function (d, w, i, sig) { var p = el('aw-beam' + (sig ? ' is-signal' : ''), d, { pathLength: 1, 'data-w': w }); p.style.setProperty('--i', i || 0); };
    var head = function (x, y, dir) {   /* small chevron pointing at (x, y) */
      var s = 4, d = dir === 'r' ? 'M' + (x - s) + ' ' + (y - s) + 'L' + x + ' ' + y + 'L' + (x - s) + ' ' + (y + s) : dir === 'l' ? 'M' + (x + s) + ' ' + (y - s) + 'L' + x + ' ' + y + 'L' + (x + s) + ' ' + (y + s) : dir === 'd' ? 'M' + (x - s) + ' ' + (y - s) + 'L' + x + ' ' + y + 'L' + (x + s) + ' ' + (y - s) : 'M' + (x - s) + ' ' + (y + s) + 'L' + x + ' ' + y + 'L' + (x + s) + ' ' + (y + s);
      el('aw-head', d);
    };
    function elbow(x1, y1, xm, x2, y2) {   /* right, turn at xm, right again: rounded corners */
      if (Math.abs(y1 - y2) < 1) return 'M' + x1 + ' ' + y1 + 'H' + x2;
      var r = Math.min(7, Math.abs(y2 - y1) / 2), s = y2 > y1 ? 1 : -1;
      return 'M' + x1 + ' ' + y1 + 'H' + (xm - r) + 'Q' + xm + ' ' + y1 + ' ' + xm + ' ' + (y1 + s * r) + 'V' + (y2 - s * r) + 'Q' + xm + ' ' + y2 + ' ' + (xm + r) + ' ' + y2 + 'H' + x2;
    }
    function draw() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      if (!wideQ.matches) { arch.classList.remove('has-wires'); return; }
      svg.setAttribute('viewBox', '0 0 ' + grid.offsetWidth + ' ' + grid.offsetHeight);
      var ag = at($('.arch-agents', arch)), md = at($('.arch-mds', arch)), inf = at($('.arch-infra', arch));
      /* pipeline: every column feeds the next through a small bus */
      var cols = $$('.arch-cols .arch-col', arch).map(function (c) { return $$('.arch-box', c).map(at); });
      for (var c = 0; c < cols.length - 1; c++) {
        var A = cols[c], B = cols[c + 1];
        var xa = R(Math.max.apply(null, A.map(function (b) { return b.r; }))), xb = R(Math.min.apply(null, B.map(function (b) { return b.x; }))), xm = R((xa + xb) / 2);
        var ys = A.concat(B).map(function (b) { return R(b.cy); });
        A.forEach(function (a) { wire('M' + R(a.r) + ' ' + R(a.cy) + 'H' + xm); });
        B.forEach(function (b) { wire('M' + xm + ' ' + R(b.cy) + 'H' + (xb - 1)); head(xb - 1, R(b.cy), 'r'); });
        wire('M' + xm + ' ' + Math.min.apply(null, ys) + 'V' + Math.max.apply(null, ys));
        B.forEach(function (b, j) { var a = A[j % A.length]; beam(elbow(R(a.r), R(a.cy), xm, xb - 1, R(b.cy)), 'pipe', c); });
      }
      /* agents <-> stack: two one-way lanes */
      var vx = R(ag.cx), y1 = R(ag.b) + 2, y2 = R(md.y) - 2;
      wire('M' + (vx - 7) + ' ' + y1 + 'V' + y2); head(vx - 7, y2, 'd'); beam('M' + (vx - 7) + ' ' + y1 + 'V' + y2, 'v-down', 0);
      wire('M' + (vx + 7) + ' ' + y2 + 'V' + y1); head(vx + 7, y1, 'u'); beam('M' + (vx + 7) + ' ' + y2 + 'V' + y1, 'v-up', 0);
      /* agents <-> agent infra */
      var hy = R(ag.cy), x1 = R(ag.r) + 2, x2 = R(inf.x) - 2;
      wire('M' + x1 + ' ' + (hy - 7) + 'H' + x2); head(x2, hy - 7, 'r'); beam('M' + x1 + ' ' + (hy - 7) + 'H' + x2, 'h-out', 0);
      wire('M' + x2 + ' ' + (hy + 7) + 'H' + x1); head(x1, hy + 7, 'l'); beam('M' + x2 + ' ' + (hy + 7) + 'H' + x1, 'h-in', 0);
      /* governance runs under the whole stack: a signal travels along its rule */
      var gov = at($('.arch-gov', arch));
      beam('M' + R(gov.x) + ' ' + R(gov.y) + 'H' + R(gov.r), 'gov', 0, true);
      arch.classList.add('has-wires');
    }
    var order = ['agents', 'context', 'data', 'gov'], k = -1, timer = null, live = false, held = false;
    function focus(g, auto) {
      if (g) arch.setAttribute('data-focus', g); else arch.removeAttribute('data-focus');
      arch.classList.toggle('is-cycling', !!(g && auto));
    }
    function tick() { k = (k + 1) % order.length; focus(order[k], true); }
    function start() { if (reduce || timer || held || !live) return; tick(); timer = setInterval(tick, 3200); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function hold(g) { held = true; stop(); focus(g, false); }
    function release() { held = false; focus(null); k = -1; setTimeout(start, 600); }
    $$('.arch-clause, .arch-box', arch).forEach(function (n) {
      var g = (n.getAttribute('data-g') || '').split(' ')[0]; if (!g) return;
      n.addEventListener('mouseenter', function () { hold(g); });
      n.addEventListener('focus', function () { hold(g); });
      n.addEventListener('blur', release);
    });
    arch.addEventListener('mouseleave', release);
    draw();
    if ('ResizeObserver' in window) { var rt; new ResizeObserver(function () { clearTimeout(rt); rt = setTimeout(draw, 80); }).observe(grid); }
    else window.addEventListener('resize', draw);
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(draw);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        live = es[0].isIntersecting;
        if (live) { if (!arch.classList.contains('is-built')) { arch.classList.add('is-built'); setTimeout(start, 1500); } else start(); }
        else { stop(); if (!held) focus(null); }
      }, { threshold: 0.35 }).observe(arch);
    } else arch.classList.add('is-built');
  })();

  /* reveal on scroll: only elements that start below the fold, once */
  if (!reduce && 'IntersectionObserver' in window) {
    var groups = ['.section-heading', '.section-heading-row', '.event-card', '.arch', '.cfp-banner', '.topic-grid > *', '.founder-grid > *', '.tool-grid > *', '.article-list > *', '.stat-row > div', '.faq-item', '.agenda-item', '.footer-action-card', '.embed-shell', '.subscribe-card', '.empty-note'];
    var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    var vh = window.innerHeight;
    groups.forEach(function (sel) {
      $$(sel).forEach(function (el) {
        if (el.getBoundingClientRect().top < vh) return;
        var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
        el.style.setProperty('--d', String(Math.min(sibs % 3, 3)));
        el.classList.add('reveal'); io.observe(el);
      });
    });
  }
})();

// Resource requests use a native Buttondown POST, including CAPTCHA and validation flows.

// Pause/resume the speaker rail in the designer static export.
document.querySelectorAll('.home-speakers').forEach(section => {
  const button=section.querySelector('.speakers-pause'), rail=section.querySelector('.speakers-window');
  button?.addEventListener('click',()=>{
    const paused=rail.classList.toggle('is-paused');
    button.setAttribute('aria-pressed',String(paused));
    button.textContent=document.documentElement.lang.startsWith('zh')?(paused?'继续滚动':'暂停滚动'):(paused?'Resume scrolling':'Pause scrolling');
  });
});

// Keep only submission intent, never email/name/company, across the native provider redirect.
(function () {
  var key = 'ads-submission-intent-v1';
  document.querySelectorAll('form[action*="buttondown.com/api/emails/embed-subscribe/"]').forEach(function (form) {
    form.addEventListener('submit', function () {
      var resource = form.classList.contains('resource-request-form');
      var checkbox = form.querySelector('input[type="checkbox"][name="metadata__newsletter_consent"]');
      try {
        sessionStorage.setItem(key, JSON.stringify({
          kind: resource ? 'resources' : 'newsletter',
          newsletter: resource ? !!(checkbox && checkbox.checked) : true,
          locale: document.documentElement.lang.startsWith('zh') ? 'zh' : 'en',
          at: Date.now()
        }));
      } catch (_) {} // Storage restrictions must not prevent the real form submission.
    });
  });
  var receipt = document.querySelector('.receipt-page');
  if (!receipt) return;
  var intent;
  try { intent = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (_) {}
  if (!intent || !['resources', 'newsletter'].includes(intent.kind) ||
      !['zh', 'en'].includes(intent.locale) || typeof intent.newsletter !== 'boolean' ||
      typeof intent.at !== 'number' || Date.now() - intent.at > 86400000 || intent.at > Date.now()) {
    // Unprefixed URLs are also the language-neutral entry points from Buttondown.
    var browserLanguage = (navigator.languages && navigator.languages[0]) || navigator.language || 'en';
    if (!document.documentElement.lang.startsWith('zh') && /^zh(?:-|$)/i.test(browserLanguage)) {
      location.replace('/zh/newsletter/' + (receipt.classList.contains('receipt-confirmed') ? 'confirmed' : 'submitted'));
    }
    return;
  }
  var confirmed = receipt.classList.contains('receipt-confirmed');
  var zh = intent.locale === 'zh';
  if (zh !== document.documentElement.lang.startsWith('zh')) {
    location.replace((zh ? '/zh' : '') + '/newsletter/' + (confirmed ? 'confirmed' : 'submitted'));
    return;
  }
  var resources = intent.kind === 'resources';
  receipt.querySelector('.receipt-title').textContent = resources
    ? (zh ? '请查收活动资料邮件。' : 'Check your inbox for the event resources.')
    : (confirmed ? (zh ? '谢谢你确认订阅。' : 'Thank you for confirming your subscription.')
      : (zh ? '请查收订阅确认邮件。' : 'Check your inbox to confirm your subscription.'));
  receipt.querySelector('.receipt-lead').textContent = resources
    ? (zh ? '杭州站 PPT 合集将通过邮件发送，请通过邮件中的链接下载。' : 'The Hangzhou slide collection will be sent by email. Follow the download link in that email.')
    : (confirmed ? (zh ? '欢迎加入 Agentic Data Stack 社区。你可以继续阅读技术文章、了解后续活动。' : 'Welcome to Agentic Data Stack. Explore technical articles and future events.')
      : (zh ? '如果这是你第一次订阅，请点击 Buttondown 确认邮件中的链接完成订阅。已经确认过的用户通常无需重复确认。' : 'If this is your first subscription, follow the link in Buttondown’s confirmation email. Previously confirmed subscribers generally do not need to confirm again.'));
  if (confirmed) {
    receipt.querySelector('.receipt-title').textContent = zh ? '邮箱已确认，请查收后续邮件' : 'Email confirmed. Please check your inbox.';
    receipt.querySelector('.receipt-lead').textContent = zh ? '如果你申请了活动资料，可在邮件中查收。' : 'If you requested event resources, please look for them in your email.';
  }
  receipt.querySelector('.receipt-verification').hidden = confirmed || !resources;
  var consent = receipt.querySelector('.receipt-consent');
  consent.hidden = !resources;
  consent.textContent = intent.newsletter
    ? (zh ? '你同时选择了订阅 Newsletter；如收到订阅确认邮件，请按提示完成确认。' : 'You also opted into the newsletter. Complete subscription confirmation if requested.')
    : (zh ? '本次申请未选择订阅 Newsletter；不会撤销你之前已有的订阅。' : 'You did not opt into the newsletter with this request. Any existing subscription is unchanged.');
})();

// Tool profile sharing: copy only the prepared reference, record intent, never publish.
(function () {
  var panel=document.querySelector('.tool-share');
  if(!panel)return;
  var zh=document.documentElement.lang.startsWith('zh'),status=panel.querySelector('.tool-share-status');
  function track(method){
    if(!window.adsAnalyticsLoaded||typeof window.gtag!=='function')return;
    var canonical=document.querySelector('link[rel="canonical"]');
    try{
      var url=new URL(canonical.href);
      if(url.origin!=='https://agenticdatastack.org'||!/^\/(?:zh\/)?resources\/[a-z0-9-]+\/[a-z0-9-]+$/.test(url.pathname))return;
      window.gtag('event','share',{method:method,content_type:'tool_profile',item_id:url.pathname.replace(/^\/zh(?=\/)/,''),site_language:zh?'zh':'en'});
    }catch(_){}
  }
  panel.querySelectorAll('.tool-share-copy').forEach(function(button){
    var input=document.getElementById(button.getAttribute('aria-controls'));
    if(!input)return;
    button.addEventListener('click',function(){
      var method=input.tagName==='TEXTAREA'?'copy_reference':'copy_link';
      function done(){status.textContent=zh?'已复制。':'Copied.';button.focus();track(method);}
      function manual(){var details=input.closest('details');if(details)details.open=true;input.focus();input.select();status.textContent=zh?'请手动复制已选中的内容。':'Copy the selected text manually.';}
      function fallback(){var el=document.createElement('textarea');el.value=input.value;el.style.position='fixed';el.style.opacity='0';document.body.appendChild(el);el.select();var ok=false;try{ok=document.execCommand('copy');}catch(_){}document.body.removeChild(el);if(ok)done();else manual();}
      status.textContent='';
      if(navigator.clipboard&&navigator.clipboard.writeText){try{navigator.clipboard.writeText(input.value).then(done,fallback);}catch(_){fallback();}}else fallback();
    });
  });
  var linkedin=panel.querySelector('.tool-share-linkedin');
  if(linkedin)linkedin.addEventListener('click',function(){track('linkedin');});
})();

// Shared Stack filters: combinable, addressable and scoped to each hub.
(function () {
  document.querySelectorAll('.discovery-hub').forEach(function (hub) {
    var form=hub.querySelector('.discovery-filters'),cards=Array.from(hub.querySelectorAll('.discovery-card'));
    var names=['category','layer','block','type','tag','q'],params=new URLSearchParams(location.search);
    names.forEach(function(name){var field=form.elements.namedItem(name);if(params.has(name))field.value=params.get(name);});
    function apply(updateURL) {
      var category=form.elements.category.value,layer=form.elements.layer.value,block=form.elements.block.value,type=form.elements.type.value,tag=form.elements.tag.value,q=form.elements.q.value.trim().toLowerCase(),count=0;
      cards.forEach(function(card){var match=(!category||card.classList.contains('category-'+category))&&(!layer||card.classList.contains('layer-'+layer))&&(!block||card.classList.contains('block-'+block))&&(!type||card.classList.contains('kind-'+type))&&(!tag||card.classList.contains('tag-'+tag))&&(!q||card.textContent.toLowerCase().includes(q));card.hidden=!match;if(match)count++;});
      hub.querySelector('.discovery-count').textContent=count+(document.documentElement.lang.startsWith('zh')?' 条内容':' entries');
      hub.querySelector('.discovery-empty').hidden=count!==0;
      if(hub.querySelector('.discovery-layer-nav')) hub.querySelectorAll('.discovery-layer-nav a').forEach(function(link){
        var isTopic=!!hub.querySelector('.discovery-topic-nav');
        var selected=(new URL(link.href,location.href).searchParams.get(isTopic?'tag':'layer')||'')===(isTopic?tag:layer);
        if(selected)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
      });
      if(hub.querySelector('.discovery-category-nav')) hub.querySelectorAll('.discovery-category-nav a').forEach(function(link){
        var selected=(new URL(link.href,location.href).searchParams.get('category')||'')===category;
        if(selected)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');
      });
      if(updateURL){var next=new URL(location.href);names.forEach(function(name){var value=form.elements.namedItem(name).value.trim();if(value)next.searchParams.set(name,value);else next.searchParams.delete(name);});history.replaceState(null,'',next.pathname+next.search+next.hash);}
    }
    form.addEventListener('submit',function(event){event.preventDefault();apply(true);});
    form.addEventListener('input',function(){apply(true);});form.addEventListener('change',function(){apply(true);});
    form.addEventListener('reset',function(){setTimeout(function(){apply(true);},0);});apply(false);
  });
})();
