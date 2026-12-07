import {MDXRemote} from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import {formatUpdateDate,getUpdateRecord,updateAnchor,updateKinds} from '@/lib/update-records';
import {categories} from '@/lib/categories';
import {localPath,type Locale} from '@/lib/community';
import {headingAnchor} from '@/lib/headings';

export default function DigestUpdate({id,locale}:{id:string;locale:Locale}) {
  const record=getUpdateRecord(id),entry=record.locales[locale],zh=locale==='zh';
  const projects=record.projectIds.map(key=>{
    const [categorySlug,slug]=key.split('/');
    const project=categories.find(category=>category.slug===categorySlug)?.components.find(project=>project.slug===slug);
    if(!project)throw new Error(`Unknown project ${key} on update ${id}`);
    return {key,name:project.name,href:localPath(`/resources/${key}`,locale)};
  });
  return <section className="digest-update" id={updateAnchor(id)}>
    <h3 id={entry.legacyAnchor||headingAnchor(entry.title)||`${updateAnchor(id)}-title`}>{entry.title}</h3>
    <p className="digest-update-meta"><span>{record.organizations.map(organization=>organization.name).join(' / ')}</span>{' · '}{record.date?<time dateTime={record.date}>{formatUpdateDate(record.date,locale)}</time>:<span>{zh?'收录于本期简报':'Included in this edition'}</span>}{' · '}<span>{updateKinds[record.kind][locale]}</span></p>
    {projects.length>0&&<ul className="digest-update-projects" aria-label={zh?'关联工具':'Related tools'}>{projects.map(project=><li key={project.key}><a href={project.href}>{zh?'工具介绍：':'Tool profile: '}{project.name} →</a></li>)}</ul>}
    <div className="digest-update-body"><MDXRemote source={entry.body} options={{mdxOptions:{format:'mdx',remarkPlugins:[remarkGfm],rehypePlugins:[rehypeSlug]}}}/></div>
  </section>;
}
