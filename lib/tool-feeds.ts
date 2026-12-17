import {categories} from './categories';
import {getProjectUpdates} from './project-updates';
import {renderRss,type RssEntry} from './rss';
import {siteUrl,localPath,type Locale} from './community';
import {stackBlocks} from './stack-taxonomy';

export function toolFeedPath(slug:string,locale:Locale):string {
  if(!categories.some(c=>c.components.some(p=>p.slug===slug)))throw new Error('Unknown feed project');
  return localPath('/feeds/tools/'+slug+'.xml',locale);
}
export function toolFeedTitle(name:string,locale:Locale):string {
  return locale==='zh'?`${name} 精选动态｜Agentic Data Stack`:`${name} selected updates | Agentic Data Stack`;
}
export function toolFeedFiles():{file:string}[] {
  return categories.flatMap(c=>c.components.map(p=>({file:p.slug+'.xml'})));
}
export function buildToolFeed(file:string,locale:Locale,now=Date.now()):string|null {
  const owner=categories.find(c=>c.components.some(p=>p.slug+'.xml'===file));
  const tool=owner?.components.find(p=>p.slug+'.xml'===file);
  if(!owner||!tool)return null;
  const projectId=owner.slug+'/'+tool.slug;
  const entries:RssEntry[]=getProjectUpdates(projectId,locale,now,50).map(update=>({
    title:update.title,
    description:update.summary+(update.record.date?'':(locale==='zh'?' 收录于简报：':' Included in digest: ')+update.digest.date),
    url:siteUrl+update.href,
    sourceUrl:update.record.sourceUrl,
    publishedAt:update.record.date,
    author:'Agentic Data Stack',
    language:locale==='zh'?'zh-CN':'en',
    tags:update.record.stackBlocks.map(id=>stackBlocks.find(b=>b.id===id)!.label[locale]),
  }));
  return renderRss({
    title:toolFeedTitle(tool.name,locale),
    description:locale==='zh'?`${tool.name} 的近期精选动态，附原始来源与解读。RSS 关注不会订阅邮件。`:`Recent selected updates about ${tool.name}, with original sources and analysis. Following RSS does not subscribe you to email.`,
    url:siteUrl+localPath('/resources/'+projectId,locale),
    feedUrl:siteUrl+toolFeedPath(tool.slug,locale),
    language:locale==='zh'?'zh-CN':'en',
    newsletterUrl:siteUrl+localPath('/newsletter',locale),
  },entries,now);
}
