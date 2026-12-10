const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const read=prefix=>readFileSync(`out/${prefix}resources/agent-memory.html`,'utf8');
const tools=['agent-memory/evermind','agent-memory/mem0','agent-memory/letta','agent-memory/zep','data-agents/wrenai','data-agents/crewai','agent-memory/memsearch','agent-memory/graphiti'];
const guide=html=>html.split('class="memory-agent-guide site-section"')[1]?.split('</main>')[0];

test('both final category pages retain the curated canonical tool destinations and the localized memory guide',()=>{
  for(const prefix of ['','zh/']){
    const html=read(prefix),content=guide(html);
    assert(content);
    assert(!html.includes(`href="/${prefix}resources/data-agents/textql"`),"TextQL is excluded from the memory category");
    assert.equal((html.match(/class="memory-agent-guide site-section"/g)||[]).length,1);
    assert(html.includes(prefix?'面向数据工作流的 Agent Memory':'AI Agent Memory for Data Workflows'));
    for(const route of tools){
      assert(html.includes(`href="/${prefix}resources/${route}"`),route);
      assert(readFileSync(`out/${prefix}resources/${route}.html`,'utf8').includes('<h1'));
    }
    const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
    assert.equal(ids.length,new Set(ids).size,'unique anchors');
    for(const match of html.matchAll(/href="#(memory-[^"]+)"/g))assert(ids.includes(match[1]));
    assert.equal((content.match(/<caption>/g)||[]).length,2);
    assert.equal((content.match(/scope="row"/g)||[]).length,10);
    assert.equal((content.match(/scope="col"/g)||[]).length,6);
    assert.equal((content.match(/<details class="faq-item"/g)||[]).length,2);
    assert(content.includes('role="region"')&&content.includes('tabindex="0"'));
    assert(!html.includes('Articles and case studies for Agent Memory are coming soon'));
  }
  assert(!readFileSync('out/resources/catalog-service.html','utf8').includes('memory-agent-guide'));
});

test('final metadata is localized and retains canonical category URLs and language alternates',()=>{
  const descriptions=[];
  for(const prefix of ['','zh/']){
    const html=read(prefix);
    const title=prefix?'AI Agent Memory：记忆类型、工具与数据工作流设计':'AI Agent Memory: Types, Tools &amp; Data Workflow Design';
    assert(html.includes(title));
    const description=html.match(/<meta name="description" content="([^"]+)"/)[1];
    descriptions.push(description);
    for(const property of ['og:title','twitter:title'])assert(html.includes(`content="${title}"`)&&html.includes(property));
    assert(html.includes(`<meta name="twitter:description" content="${description}"`));
    assert(html.includes(`rel="canonical" href="https://agenticdatastack.org/${prefix}resources/agent-memory"`));
    for(const languagePrefix of ['','zh/'])assert(html.includes(`href="https://agenticdatastack.org/${languagePrefix}resources/agent-memory"`));
    assert(!html.includes('content="noindex'));
  }
  assert.notEqual(descriptions[0],descriptions[1]);
});

test('official sources, product boundaries and the fictional data-workflow example survive export',()=>{
  for(const prefix of ['','zh/']){
    const content=guide(read(prefix));
    for(const url of [
      'https://docs.langchain.com/oss/python/concepts/memory',
      'https://www.anthropic.com/research/effective-context-engineering-for-ai-agents',
      'https://docs.mem0.ai/core-concepts/memory-operations/add',
      'https://docs.letta.com/agent-sdk/memory',
      'https://github.com/EverMind-AI/EverOS',
      'https://help.getzep.com/v4/graphiti/getting-started/overview',
      'https://zilliztech.github.io/memsearch/architecture/',
    ])assert(content.includes(`href="${url}"`),url);
    assert(!content.includes('docs.letta.com/guides/agents/memory'));
    for(const text of prefix?['虚构的设计案例','按标识仍可读取','托管 Zep 和开源 Graphiti','记忆中的旧权限不能授予本次访问']:['fictional design scenario','retrievable by ID','managed Zep and open-source Graphiti','Remembered permissions cannot grant access'])assert(content.includes(text),text);
    assert.equal((content.match(/<ol class="semantic-request-flow"/g)||[]).length,1);
    assert.equal((content.match(/<li><strong>/g)||[]).length,10);
  }
});

