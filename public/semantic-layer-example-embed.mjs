import {shareUrl} from './semantic-layer-example-model.mjs';
const base=locale=>'https://agenticdatastack.org'+(locale==='zh'?'/zh':'')+'/semantic-layer-example';
export function embeddedMode(params,framed){
  const values=params.getAll('embed');
  return framed===true&&values.length===1&&values[0]==='1';
}
export function exampleReturnUrl(locale,filters){
  const url=new URL(shareUrl(base(locale),filters));
  url.searchParams.set('via','embedded-semantic-example');
  return url.href;
}
export function embedMarkup(locale,filters){
  const url=new URL(shareUrl(base(locale),filters));
  url.searchParams.set('embed','1');
  const title=locale==='zh'?'语义层交互示例：虚构订单数据':'Interactive semantic layer example: fictional order data';
  return `<iframe src="${url.href.replaceAll('&','&amp;')}" title="${title}" width="100%" height="1000" loading="lazy" referrerpolicy="no-referrer" style="border:0;"></iframe>`;
}
