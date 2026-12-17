// Share only the current discovery form's public filters. No storage or telemetry.
(function (root) {
  'use strict';
  var names = ['category', 'layer', 'block', 'type', 'tag', 'q'];
  function shareURL(path, values, options) {
    if (!/^\/(?:zh\/)?(?:agentic-data-tools|insights|resources)$/.test(path)) throw new Error('Unknown discovery page');
    var url = new URL('https://agenticdatastack.org' + path);
    names.forEach(function (name) {
      var value = String(values[name] || '').trim();
      if (!value) return;
      if (name === 'q') {
        if (value.length > 160 || /[\u0000-\u001f\u007f]/.test(value)) throw new Error('Search is too long');
      } else if (!(options[name] || []).includes(value)) return;
      url.searchParams.set(name, value);
    });
    return url.href;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {shareURL: shareURL};
  if (!root.document) return;
  root.document.querySelectorAll('.discovery-hub').forEach(function (hub) {
    var form = hub.querySelector('.discovery-filters'), button = hub.querySelector('.discovery-share-button');
    if (!form || !button) return;
    var status = hub.querySelector('.discovery-share-status'), manual = hub.querySelector('.discovery-share-manual');
    var input = manual.querySelector('input'), zh = root.document.documentElement.lang.startsWith('zh');
    var revision = 0;
    function clear() { revision++; status.textContent = ''; manual.hidden = true; input.value = ''; }
    form.addEventListener('input', clear); form.addEventListener('change', clear); form.addEventListener('reset', clear);
    button.hidden = false;
    button.addEventListener('click', function () {
      clear();
      var values = {}, options = {}, version = revision;
      names.forEach(function (name) {
        var field = form.elements.namedItem(name);
        values[name] = field ? field.value : '';
        if (field && field.options) options[name] = Array.from(field.options).map(function (option) { return option.value; });
      });
      var link;
      try { link = shareURL(root.location.pathname.replace(/\/$/, ''), values, options); }
      catch { status.textContent = zh ? '请缩短关键词后再复制链接。' : 'Shorten the search before copying a link.'; return; }
      function fallback() {
        if (version !== revision) return;
        input.value = link; manual.hidden = false; input.focus(); input.select();
        status.textContent = zh ? '请选择并复制下方链接。' : 'Select and copy the link below.';
      }
      try {
        var clipboard = root.navigator.clipboard;
        if (!clipboard || !clipboard.writeText) { fallback(); return; }
        Promise.resolve(clipboard.writeText(link)).then(function () {
          if (version === revision) status.textContent = zh ? '链接已复制' : 'Link copied';
        }, fallback);
      } catch { fallback(); }
    });
  });
})(typeof window === 'undefined' ? globalThis : window);
