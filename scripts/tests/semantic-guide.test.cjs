const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');

const read=prefix=>readFileSync(`out/${prefix}resources/semantic-layer.html`,'utf8');
const tools=['dosi','cube','dbt-semantic-layer','honeydew','relationalai'];

test('both final category pages retain every tool and one complete localized semantic guide',()=>{
  for(const prefix of ['','zh/']){
    const html=read(prefix);
    assert.equal((html.match(/class="semantic-agent-guide site-section"/g)||[]).length,1);
    assert.match(html,prefix?/<h1[^>]*>面向 AI Agent 的语义层<\/h1>/:/<h1[^>]*>Semantic Layer for AI Agents<\/h1>/);
    for(const slug of tools){
      assert(html.includes(`href="/${prefix}resources/semantic-layer/${slug}"`));
      assert(readFileSync(`out/${prefix}resources/semantic-layer/${slug}.html`,'utf8').includes('<h1'));
    }
    const guide=html.split('class="semantic-agent-guide site-section"')[1].split('</main>')[0];
    assert(guide.includes(`href="/${prefix}resources/bi-tools/rill"`),'Rill uses its canonical BI profile from the semantic guide');
    assert(!guide.includes(`href="/${prefix}resources/semantic-layer/rill"`),'no duplicate profile URL');
    assert.equal((guide.match(/scope="row"/g)||[]).length,6);
    assert.equal((guide.match(/<details class="faq-item"/g)||[]).length,3);
    assert.equal((guide.match(/<ol class="semantic-request-flow"/g)||[]).length,1);
    assert(guide.includes('bi-table-wrap')&&guide.includes('scope="col"'));
    for(const id of ['semantic-guide-title','semantic-tool-paths','semantic-acceptance']){
      assert(html.includes(`id="${id}"`));
      assert(html.includes(`href="#${id}"`));
    }
    for(const text of ['eliminates the risk','confident that the resulting metrics align','authoritative source of business truth']) assert(!html.includes(text));
    assert(!html.includes('semantic-example-entry'));
  }
  assert(!readFileSync('out/resources/catalog-service.html','utf8').includes('class="semantic-agent-guide'));
});

test('rendered titles, descriptions, canonicals, language alternates and share metadata match the semantic guide',()=>{
  const descriptions=[];
  for(const prefix of ['','zh/']){
    const html=read(prefix);
    const title=prefix?'面向 AI Agent 的语义层：定义、工具与选型验证':'Semantic Layer for AI Agents: Concepts, Tools &amp; Evaluation';
    assert(html.includes(title));
    descriptions.push(html.match(/<meta name="description" content="([^"]+)"/)[1]);
    assert(html.includes(`rel="canonical" href="https://agenticdatastack.org/${prefix}resources/semantic-layer"`));
    assert(html.includes('href="https://agenticdatastack.org/resources/semantic-layer"'));
    assert(html.includes('href="https://agenticdatastack.org/zh/resources/semantic-layer"'));
    assert(html.includes(`<meta name="twitter:title" content="${title}"`));
    assert(html.includes(`<meta name="twitter:description" content="${descriptions.at(-1)}"`));
    const schema=[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match=>JSON.parse(match[1]));
    const collection=schema.find(item=>item['@type']==='CollectionPage');
    if(!prefix){assert(collection);assert.equal(collection.url,'https://agenticdatastack.org/resources/semantic-layer');}
  }
  assert.notEqual(descriptions[0],descriptions[1]);
});

test('documented boundaries and all official references survive the designer export',()=>{
  for(const prefix of ['','zh/']){
    const html=read(prefix);
    for(const url of [
      'https://dosi.datus.ai/mcp/',
      'https://docs.cube.dev/docs/integrations/mcp-server',
      'https://docs.getdbt.com/docs/build/about-metricflow',
      'https://docs.getdbt.com/docs/dbt-apis/sl-api-overview',
      'https://docs.getdbt.com/docs/dbt-ai/about-mcp',
      'https://honeydew.ai/apis-and-mcp/',
      'https://docs.relational.ai/build/agents/start-with-a-coding-agent',
      'https://arxiv.org/abs/2005.11401',
      'https://www.w3.org/TR/owl2-primer/',
    ]) assert(html.includes(`href="${url}"`));
    for(const text of ['compile_sql','REST','OAuth','Cube Core','MetricFlow','GraphQL','RAI Native App']) assert(html.includes(text));
    assert(html.includes(prefix?'只读提示也不能代替只读数据库身份':'read-only hints do not replace a read-only database identity'));
    assert(html.includes(prefix?'开源 MetricFlow 与托管 API 服务分开评估':'Evaluate open-source MetricFlow separately from the managed API service'));
    assert(html.includes(prefix?'表格不表示本站执行过产品基准测试':'not a product benchmark'));
  }
});

test('follow-up resources and explicit newsletter signup remain localized without gating the guide',()=>{
  for(const prefix of ['','zh/']){
    const html=read(prefix);
    const guide=html.split('class="semantic-agent-guide site-section"')[1].split('</main>')[0];
    for(const route of ['semantic-layer-example','resources/catalog-service','blog/datus-business-context-hangzhou','blog/agentic-data-stack-evaluation-framework']) assert(guide.includes(`href="/${prefix}${route}"`));
    assert(guide.includes('action="https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack"'));
    assert(guide.includes('name="metadata__newsletter_consent" value="agreed"'));
    assert(guide.includes(`name="metadata__lang" value="${prefix?'chinese':'english'}"`));
    assert(guide.indexOf('<table')<guide.indexOf('<form'));
    assert(!guide.includes('request-resource-form'));
  }
});
