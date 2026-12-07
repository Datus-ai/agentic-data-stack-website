import {categories} from './categories';
import {getAllBlogPosts} from './blog';
import {getTranslation} from './translated-content';
import {localPath,type Locale,type Localized} from './community';
import {getAllUpdateRecords,extractUpdateReferences,validateDigestUpdateReferences,type UpdateRecord} from './update-records';
import taxonomy from '../content/stack-taxonomy.json';

export interface DigestDescriptor {
  slug:string;date:string;isDraft:boolean;title:Localized;hasChinese:boolean;
  coverageStart?:string;coverageEnd?:string;updateIds:string[];chineseUpdateIds:string[];
}
export interface ProjectUpdate {
  record:UpdateRecord;title:string;summary:string;href:string;digest:DigestDescriptor;
}
export function selectProjectUpdates(records:UpdateRecord[],digests:DigestDescriptor[],projectId:string,locale:Locale,now=Date.now(),limit=3):ProjectUpdate[] {
  if(!Number.isFinite(now)||!Number.isInteger(limit)||limit<0)throw new Error('Invalid update selection time or limit');
  const editions=new Map(digests.filter(digest=>!digest.isDraft&&Date.parse(digest.date)<=now&&(locale==='en'||digest.hasChinese)).map(digest=>[digest.slug,digest]));
  return records.flatMap(record=>{
    const digest=editions.get(record.digestSlug);
    const updateIds=digest&&(locale==='zh'?digest.chineseUpdateIds:digest.updateIds);
    if(record.draft||!record.projectIds.includes(projectId)||!digest||!updateIds?.includes(record.id)||(record.date&&Date.parse(record.date)>now))return [];
    return [{record,title:record.locales[locale].title,summary:record.locales[locale].summary,href:localPath(`/blog/${digest.slug}#update-${record.id}`,locale),digest}];
  }).sort((a,b)=>(b.record.date||b.digest.date).localeCompare(a.record.date||a.digest.date)||a.record.id.localeCompare(b.record.id)).slice(0,limit);
}
export function validateUpdateTargets(records:UpdateRecord[]):void {
  const projects=new Set(categories.flatMap(category=>category.components.map(project=>`${category.slug}/${project.slug}`)));
  const blocks=new Set(taxonomy.blocks.map(block=>block.id));
  for(const record of records){
    for(const project of record.projectIds)if(!projects.has(project))throw new Error(`Unknown project ${project} on update ${record.id}`);
    for(const block of record.stackBlocks)if(!blocks.has(block))throw new Error(`Unknown Stack block ${block} on update ${record.id}`);
  }
}
export function getProjectUpdates(projectId:string,locale:Locale,now=Date.now(),limit=3):ProjectUpdate[] {
  const records=getAllUpdateRecords();validateUpdateTargets(records);
  const digests=getAllBlogPosts().filter(post=>post.frontmatter.series==='biweekly-digest').map(post=>{
    const translation=getTranslation('blog',post.slug);
    const chineseUpdateIds=translation?validateDigestUpdateReferences(translation.content,post.slug,post.isDraft,'zh'):[];
    return {slug:post.slug,date:post.frontmatter.date,isDraft:post.isDraft,title:{en:post.frontmatter.title,zh:translation?.title||post.frontmatter.title},hasChinese:!!translation,coverageStart:post.frontmatter.coverageStart,coverageEnd:post.frontmatter.coverageEnd,updateIds:extractUpdateReferences(post.content),chineseUpdateIds};
  });
  return selectProjectUpdates(records,digests,projectId,locale,now,limit);
}
