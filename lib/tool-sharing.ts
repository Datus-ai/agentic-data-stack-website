import {getProjectUpdates} from './project-updates';
import {toolFeedPath,toolFeedTitle} from './tool-feeds';
import type {Metadata} from 'next';
import {categories,type Category,type ComponentInfo} from './categories';
import {componentZh,categoryZh} from './zh-resources';
import {localPath,siteUrl,type Locale} from './community';
import {getResourceBySlug} from './resources';

export function toolShareContent(category:Category,component:ComponentInfo,locale:Locale){
 // Every secondary membership shares the original profile rather than another URL.
 const owner=categories.find(c=>c.components.some(p=>p.slug===component.slug));
 if(!owner||owner.slug!==category.slug)throw new Error(`Use the canonical category for ${component.slug}`);
 const path=localPath(`/resources/${category.slug}/${component.slug}`,locale);
 const canonical=siteUrl+path;
 const shareUrl=canonical+'?via=tool-profile-share';
 const resource=locale==='en'?getResourceBySlug(category.slug,component.slug):null;
 const description=locale==='zh'?componentZh[component.slug]||component.description:resource?.frontmatter.description||component.description;
 const title=component.seoTitle?.[locale]||resource?.frontmatter.title||component.name;
 return {path,canonical,shareUrl,title,description,name:component.name,categoryLabel:locale==='zh'?categoryZh[category.slug].title:category.title,
  image:`/images/tool-profiles/${component.slug}-${locale}.png`,
  imageAlt:locale==='zh'?`${component.name} — Agentic Data Stack 工具目录`:`${component.name} — Agentic Data Stack tools directory`,
  markdown:`[${component.name} — Agentic Data Stack](${shareUrl})\n\n${description}`,
  linkedinUrl:'https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(shareUrl),
 };
}

export function toolProfileMetadata(category:Category,component:ComponentInfo,locale:Locale):Metadata{
 const copy=toolShareContent(category,component,locale);
 const hasUpdates=getProjectUpdates(`${category.slug}/${component.slug}`,locale,Date.now(),1).length>0;
 const title=locale==='en'&&!component.seoTitle?.en?`${copy.title} — ${category.title} — Agentic Data Stack`:`${copy.title} | Agentic Data Stack`;
 const socialTitle=`${copy.title} — Agentic Data Stack`;
 return {title,description:copy.description,
  alternates:{canonical:copy.path,languages:{en:`/resources/${category.slug}/${component.slug}`,'zh-CN':`/zh/resources/${category.slug}/${component.slug}`,'x-default':`/resources/${category.slug}/${component.slug}`},...(hasUpdates?{types:{'application/rss+xml':[{url:toolFeedPath(component.slug,locale),title:toolFeedTitle(component.name,locale)}]}}:{})},
  openGraph:{title:socialTitle,description:copy.description,url:copy.path,type:'article',locale:locale==='zh'?'zh_CN':'en_US',alternateLocale:locale==='zh'?'en_US':'zh_CN',siteName:'Agentic Data Stack',images:[{url:copy.image,width:1200,height:630,alt:copy.imageAlt}]},
  twitter:{card:'summary_large_image',title:socialTitle,description:copy.description,images:[{url:copy.image,alt:copy.imageAlt}]},
 };
}
