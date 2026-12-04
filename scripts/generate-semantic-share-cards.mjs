// Render original, editable SVG cards through an isolated headless browser.
// Usage: node scripts/generate-semantic-share-cards.mjs http://127.0.0.1:9234
import {readFileSync, writeFileSync} from 'node:fs';
import {evaluate} from '../public/semantic-layer-example-model.mjs';

const browserEndpoint = new URL(process.argv[2] || 'http://127.0.0.1:9234');
if (!['127.0.0.1', 'localhost', '[::1]'].includes(browserEndpoint.hostname)) {
  throw new Error('Use a local, isolated browser debugging endpoint.');
}
const {valueAtOrderGrain, joinedValue} = evaluate();
const directory = new URL('../public/images/semantic-layer-example/', import.meta.url);
const logo = readFileSync(new URL('./designer-theme/brand/logo/ads-lockup-h.svg', import.meta.url), 'utf8')
  .replace('<svg ', '<svg x="56" y="44" ')
  .replace('width="1068.8"', 'width="345"').replace('height="106.5"', 'height="34.4"');
const font = readFileSync(new URL('./designer-theme/assets/fonts/geist-latin.woff2', import.meta.url)).toString('base64');
const mono = readFileSync(new URL('./designer-theme/assets/fonts/geist-mono-latin.woff2', import.meta.url)).toString('base64');
const copy = {
  en: {
    title: 'Same data. Different answers.',
    subtitle: 'Inspect metric grain, joins and generated SQL.',
    chip: 'INTERACTIVE',
    left: 'At order grain', right: 'After a naive item join', units: 'sample units',
    leftNote: 'Each order counted once', rightNote: 'Order values repeat per item row',
    footer: 'DEFAULT EXAMPLE · FICTIONAL DATA',
    alt: 'A default fictional example: 400 at order grain and 920 after a naive item join, in sample units.',
  },
  zh: {
    title: '同一份数据，两个不同的答案。',
    subtitle: '检查指标粒度、关联方式与生成的 SQL。',
    chip: '交互示例',
    left: '按订单粒度计算', right: '直接关联明细后求和', units: '样例单位',
    leftNote: '每个订单只计入一次', rightNote: '订单价值在每条明细上重复',
    footer: '默认示例 · 虚构数据',
    alt: '默认虚构示例：按订单粒度得到 400，直接关联明细后得到 920，数值均为样例单位。',
  },
};
const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function card(locale) {
  const t = copy[locale];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" lang="${locale}" aria-labelledby="title description">
<title id="title">${escape(t.title)}</title><desc id="description">${escape(t.alt)}</desc>
<style>text{font-family:Geist,"PingFang SC","Noto Sans SC",Arial,sans-serif;fill:#132B38}.muted{fill:#506574}.value{font-family:"Geist Mono",monospace;font-size:90px;font-weight:600;letter-spacing:-4px}</style>
<rect width="1200" height="630" fill="#F5F6F1"/>
${logo}
<rect x="974" y="44" width="170" height="38" rx="19" fill="none" stroke="#9FB2B8"/>
<text x="1059" y="69" text-anchor="middle" font-size="16" font-weight="600">${t.chip}</text>
<text x="56" y="132" class="muted" font-size="18" font-weight="600" letter-spacing="1.4">SEMANTIC LAYER EXAMPLE</text>
<text x="54" y="208" font-size="${locale === 'zh' ? 56 : 61}" font-weight="600" letter-spacing="-1.8">${escape(t.title)}</text>
<text x="56" y="252" class="muted" font-size="25">${escape(t.subtitle)}</text>
<rect x="56" y="294" width="530" height="213" rx="12" fill="#E8EEED" stroke="#CBD6D8"/>
<rect x="610" y="294" width="534" height="213" rx="12" fill="#FFFFFF" stroke="#CBD6D8"/>
<text x="82" y="338" font-size="24" font-weight="600">${t.left}</text>
<text x="636" y="338" font-size="24" font-weight="600">${t.right}</text>
<text x="80" y="427" class="value">${valueAtOrderGrain}</text>
<text x="634" y="427" class="value">${joinedValue}</text>
<text x="82" y="457" class="muted" font-size="19">${t.units}</text>
<text x="636" y="457" class="muted" font-size="19">${t.units}</text>
<text x="82" y="488" font-size="17">${t.leftNote}</text>
<circle cx="640" cy="482" r="4" fill="#F16C36"/>
<text x="654" y="488" font-size="17">${t.rightNote}</text>
<path d="M56 544H1144" stroke="#CBD6D8"/>
<text x="56" y="580" class="muted" font-size="18" font-weight="500">${t.footer}</text>
<text x="1144" y="580" text-anchor="end" font-size="20" font-weight="500">agenticdatastack.org</text>
</svg>\n`;
}

const targets = await (await fetch(new URL('/json/list', browserEndpoint))).json();
const target = targets.find(page => page.type === 'page');
if (!target) throw new Error('Open a blank page in the isolated browser first.');
const socket = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {socket.onopen = resolve; socket.onerror = reject;});
let serial = 0;
const pending = new Map();
socket.onmessage = event => {
  const message = JSON.parse(event.data);
  const request = pending.get(message.id);
  if (request) {pending.delete(message.id); message.error ? request.reject(message.error) : request.resolve(message.result);}
};
const call = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++serial; pending.set(id, {resolve, reject}); socket.send(JSON.stringify({id, method, params}));
});
try {
  await call('Emulation.setDeviceMetricsOverride', {width:1200, height:630, deviceScaleFactor:1, mobile:false});
  const {frameTree} = await call('Page.getFrameTree');
  for (const locale of ['en', 'zh']) {
    const svg = card(locale);
    writeFileSync(new URL(`share-${locale}.svg`, directory), svg);
    const html = `<html><head><meta charset="utf-8"><style>html,body{margin:0;width:1200px;height:630px;overflow:hidden}@font-face{font-family:Geist;src:url(data:font/woff2;base64,${font}) format('woff2');font-weight:100 900}@font-face{font-family:"Geist Mono";src:url(data:font/woff2;base64,${mono}) format('woff2');font-weight:100 900}</style></head><body>${svg}</body></html>`;
    await call('Page.setDocumentContent', {frameId:frameTree.frame.id, html});
    await call('Runtime.evaluate', {expression:'document.fonts.ready', awaitPromise:true});
    const shot = await call('Page.captureScreenshot', {format:'png', captureBeyondViewport:false});
    writeFileSync(new URL(`share-${locale}.png`, directory), Buffer.from(shot.data, 'base64'));
    console.log(`Rendered share-${locale}.png (1200×630)`);
  }
} finally {
  socket.close();
}
