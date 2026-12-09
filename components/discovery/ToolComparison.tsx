import {Shell} from '@/components/community/Pages';
import SubscribeForm from '@/components/newsletter/SubscribeForm';
import {localPath,pageMetadata,type Locale} from '@/lib/community';
import {categories,projectCategorySlugs} from '@/lib/categories';
import {categoryZh,componentZh} from '@/lib/zh-resources';
import OntologyStatus from '@/components/resources/OntologyStatus';
import ToolOffering from '@/components/resources/ToolOffering';
import {toolOffering} from '@/lib/tool-offerings';
import {projectDetails} from '@/lib/project-details';

export const comparisonMetadata=(locale:Locale)=>pageMetadata(
  {en:'Compare Data Agent & Data Infrastructure Tools',zh:'对比 Data Agent 与数据基础设施工具'},
  {en:'Compare up to three Agentic Data Stack tools side by side: features, MCP roles, CLI access, Agent Skills and official sources. Share your shortlist with your team.',zh:'并排对照最多三个 Agentic Data Stack 工具的技术特性、MCP 角色、CLI 接入、Agent Skills 与官方来源，分享候选清单给团队。'},
  '/compare-tools',locale,
);
const rows={en:['Overview','Capability categories','Technical features','MCP integration','CLI / SDK access','Agent Skills','Official links','Source review'],zh:['工具概览','能力分类','技术特性','MCP 接入','CLI／SDK 接入','Agent Skills','官方链接','资料核对']};
export default function ToolComparison({locale}:{locale:Locale}){
  const zh=locale==='zh',local=(path:string)=>localPath(path,locale);
  const tools=categories.flatMap(category=>category.components.map(component=>({category,component}))).sort((a,b)=>a.component.name.localeCompare(b.component.name,'en'));
  return <Shell locale={locale}>
    <section className="page-hero site-width comparison-hero"><p className="eyebrow">AGENTIC DATA STACK</p><h1>{zh?'对比 Data Agent 与数据基础设施工具':'Compare Data Agent & Data Infrastructure Tools'}</h1><p className="hero-copy">{zh?'选出两个或三个候选工具，并排查看技术特性与接入方式，再把对比链接分享给团队。':'Choose two or three candidates, inspect their capabilities and integration paths side by side, then share the comparison with your team.'}</p><a className="text-link" href={local('/agentic-data-tools')}>{zh?'浏览完整工具目录':'Browse the full tools directory'} →</a></section>
    <section className="site-section comparison-workspace"><div className="site-width tool-comparison">
      <p className="comparison-fallback">{zh?'交互对比需要启用 JavaScript。也可以在工具目录中打开各项目的完整介绍。':'Interactive comparison requires JavaScript. You can also open complete profiles from the tools directory.'} <a href={local('/agentic-data-tools')}>{zh?'查看工具目录':'Explore tools'} →</a></p>
      <form className="comparison-controls" hidden aria-label={zh?'选择对比工具':'Choose tools to compare'}>
        {[0,1,2].map(index=><label key={index} htmlFor={`comparison-select-${index}`}>{zh?`候选工具 ${index+1}${index===2?'（选填）':''}`:`Tool ${index+1}${index===2?' (optional)':''}`}<select id={`comparison-select-${index}`} name={`tool-${index+1}`}><option value="">{zh?'选择一个工具':'Choose a tool'}</option>{tools.map(({component})=><option key={component.slug} value={component.slug}>{component.name}</option>)}</select></label>)}
        <div className="comparison-actions"><button className="button button-primary comparison-show" type="submit" disabled>{zh?'查看对比':'Compare tools'}</button><button className="button button-outline comparison-copy" type="button" disabled>{zh?'复制对比链接':'Copy comparison link'}</button><button className="text-link" type="reset">{zh?'清空选择':'Clear selection'}</button></div>
      </form>
      <p className="comparison-status" role="status" aria-live="polite">{zh?'选择至少两个工具开始对比。':'Choose at least two tools to start comparing.'}</p>
      <label className="comparison-copy-fallback" hidden>{zh?'复制此对比链接':'Copy this comparison link'}<input className="comparison-copy-url" type="text" readOnly/></label>
      <section className="comparison-results" id="comparison-results" hidden aria-labelledby="comparison-title"><h2 id="comparison-title" tabIndex={-1}>{zh?'候选工具对比':'Your tool comparison'}</h2><p>{zh?'资料来自本站工具条目与所列来源。功能可能受版本、部署方式或服务计划限制；请结合原始文档核对。':'Information comes from the directory profiles and their linked sources. Features can depend on version, deployment and service plan; check the original documentation for your setup.'}</p><p className="comparison-scroll-hint">{zh?'左右滑动表格，查看全部候选工具。':'Scroll horizontally within the table to see every candidate.'}</p><div className="comparison-table-wrap" role="region" aria-label={zh?'工具对比表，可横向滚动':'Tool comparison table; scroll horizontally'} tabIndex={0}><table className="comparison-table"><caption>{zh?'技术特性与接入说明':'Capabilities and integration notes'}</caption><thead><tr><th scope="col">{zh?'对比项目':'Compare'}</th></tr></thead><tbody>{rows[locale].map((label,index)=><tr key={label} className={`comparison-row-${index}`}><th scope="row">{label}</th></tr>)}</tbody></table></div></section>
      <div className="comparison-catalog" hidden>{tools.map(({category,component:c})=>{
        const detail=projectDetails(c,locale),notes=c.integrationNotes;
        const role=c.mcpRole?({server:zh?'服务端':'Server',client:zh?'客户端':'Client',gateway:zh?'网关':'Gateway',unverified:zh?'角色未核实':'Role unverified'}[c.mcpRole]):null;
        return <article className="comparison-source" id={`comparison-source-${c.slug}`} key={c.slug}>
          <h2><a href={local(`/resources/${category.slug}/${c.slug}`)}>{c.name}</a></h2>
          <div className="comparison-field-0"><ToolOffering component={c} locale={locale}/><p className="comparison-offering-note">{toolOffering(c).note[locale]}</p><p>{c.overview?.[locale]||(zh?componentZh[c.slug]:c.description)}</p></div>
          <div className="comparison-field-1"><ul>{projectCategorySlugs(category,c).map(id=><li key={id}><a href={local(`/resources/${id}`)}>{zh?categoryZh[id].title:categories.find(cat=>cat.slug===id)!.title}</a></li>)}</ul>{c.ontologyEvidence&&<OntologyStatus status={c.ontologyEvidence.status} locale={locale}/>}</div>
          <div className="comparison-field-2"><ul>{detail.features.map(feature=><li key={feature}>{feature}</li>)}</ul></div>
          <div className="comparison-field-3">{role&&<p><strong>{zh?'MCP 角色：':'MCP role: '}{role}</strong></p>}<p>{notes?.mcp[locale]||(c.mcpSupport?(zh?'目录记载了 MCP 接入，具体角色与配置请核对文档。':'MCP integration is listed; check the documentation for its role and setup.'):(zh?'目录尚无已核实的 MCP 接入说明。':'No verified MCP integration notes in the directory.'))}</p>{c.mcpServerUrl&&<a href={c.mcpServerUrl} target="_blank" rel="noopener noreferrer">{zh?'MCP 文档':'MCP reference'} ↗</a>}</div>
          <div className="comparison-field-4"><p>{notes?.cli[locale]||(c.cliSupport?(zh?'目录记载了 CLI 接入，使用前请核对配置与适用环境。':'CLI access is listed; check setup and environment requirements.'):(zh?'目录尚无已核实的 CLI 接入说明。':'No verified CLI access notes in the directory.'))}</p>{c.cliName&&<p>{c.cliName}</p>}{c.cliDocsUrl&&<a href={c.cliDocsUrl} target="_blank" rel="noopener noreferrer">{zh?'CLI 文档':'CLI documentation'} ↗</a>}</div>
          <div className="comparison-field-5"><p>{notes?.skills[locale]||(c.agentSkills?.length?(zh?'工具条目提供以下 Skills 资料。':'The profile lists the following Skills resources.'):(zh?'目录尚无已核实的 Agent Skills 资料。':'No verified Agent Skills resources in the directory.'))}</p>{!!c.agentSkills?.length&&<ul>{c.agentSkills.map(skill=><li key={skill.url}><a href={skill.url} target="_blank" rel="noopener noreferrer">{skill.name} ↗</a></li>)}</ul>}</div>
          <div className="comparison-field-6"><ul>{[[zh?'官网':'Website',c.website],[zh?'文档':'Documentation',c.docsUrl],[zh?'API 参考':'API reference',c.apiDocsUrl],[zh?'条目所列仓库':'Linked repository',c.github]].filter((item):item is [string,string]=>!!item[1]).map(([label,href])=><li key={href+label}><a href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>)}</ul></div>
          <div className="comparison-field-7"><p>{c.reviewedAt?(zh?'资料核对日期：':'Sources reviewed: ')+c.reviewedAt:(zh?'资料核对日期未记录，请查看项目页所列来源。':'Review date not recorded; check the sources linked from the profile.')}</p><a href={local(`/resources/${category.slug}/${c.slug}#tool-references`)}>{zh?'查看完整条目与来源':'Full profile and sources'} →</a></div>
        </article>;
      })}</div>
    </div></section>
    <section className="site-section"><div className="site-width comparison-next"><h2>{zh?'把候选工具放回业务工作流中':'Put the shortlist in a data workflow'}</h2><p>{zh?'用同一业务任务核对数据粒度、指标定义、权限与执行结果。功能列表提供筛选线索，实际适用性仍需要在你的环境中验证。':'Use the same business task to check grain, metric definitions, permissions and execution results. A feature list helps you shortlist candidates; suitability still needs validation in your environment.'}</p><ul><li><a href={local('/semantic-layer-example')}>{zh?'交互示例：检查指标粒度与重复计数':'Interactive example: check metric grain and duplicate counting'}</a></li><li><a href={local('/blog/agentic-data-stack-evaluation-framework')}>{zh?'Agent-ready 数据组件评估框架':'Agent-ready component evaluation framework'}</a></li></ul><SubscribeForm locale={locale}/></div></section>
    <script src="/tool-comparison.js" defer/>
  </Shell>;
}