test('local learning paths and voluntary newsletter signup remain usable in each language',()=>{
  for(const prefix of ['','zh/']){
    const content=guide(read(prefix));
    for(const route of ['semantic-layer-example','resources/semantic-layer','resources/catalog-service','resources/vector-databases','blog/agentic-data-stack-evaluation-framework','blog/data-agent-ontology-memory-digest-november-2026-part-1'])assert(content.includes(`href="/${prefix}${route}"`),route);
    assert(content.includes('action="https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack"'));
    assert(content.includes(`name="metadata__lang" value="${prefix?'chinese':'english'}"`));
    assert(content.includes('name="metadata__newsletter_consent" value="agreed"'));
    assert(content.indexOf('<table')<content.indexOf('<form'));
    assert(!content.includes('download=')&&!content.includes('resource-request-form'));
    for(const route of tools.filter(route=>route.startsWith('agent-memory/'))){
      const html=readFileSync(`out/${prefix}resources/${route}.html`,'utf8');
      const panel=html.match(/<section class="(?:aside-card tool-learning|project-related)"[^>]*>[\s\S]*?<\/section>/g)||[];
      assert(panel.some(section=>section.includes(`href="/${prefix}resources/agent-memory#memory-guide-title"`)));
    }
  }
});

test('memsearch profile documents real CLI and Skills paths without claiming MCP support',()=>{
 for(const prefix of ['','zh/']){
  const html=readFileSync(`out/${prefix}resources/agent-memory/memsearch.html`,'utf8');
  for(const value of ['memsearch index ./memory/ --provider onnx','memsearch search "weekly orders analysis" --provider onnx --top-k 5','memory-recall','https://zilliztech.github.io/memsearch/python-api/','MIT'])assert(html.includes(value),value);
  const hero=html.match(/<section class="[^"]*project-detail-hero[^"]*"[^>]*>[\s\S]*?<\/section>/)[0];
  assert(!hero.includes('<li>MCP</li>'));
  assert(html.includes(prefix?'不依赖 MCP 服务':'rather than an MCP server'));
 }
});

test('talk-based material preserves attribution, bilingual explanations and the resource request gate',()=>{
 for(const prefix of ['','zh/']){
  const content=guide(read(prefix));
  for(const route of ['speakers/zhang-chen','events/hangzhou/2026#recording','resources/events/hangzhou/2026','resources/agent-memory/memsearch'])assert(content.includes(`href="/${prefix}${route}"`),route);
  assert(content.includes('https://arxiv.org/abs/2309.02427'));
  assert(!content.includes('CoALA 论文：Cognitive Architectures for Language Agents'));
  assert(!content.includes('class="bi-source-links"'));
  assert(!content.includes('Original slide in Chinese'));
  assert(new RegExp('<a[^>]+href="https://arxiv.org/abs/2309.02427"[^>]*>'+ (prefix?'CoALA 论文':'CoALA') +'</a>').test(content));
  for(const term of ['Semantic','Episodic','Procedural','Dreaming','RSI'])assert(content.includes(term),term);
  for(const figure of ['agent-memory-paths','memsearch']){
   const image=prefix?`/images/events/hangzhou-2026/recap/${figure}.webp`:`/images/guides/agent-memory/${figure}-en.webp`;
   assert(content.includes(`src="${image}"`));
   assert(content.includes(`href="${image}"`));
   if(!prefix){
    const svg=readFileSync(`public/images/guides/agent-memory/${figure}-en.svg`,'utf8');
    assert(!/[\u3400-\u9fff]/.test(svg),'English diagram contains no Chinese labels');
    assert(svg.includes('English translation of Zhang Chen'));
    assert(readFileSync('out'+image).equals(readFileSync('public'+image)));
   }
  }
  assert.equal((content.match(/class="recap-slide-figure"/g)||[]).length,2);
  for(const id of ['memory-types','memory-recall-consolidation','memory-memsearch-practice','memory-trace-improvement'])assert.equal((content.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
  for(const term of prefix?['在线召回与离线整理','不等于用于计算指标','候选规则','回归评测','Zilliz Cloud']:['Online recall and offline consolidation','different role from the semantic layer','candidate rules','regression evaluation','Zilliz Cloud'])assert(content.includes(term),term);
  assert(!content.includes('href="/downloads/hangzhou-2026-slides.pdf"'));
 }
});
