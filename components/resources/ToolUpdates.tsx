import {toolFeedPath} from '@/lib/tool-feeds';
import type {ProjectUpdate} from '@/lib/project-updates';
import {formatUpdateDate,updateKinds} from '@/lib/update-records';
import {localPath,type Locale} from '@/lib/community';
import {stackBlocks} from '@/lib/stack-taxonomy';

export default function ToolUpdates({updates,locale,toolSlug}:{updates:ProjectUpdate[];locale:Locale;toolSlug:string}) {
  const zh=locale==='zh';
  if(!updates.length)return null;
  return <section className="project-updates" id="tool-updates" aria-labelledby="project-updates-title">
    <div className="project-updates-heading"><h2 className="subheading" id="project-updates-title">{zh?'最新动态':'Latest updates'}</h2><a className="text-link project-updates-feed" href={toolFeedPath(toolSlug,locale)}>{zh?'RSS：关注这个工具':'Follow this tool via RSS'}</a></div>
    <ol className="project-update-list">{updates.map(({record,title,summary,href,digest})=><li key={record.id}>
      <p className="project-update-meta">{record.date?<time dateTime={record.date}>{formatUpdateDate(record.date,locale)}</time>:<span>{zh?'收录日期：':'Included on: '}<time dateTime={digest.date}>{formatUpdateDate(digest.date,locale)}</time></span>}{' · '}{updateKinds[record.kind][locale]}</p>
      <div className="project-update-topics" aria-label={zh?'动态涉及的能力':'Update capabilities'}>{record.stackBlocks.map(id=><a key={id} href={localPath('/insights',locale)+'?tag='+id}>{stackBlocks.find(block=>block.id===id)!.label[locale]}</a>)}</div>
      <h3><a href={href}>{title}</a></h3><p>{summary}</p>
      <p className="project-update-edition">{zh?'收录于：':'Included in: '}{digest.coverageStart&&digest.coverageEnd?`${formatUpdateDate(digest.coverageStart,locale)} – ${formatUpdateDate(digest.coverageEnd,locale)}`:formatUpdateDate(digest.date,locale)}{zh?' 双周简报':' biweekly digest'}</p>
      <div className="project-update-links"><a className="text-link" href={href}>{zh?'简报解读':'Read the digest'} →</a><a className="text-link" href={record.sourceUrl} target="_blank" rel="noopener noreferrer">{zh?'原始来源':'Original source'} ↗</a></div>
    </li>)}</ol>
  </section>;
}
