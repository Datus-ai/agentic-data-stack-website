import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import type {Locale} from './community';

export const updateKinds = {
  'product-announcement': {en:'Product announcement',zh:'产品公告'},
  'product-release': {en:'Product release',zh:'产品发布'},
  'product-update': {en:'Product update',zh:'产品更新'},
  'framework-update': {en:'Framework update',zh:'框架更新'},
  'platform-announcement': {en:'Platform announcement',zh:'平台公告'},
  research: {en:'Engineering research',zh:'工程研究'},
  demonstration: {en:'Product demonstration',zh:'产品演示'},
  'open-source-update': {en:'Open-source update',zh:'开源更新'},
  architecture: {en:'Architecture perspective',zh:'架构观点'},
} as const;
export type UpdateKind = keyof typeof updateKinds;
export interface UpdateText {title:string;summary:string;body:string;legacyAnchor?:string}
export interface UpdateRecord {
  id:string;
  date?:string;
  kind:UpdateKind;
  organizations:{id:string;name:string}[];
  projectIds:string[];
  stackBlocks:string[];
  sourceUrl:string;
  digestSlug:string;
  draft:boolean;
  locales:Record<Locale,UpdateText>;
}
const directory = path.join(process.cwd(),'content/updates');
const translatedDirectory = path.join(process.cwd(),'content/zh/updates');
const safeId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const references = /<DigestUpdate\s+id=(["'])([a-z0-9]+(?:-[a-z0-9]+)*)\1\s*\/>/g;

function requiredString(value:unknown,label:string):string {
  if(typeof value!=='string'||!value.trim())throw new Error(`Update ${label} must be a nonempty string`);
  return value.trim();
}
function stringList(value:unknown,label:string):string[] {
  if(!Array.isArray(value)||value.some(item=>typeof item!=='string'||!item.trim()))throw new Error(`Update ${label} must be a string array`);
  if(new Set(value).size!==value.length)throw new Error(`Update ${label} contains duplicates`);
  return value;
}
export function isCalendarDate(value:unknown):value is string {
  return typeof value==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&Number.isFinite(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value;
}
export function parseUpdateRecord(id:string,englishSource:string,chineseSource:string):UpdateRecord {
  if(!safeId.test(id))throw new Error('Invalid update ID');
  const en=matter(englishSource),zh=matter(chineseSource),data=en.data;
  if(!Object.hasOwn(updateKinds,data.kind))throw new Error(`Unknown update kind for ${id}`);
  if(data.date!==undefined&&!isCalendarDate(data.date))throw new Error(`Invalid announcement date for ${id}; use a quoted YYYY-MM-DD date`);
  const digestSlug=requiredString(data.digestSlug,`${id}.digestSlug`);
  if(!safeId.test(digestSlug))throw new Error(`Invalid digest slug for ${id}`);
  const sourceUrl=requiredString(data.sourceUrl,`${id}.sourceUrl`),url=new URL(sourceUrl);
  if(url.protocol!=='https:'||url.username||url.password)throw new Error(`Update ${id} needs a public HTTPS source`);
  const projectIds=stringList(data.projectIds,`${id}.projectIds`);
  if(projectIds.some(key=>!/^([a-z0-9]+(?:-[a-z0-9]+)*)\/([a-z0-9]+(?:-[a-z0-9]+)*)$/.test(key)))throw new Error(`Invalid qualified project ID for ${id}`);
  const stackBlocks=stringList(data.stackBlocks,`${id}.stackBlocks`);
  if(stackBlocks.some(key=>!safeId.test(key)))throw new Error(`Invalid Stack block for ${id}`);
  if(!Array.isArray(data.organizations)||!data.organizations.length)throw new Error(`Update ${id} needs an organization or open-source project`);
  const organizations=data.organizations.map((item:Record<string,unknown>)=>{
    const organizationId=requiredString(item?.id,`${id}.organization.id`);
    if(!safeId.test(organizationId))throw new Error(`Invalid organization ID for ${id}`);
    return {id:organizationId,name:requiredString(item.name,`${id}.organization.name`)};
  });
  if(new Set(organizations.map(item=>item.id)).size!==organizations.length)throw new Error(`Duplicate organization for ${id}`);
  if(data.draft!==undefined&&typeof data.draft!=='boolean')throw new Error(`Invalid draft flag for ${id}`);
  const localized=(entry:ReturnType<typeof matter>,locale:Locale):UpdateText=>({
    title:requiredString(entry.data.title,`${id}.${locale}.title`),
    summary:requiredString(entry.data.summary,`${id}.${locale}.summary`),
    body:requiredString(entry.content,`${id}.${locale}.body`),
    ...(entry.data.legacyAnchor?{legacyAnchor:requiredString(entry.data.legacyAnchor,`${id}.${locale}.legacyAnchor`)}:{}),
  });
  return {id,date:data.date,kind:data.kind,organizations,projectIds,stackBlocks,sourceUrl,digestSlug,draft:data.draft===true,locales:{en:localized(en,'en'),zh:localized(zh,'zh')}};
}
export function getUpdateRecord(id:string):UpdateRecord {
  if(!safeId.test(id))throw new Error('Invalid update ID');
  const en=path.join(directory,`${id}.mdx`),zh=path.join(translatedDirectory,`${id}.mdx`);
  if(!fs.existsSync(en)||!fs.existsSync(zh))throw new Error(`Update ${id} requires both English and Chinese records`);
  return parseUpdateRecord(id,fs.readFileSync(en,'utf8'),fs.readFileSync(zh,'utf8'));
}
export function getAllUpdateRecords():UpdateRecord[] {
  if(!fs.existsSync(directory))return [];
  return fs.readdirSync(directory).filter(file=>file.endsWith('.mdx')).sort().map(file=>getUpdateRecord(file.slice(0,-4)));
}
export function extractUpdateReferences(content:string):string[] {
  // References are explicit editorial IDs, never matches on vendor names.
  const prose=content.replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm,'').replace(/^~~~[^\n]*\n[\s\S]*?^~~~\s*$/gm,'');
  return [...prose.matchAll(new RegExp(references.source,'g'))].map(match=>match[2]);
}
export function validateDigestUpdateReferences(content:string,digestSlug:string,isDraft:boolean,locale:Locale='en'):string[] {
  const ids=extractUpdateReferences(content);
  if(new Set(ids).size!==ids.length)throw new Error(`Digest ${digestSlug} (${locale}) repeats an update reference`);
  for(const id of ids){
    const update=getUpdateRecord(id);
    if(update.digestSlug!==digestSlug)throw new Error(`Update ${id} belongs to ${update.digestSlug}, not ${digestSlug} (${locale})`);
    if(!isDraft&&update.draft)throw new Error(`Published digest ${digestSlug} (${locale}) references draft update ${id}`);
  }
  return ids;
}
export function expandUpdateReferences(content:string,locale:Locale='en'):string {
  return content.replace(new RegExp(references.source,'g'),(_match,_quote,id)=>{
    const record=getUpdateRecord(id),entry=record.locales[locale];
    return `### ${entry.title}\n\n${record.date?formatUpdateDate(record.date,locale):''} · ${updateKinds[record.kind][locale]}\n\n${entry.body}`;
  });
}
export const updateAnchor=(id:string)=>`update-${id}`;
export function formatUpdateDate(date:string,locale:Locale):string {
  return new Intl.DateTimeFormat(locale==='zh'?'zh-CN':'en-US',{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'}).format(new Date(date));
}
