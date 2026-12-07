import {getProjectUpdates} from '@/lib/project-updates';
import {formatUpdateDate,updateKinds} from '@/lib/update-records';
import type {Locale} from '@/lib/community';

export default function ToolUpdates({projectId,locale}:{projectId:string;locale:Locale}) {
  const updates=getProjectUpdates(projectId,locale),zh=locale==='zh';
  if(!updates.length)return null;
  return <section className="project-updates" aria-labelledby="project-updates-title">
    <h2 className="subheading" id="project-updates-title">{zh?'最新动态':'Latest updates'}</h2>
    <ol className="project-update-list">{updates.map(({record,title,summary,href,digest})=><li key={record.id}>
      <p className="project-update-meta">{record.date?<time dateTime={record.date}>{formatUpdateDate(record.date,locale)}</time>:<span>{zh?'收录日期：':'Included on: '}<time dateTime={digest.date}>{formatUpdateDate(digest.date,locale)}</time></span>}{' · '}{updateKinds[record.kind][locale]}</p>
      <h3><a href={href}>{title}</a></h3><p>{summary}</p>
      <p className="project-update-edition">{zh?'收录于：':'Included in: '}{digest.coverageStart&&digest.coverageEnd?`${formatUpdateDate(digest.coverageStart,locale)} – ${formatUpdateDate(digest.coverageEnd,locale)}`:formatUpdateDate(digest.date,locale)}{zh?' 双周简报':' biweekly digest'}</p>
      <div className="project-update-links"><a className="text-link" href={href}>{zh?'简报解读':'Read the digest'} →</a><a className="text-link" href={record.sourceUrl} target="_blank" rel="noopener noreferrer">{zh?'原始来源':'Original source'} ↗</a></div>
    </li>)}</ol>
  </section>;
}
