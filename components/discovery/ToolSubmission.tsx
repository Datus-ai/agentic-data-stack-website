import type {Locale} from '@/lib/community';
import {toolAgentPrompt,toolIssueUrl,toolPromptPath} from '@/lib/tool-submissions';

export default function ToolSubmission({locale}:{locale:Locale}){
 const zh=locale==='zh';
 const promptId='tool-entry-agent-prompt';
 const checklist=zh?[
  '官网、Logo、获取方式与许可证',
  '产品介绍、使用场景与技术特性',
  '能力分类、Stack 板块与可用状态依据',
  '文档、参考资料与学习链接',
  'CLI、MCP、Agent Skills 及安装／使用说明',
 ]:[
  'Official website, logo, access and license',
  'Overview, use cases and technical features',
  'Categories, Stack blocks and availability evidence',
  'Documentation, references and learning links',
  'CLI, MCP, Agent Skills and setup guidance',
 ];
 return <section className="site-section tool-submission" id="submit-tool" aria-labelledby="tool-submission-title"><div className="site-width">
  <div className="tool-submission-intro"><h2 id="tool-submission-title">{zh?'推荐一个工具':'Suggest a tool'}</h2><p>{zh?'帮助社区发现值得关注的工具与开源项目。直接填写，或让你的 Agent 帮你整理。':'Help the community discover useful tools and open-source projects. Fill out a submission, or ask your agent to prepare one.'}</p></div>
  <div className="tool-submission-options">
   <section className="tool-submission-option" aria-labelledby="tool-submission-manual"><h3 id="tool-submission-manual">{zh?'在 GitHub 填写':'Fill out a GitHub Issue'}</h3><p>{zh?'按照模板逐项填写工具信息，并附上支持各项能力的官方资料。':'Follow the template to describe the tool and link official sources for its capabilities.'}</p><a className="button" href={toolIssueUrl(locale)} target="_blank" rel="noopener noreferrer">{zh?'打开提交模板':'Open submission form'} ↗</a><p className="tool-submission-note">{zh?'需要 GitHub 账号，投稿会公开显示。':'Requires a GitHub account. Submissions are public.'}</p></section>
   <section className="tool-submission-option tool-agent-submission" aria-labelledby="tool-submission-agent"><h3 id="tool-submission-agent">{zh?'交给你的 Agent':'Ask your agent'}</h3><p>{zh?'复制提示词给你的 Agent，它会查阅资料、引导你补齐信息，并准备 Issue 供你确认提交。':'Give your agent this prompt to research the tool, ask for missing details and prepare an issue for your approval.'}</p><div className="tool-submission-actions"><button className="button button-outline tool-prompt-copy" type="button" aria-controls={promptId}>{zh?'复制 Agent 提示词':'Copy agent prompt'}</button><a className="text-link" href={toolPromptPath(locale)} download>{zh?'下载提示词':'Download prompt'} ↓</a></div><p className="tool-prompt-status" role="status" aria-live="polite"></p><details className="tool-prompt-preview"><summary>{zh?'查看完整提示词':'View the full prompt'}</summary><label className="sr-only" htmlFor={promptId}>{zh?'Agent 投稿提示词':'Tool submission agent prompt'}</label><textarea id={promptId} className="tool-prompt-text" readOnly defaultValue={toolAgentPrompt(locale)} rows={12} spellCheck={false}/></details></section>
  </div>
  <div className="tool-submission-checklist"><h3>{zh?'需要准备的信息':'What to include'}</h3><ul>{checklist.map(item=><li key={item}>{item}</li>)}</ul><p>{zh?'中英文均可。不具备某项集成时请明确说明。产品动态选填，收录前由维护者审核。':'English or Chinese is welcome. State when an integration is unavailable. Product updates are optional; maintainers review entries before publication.'}</p></div>
 </div></section>;
}
