import {Shell} from '@/components/community/Pages';
import {localPath,type Locale} from '@/lib/community';
import type {Category,ComponentInfo} from '@/lib/categories';
import {categoryZh,componentZh} from '@/lib/zh-resources';
import {projectDetails,cliSetup} from '@/lib/project-details';
import {getToolLearningLinks} from '@/lib/tool-learning-paths';
import {getProjectUpdates} from '@/lib/project-updates';
import ToolUpdates from '@/components/resources/ToolUpdates';
function shortUrl(url:string){try{const parsed=new URL(url);return parsed.hostname.replace(/^www\./,'')+(parsed.hostname==='github.com'?parsed.pathname:'')}catch{return url}}
export default function ProjectDetail({component,category,locale}:{component:ComponentInfo;category:Category;locale:Locale}){
 const zh=locale==='zh';const {features,links}=projectDetails(component,locale);const setup=cliSetup(component,locale);
 const description=zh?componentZh[component.slug]:component.description;
 const overview=component.overview?.[locale]||description;
 const updates=getProjectUpdates(`${category.slug}/${component.slug}`,locale);
 const learningLinks=getToolLearningLinks(category.slug,component.relatedResources);
 const navigation=[
  {id:'tool-features',label:zh?'技术特性':'Key features',show:features.length>0},
  {id:'tool-commands',label:zh?'安装与使用':'Installation & usage',show:!!component.commandExamples?.length},
  {id:'tool-references',label:zh?'官方与第三方资料':'External links',show:links.length>0},
  {id:'tool-updates',label:zh?'最新动态':'Latest updates',show:updates.length>0},
  {id:'tool-related',label:zh?'相关指南':'Related guides',show:!!component.relatedResources?.length},
  {id:'tool-integrations',label:zh?'项目与集成':'Links & integrations',show:true},
 ].filter(section=>section.show);
 const primary=[[component.website?shortUrl(component.website):'',component.website],[component.github?shortUrl(component.github):'',component.github],[zh?'文档':'Documentation',component.docsUrl],[zh?'API 参考':'API Reference',component.apiDocsUrl]].filter((x):x is [string,string]=>!!x[1]);
 return <Shell locale={locale}>
  <section className="page-hero site-width project-detail-hero"><nav className="breadcrumb" aria-label={zh?'面包屑':'Breadcrumb'}><ol><li><a href={localPath('/stack',locale)}>{zh?'The Stack · 按分类':'The Stack · By category'}</a></li><li><a href={localPath(`/resources/${category.slug}`,locale)}>{zh?categoryZh[category.slug].title:category.title}</a></li><li aria-current="page">{component.name}</li></ol></nav><h1>{component.name}</h1><p className="hero-copy">{overview}</p><ul className="badges">{component.mcpSupport&&<li>MCP</li>}{component.cliSupport&&<li>CLI</li>}{!!component.agentSkills?.length&&<li>{component.agentSkills.length} Skills</li>}</ul></section>
  <nav className="project-page-nav site-width" aria-label={zh?'本页导航':'On this page'}><ul>{navigation.map(section=><li key={section.id}><a href={`#${section.id}`}>{section.label}</a></li>)}</ul></nav>
  <section className="site-section project-content-section"><div className="site-width tool-layout project-detail-body"><div className="tool-main">
   {features.length>0&&<section className="project-features" id="tool-features"><h2 className="subheading">{zh?'技术特性':'Key Features'}</h2><ul className="guidelines">{features.map(feature=><li key={feature}>{feature}</li>)}</ul></section>}
   {!!component.commandExamples?.length&&<section className="project-commands" id="tool-commands"><h2 className="subheading">{zh?'安装、服务启动与客户端使用':'Installation, server startup and client usage'}</h2>{component.commandExamples.map(example=><section className="project-command" key={example.code}><h3>{example.title[locale]}</h3><p className="muted-copy">{example.description[locale]}</p><div className="code-wrap"><pre className="code-block"><code>{example.code}</code></pre><button type="button" className="copy">{zh?'复制':'Copy'}</button></div><a className="text-link" href={example.sourceUrl} target="_blank" rel="noopener noreferrer">{zh?'对应官方文档':'Official reference'} ↗</a></section>)}</section>}
   {links.length>0&&<section className="project-references" id="tool-references"><h2 className="subheading">{zh?'官方与第三方资料':'External Links'}</h2><div className="link-cards">{links.map(link=><a className="link-card" key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"><strong>{link.title}<span className="arr" aria-hidden="true">↗</span></strong><span>{link.description}</span></a>)}</div>{component.reviewedAt&&<p className="project-review-date">{zh?'资料核对日期':'Sources reviewed'} · {component.reviewedAt}</p>}</section>}
   <ToolUpdates updates={updates} locale={locale}/>
   {!!component.relatedResources?.length&&<section className="project-related" id="tool-related"><h2 className="subheading">{zh?'相关指南与动态':'Related guides & updates'}</h2><div className="link-cards">{component.relatedResources.map(link=><a className="link-card" key={link.href} href={localPath(link.href,locale)}><strong>{link.title[locale]}<span className="arr" aria-hidden="true">→</span></strong><span>{link.description[locale]}</span></a>)}</div></section>}
   <a className="text-link back-link" href={localPath(`/resources/${category.slug}`,locale)}>← {zh?'返回':'Back to'} {zh?categoryZh[category.slug].title:category.title}</a>
  </div><aside className="tool-aside" id="tool-integrations" aria-label={zh?'项目链接与集成信息':'Project links and integrations'}>
   <section className="aside-card"><h3>{zh?'项目链接':'Links'}</h3>{primary.map(([label,url])=><a className="aside-link" key={label} href={url} target="_blank" rel="noopener noreferrer">{label}<span className="arr" aria-hidden="true">↗</span></a>)}{component.license&&<p className="aside-meta">{component.license}</p>}</section>
   {(component.mcpSupport||component.integrationNotes?.mcp)&&<section className="aside-card"><h3>{component.mcpRole==='client'||component.mcpRole==='gateway'||!component.mcpSupport?(zh?'MCP 接入':'MCP Integration'):(zh?'MCP 服务':'MCP Server')}</h3>{component.integrationNotes?.mcp&&<p className="aside-meta">{component.integrationNotes.mcp[locale]}</p>}{component.mcpServerUrl?<a className="aside-link" href={component.mcpServerUrl} target="_blank" rel="noopener noreferrer">{shortUrl(component.mcpServerUrl)}<span className="arr" aria-hidden="true">↗</span></a>:component.mcpSupport?<p>{zh?'支持；具体接入方式请查阅官方文档。':'Supported. See official documentation for setup.'}</p>:null}</section>}
   {(component.cliSupport||component.integrationNotes?.cli)&&<section className="aside-card"><h3>{component.cliSupport?'CLI':'CLI / SDK'}</h3>{component.integrationNotes?.cli&&<p className="aside-meta">{component.integrationNotes.cli[locale]}</p>}{component.cliName&&<p className="aside-strong">{component.cliName}</p>}{setup&&(setup.isCommand?<div className="code-wrap"><pre className="code-block"><code>{setup.text}</code></pre><button type="button" className="copy">{zh?'复制':'Copy'}</button></div>:<p className="aside-meta">{setup.text}</p>)}{component.commandExamples?.length?<p className="aside-meta">{zh?'服务启动与客户端示例见正文。':'Server startup and client examples are in the main content.'}</p>:null}{component.cliDocsUrl&&<a className="aside-link" href={component.cliDocsUrl} target="_blank" rel="noopener noreferrer">{zh?'CLI 文档':'CLI Documentation'}<span className="arr" aria-hidden="true">↗</span></a>}{!component.cliSupport&&component.docsUrl&&<a className="aside-link" href={component.apiDocsUrl||component.docsUrl} target="_blank" rel="noopener noreferrer">{component.apiDocsUrl?(zh?'API / SDK 文档':'API / SDK documentation'):(zh?'使用文档':'Usage guide')}<span className="arr" aria-hidden="true">↗</span></a>}</section>}
   {(!!component.agentSkills?.length||component.integrationNotes?.skills)&&<section className="aside-card"><h3>Agent Skills</h3>{component.integrationNotes?.skills&&<p className="aside-meta">{component.integrationNotes.skills[locale]}</p>}{component.agentSkills?.map(skill=><a className="aside-link" key={skill.url} href={skill.url} target="_blank" rel="noopener noreferrer">{skill.name}<span className="arr" aria-hidden="true">↗</span></a>)}</section>}
   {learningLinks.length>0&&<section className="aside-card tool-learning"><h3>{zh?'继续学习':'Continue learning'}</h3><ul className="tool-learning-list">{learningLinks.map(link=><li key={link.href}><a className="aside-link" href={localPath(link.href,locale)}>{link.title[locale]}<span className="arr" aria-hidden="true">→</span></a><p className="aside-meta">{link.description[locale]}</p></li>)}</ul></section>}
  </aside></div></section>
 </Shell>;
}
