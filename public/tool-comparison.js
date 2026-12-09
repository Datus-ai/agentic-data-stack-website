(async function () {
  'use strict';
  function normalizeSelection(raw, known) {
    return String(raw || '').split(',').filter(function (id, index, all) {
      return known.has(id) && all.indexOf(id) === index;
    }).slice(0, 3);
  }
  function comparisonUrl(origin, path, ids, allowedPairs) {
    var url = new URL(path, origin);
    if (ids.length === 2 && allowedPairs && allowedPairs.has(ids.slice().sort().join('-vs-'))) url.pathname = path + '/' + ids.slice().sort().join('-vs-');
    else if (ids.length) url.searchParams.set('tools', ids.join(','));
    return url.href;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = {normalizeSelection: normalizeSelection, comparisonUrl: comparisonUrl};
  if (typeof document === 'undefined') return;
  var panel = document.querySelector('.tool-comparison');
  if (!panel) return;
  var zh = document.documentElement.lang.indexOf('zh') === 0;
  var sources = new Map();
  var packed = document.getElementById('comparison-catalog-data');
  var staticTools = panel.getAttribute('data-comparison-tools');
  var originalIds = String(staticTools || '').split(',');
  if (packed) {
    try {
      var data = JSON.parse(packed.textContent);
      Object.keys(data).forEach(function (id) {sources.set(id, data[id]);});
    } catch {return;}
  } else if (panel.getAttribute('data-comparison-catalog-url')) {
    try {
      var response = await fetch(panel.getAttribute('data-comparison-catalog-url'));
      if (!response.ok) return;
      var sharedCatalog = await response.json();
      Object.keys(sharedCatalog).forEach(function (id) {sources.set(id, sharedCatalog[id]);});
    } catch {return;}
  } else {
    panel.querySelectorAll('.comparison-source').forEach(function (source) {sources.set(source.id.replace('comparison-source-', ''), source);});
  }
  var known = new Set(sources.keys());
  var allowedPairs = new Set();
  try { var listed = document.getElementById('comparison-permalink-data');if (listed) allowedPairs = new Set(JSON.parse(listed.textContent)); } catch { /* Keep all comparisons available through parameter URLs. */ }
  var selects = Array.from(panel.querySelectorAll('.comparison-controls select'));
  var form = panel.querySelector('.comparison-controls');
  var status = panel.querySelector('.comparison-status');
  var results = panel.querySelector('.comparison-results');
  var table = results.querySelector('.comparison-table');
  var show = panel.querySelector('.comparison-show');
  var copy = panel.querySelector('.comparison-copy');
  var fallback = panel.querySelector('.comparison-copy-fallback');
  var fallbackInput = panel.querySelector('.comparison-copy-url');
  var ids = normalizeSelection(staticTools || new URLSearchParams(location.search).get('tools'), known);
  var path = zh ? '/zh/compare-tools' : '/compare-tools';
  var alternate = zh ? '/compare-tools' : '/zh/compare-tools';
  var languageLinks = Array.from(document.querySelectorAll('.site-header a')).filter(function (link) {return new URL(link.href, location.href).pathname === alternate;});
  var copyRevision = 0;
  function render(updateUrl) {
    copyRevision++;
    fallback.hidden = true;
    selects.forEach(function (select, index) {select.value = ids[index] || '';});
    if (staticTools) {
      // Keep the published table, title and canonical consistent until submit.
      var changed = ids.slice().sort().join(',') !== originalIds.slice().sort().join(',');
      show.disabled = ids.length < 2;
      copy.disabled = ids.length < 2 || changed;
      status.textContent = changed ? (zh ? '选择已更改，点击“查看对比”应用新的选择。' : 'Selection changed. Choose Compare tools to apply it.') : (zh ? '可直接更换工具，或添加第三个工具。' : 'Change either tool or add a third candidate.');
      return;
    }
    table.querySelectorAll('.comparison-value').forEach(function (cell) {cell.remove();});
    ids.forEach(function (id) {
      var source = sources.get(id), heading = document.createElement('th');
      if (typeof source === 'string') {
        source = new DOMParser().parseFromString(source, 'text/html').querySelector('.comparison-source');
        sources.set(id, source);
      }
      heading.className = 'comparison-value';heading.scope = 'col';
      heading.appendChild(source.querySelector('h2 a').cloneNode(true));
      table.querySelector('thead tr').appendChild(heading);
      for (var index = 0; index < 8; index++) {
        var cell = document.createElement('td');cell.className = 'comparison-value';
        var contents = source.querySelector('.comparison-field-' + index);
        Array.from(contents.childNodes).forEach(function (node) {cell.appendChild(node.cloneNode(true));});
        table.querySelector('.comparison-row-' + index).appendChild(cell);
      }
    });
    results.hidden = ids.length < 2;
    show.disabled = copy.disabled = ids.length < 2;
    status.textContent = ids.length < 2 ? (zh ? '选择至少两个工具开始对比。' : 'Choose at least two tools to start comparing.') : (zh ? '正在对比 ' + ids.length + ' 个候选工具。' : 'Comparing ' + ids.length + ' candidates.');
    table.classList.toggle('comparison-three', ids.length === 3);
    if (updateUrl) {var editable = new URL(path, location.origin);if (ids.length) editable.searchParams.set('tools',ids.join(','));history.replaceState(null,'',editable.pathname+editable.search+location.hash);}
    languageLinks.forEach(function (link) {
      link.href = comparisonUrl(location.origin, alternate, ids, allowedPairs);
    });
  }
  form.addEventListener('change', function () {
    var proposed = selects.map(function (select) {return select.value;}).filter(Boolean);
    ids = normalizeSelection(proposed.join(','), known);
    render(true);
    if (proposed.length !== ids.length) status.textContent = zh ? '这个工具已经在候选清单里，请选择不同的工具。' : 'That tool is already selected. Choose a different candidate.';
  });
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (staticTools && ids.length >= 2) {location.assign(comparisonUrl(location.origin,path,ids,allowedPairs));return;}
    if (ids.length === 2 && allowedPairs.has(ids.slice().sort().join('-vs-'))) {location.assign(comparisonUrl(location.origin,path,ids,allowedPairs));return;}
    if (ids.length >= 2) {
      var heading = panel.querySelector('#comparison-title');
      heading.focus();heading.scrollIntoView({block: 'start'});
    }
  });
  form.addEventListener('reset', function (event) {event.preventDefault();ids=[];render(true);});
  copy.addEventListener('click', async function () {
    if (ids.length < 2) return;
    var href = comparisonUrl(location.origin, path, ids, allowedPairs), revision = copyRevision;
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(href);
      if (revision === copyRevision) status.textContent = zh ? '对比链接已复制。' : 'Comparison link copied.';
    } catch {
      if (revision !== copyRevision) return;
      fallback.hidden=false;fallbackInput.value=href;fallbackInput.focus();fallbackInput.select();
      status.textContent=zh?'请复制下方链接，再分享给团队。':'Copy the link below to share it with your team.';
    }
  });
  window.addEventListener('popstate', function () {
    if (!staticTools) {ids=normalizeSelection(new URLSearchParams(location.search).get('tools'),known);render(false);}
  });
  if(!staticTools && ids.length===2 && allowedPairs.has(ids.slice().sort().join('-vs-')) && location.hash!=='#edit'){location.replace(comparisonUrl(location.origin,path,ids,allowedPairs));return;}
  render(false);
  panel.querySelector('.comparison-fallback').hidden=true;
  form.hidden=false;
})();
