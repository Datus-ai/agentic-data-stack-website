/** Stable topic IDs shared by article tags, resource tags and filter URLs. */
const aliases:Record<string,string>={'talk-write-up':'talk-write-up','semantic-layer':'semantic-layer'};
const labels:Record<string,{en:string;zh:string}>={
 'biweekly-digest':{en:'Biweekly Digest',zh:'双周简报'},
 'ontology':{en:'Ontology',zh:'本体'},
 'data-agents':{en:'Data Agents',zh:'数据 Agent'},
 'agent-orchestration':{en:'Agent Orchestration',zh:'Agent 编排'},
 'mcp':{en:'MCP',zh:'MCP'},
 'document-processing':{en:'Document Processing',zh:'文档处理'},
 'architecture':{en:'Architecture',zh:'架构设计'},
 'evaluation':{en:'Evaluation',zh:'评估与验证'},
 'tool-selection':{en:'Tool selection',zh:'工具选型'},
 'interactive-example':{en:'Interactive example',zh:'交互示例'},
 'agentic-data-stack':{en:'Agentic Data Stack',zh:'Agentic Data Stack'},
 'talk-write-up':{en:'Talk write-up',zh:'演讲解读'},
 'hangzhou':{en:'Hangzhou meetup',zh:'杭州 Meetup'},
 'fundamentals':{en:'Fundamentals',zh:'基础概念'},
};
export function topicId(tag:string){const id=tag.trim().toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g,'-').replace(/^-|-$/g,'');return aliases[id]||id;}
export function topicLabel(id:string,locale:'en'|'zh',blocks:ReadonlyArray<{id:string;label:{en:string;zh:string}}>){return labels[id]?.[locale]||blocks.find(b=>b.id===id)?.label[locale]||id.replaceAll('-',' ');}
