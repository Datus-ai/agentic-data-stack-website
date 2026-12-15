import {fromMarkdown} from 'mdast-util-from-markdown';
import {readFile, writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

const origin = 'https://agenticdatastack.org';
export const newsletterCode = 'biweekly-newsletter';

// Match the bounded public destinations in public/analytics.js.
export function newsletterDestination(path) {
  const normalized = path.replace(/^\/zh(?=\/|$)/, '').replace(/\/$/, '');
  return /^(?:|\/(?:about|cfp|events|insights|newsletter|resources|stack|agentic-data-tools|compare-tools|semantic-layer-example|ontology-example))$/.test(normalized) ||
    /^\/(?:blog|resources|events|speakers|compare-tools)\/(?:[a-z0-9-]+\/)*[a-z0-9-]+$/.test(normalized);
}

export function newsletterLink(href) {
  if (!/^https:\/\//i.test(href) && !/^\/(?!\/)/.test(href)) return href;
  const url = new URL(href, origin);
  if (url.origin !== origin || url.username || url.password || !newsletterDestination(url.pathname)) return href;
  const path = url.pathname.replace(/^\/zh(?=\/|$)/, '').replace(/\/$/, '');
  const filters = {date: ['created_at', 'completed_at'], status: ['completed', 'all'], region: ['all', 'APAC', 'EMEA', 'AMER']};
  for (const key of new Set(url.searchParams.keys())) {
    const values = url.searchParams.getAll(key);
    if (values.length !== 1 || (key === 'via' ? values[0] !== newsletterCode :
      path !== '/semantic-layer-example' || !Object.hasOwn(filters, key) || !filters[key].includes(values[0]))) {
      throw new Error('A website link has an unapproved query parameter. Review it before preparing the email.');
    }
  }
  url.searchParams.set('via', newsletterCode);
  return url.href;
}

export function prepareNewsletterMarkdown(markdown) {
  const tree = fromMarkdown(markdown), nodes = [], imageDefinitions = new Set(), textDefinitions = new Set();
  function walk(node) {
    nodes.push(node);
    if (node.type === 'imageReference') imageDefinitions.add(node.identifier);
    if (node.type === 'linkReference') textDefinitions.add(node.identifier);
    for (const child of node.children || []) walk(child);
  }
  walk(tree);
  const patches = [];
  let alreadyTagged = 0;
  for (const node of nodes) {
    if (node.type === 'html' && /<a\b[^>]*href\s*=\s*["']?(?:https:\/\/agenticdatastack\.org(?:\/|["'])|\/(?!\/))/i.test(node.value)) {
      throw new Error('Convert first-party HTML anchors to Markdown links before preparing the email.');
    }
    if (node.type !== 'link' && !(node.type === 'definition' && textDefinitions.has(node.identifier))) continue;
    const target = newsletterLink(node.url);
    if (target === node.url) {
      if (target.startsWith(origin + '/') && new URL(target).searchParams.get('via') === newsletterCode) alreadyTagged++;
      continue;
    }
    if (node.type === 'definition' && imageDefinitions.has(node.identifier)) {
      throw new Error('An image and text link share a website reference. Use separate references before tagging.');
    }
    const start = node.position.start.offset, end = node.position.end.offset;
    const raw = markdown.slice(start, end);
    let destinationStart;
    if (node.type === 'definition') {
      const prefix = /^\[(?:\\.|[^\]])*\]:\s*/.exec(raw);
      if (!prefix) throw new Error('Unsupported Markdown reference destination.');
      destinationStart = start + prefix[0].length;
    } else if (raw.startsWith('<')) {
      patches.push({start, end, replacement: '<' + target + '>'});
      continue;
    } else {
      const labelEnd = node.children.at(-1)?.position.end.offset ?? start + 1;
      const open = markdown.indexOf('(', labelEnd);
      if (open < labelEnd || open >= end) throw new Error('Unsupported Markdown link destination.');
      destinationStart = open + 1;
      while (/\s/.test(markdown[destinationStart] || '') && destinationStart < end) destinationStart++;
    }
    let destinationEnd = destinationStart;
    if (markdown[destinationStart] === '<') {
      destinationEnd = markdown.indexOf('>', destinationStart) + 1;
      if (destinationEnd <= destinationStart || destinationEnd > end) throw new Error('Unclosed Markdown link destination.');
    } else {
      let depth = 0;
      for (; destinationEnd < end; destinationEnd++) {
        const char = markdown[destinationEnd];
        if (char === '\\') { destinationEnd++; continue; }
        if (char === '(') depth++;
        else if (char === ')') { if (depth === 0) break; depth--; }
        else if (/\s/.test(char) && depth === 0) break;
      }
    }
    patches.push({start: destinationStart, end: destinationEnd, replacement: '<' + target + '>'});
  }
  let body = markdown;
  for (const patch of patches.sort((a, b) => b.start - a.start)) body = body.slice(0, patch.start) + patch.replacement + body.slice(patch.end);
  return {body, taggedDestinations: patches.length, alreadyTagged};
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length !== 4 || args[0] !== '--input' || args[2] !== '--output') {
    throw new Error('Usage: node scripts/prepare-newsletter-links.mjs --input draft.md --output new-tagged-draft.md');
  }
  const input = resolve(args[1]), output = resolve(args[3]);
  if (input === output) throw new Error('Use a separate output file; the original draft is never overwritten.');
  const result = prepareNewsletterMarkdown(await readFile(input, 'utf8'));
  await writeFile(output, result.body, {flag: 'wx'});
  console.log(JSON.stringify({output, taggedDestinations: result.taggedDestinations, alreadyTagged: result.alreadyTagged, networkRequests: 0}));
}
if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
