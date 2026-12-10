const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');

test('BI category export keeps the designer tool grid and adds one complete localized guide',()=>{
  for(const prefix of ['', 'zh/']) {
    const html=readFileSync('out/'+prefix+'resources/bi-tools.html','utf8');
    assert.match(html,/<h1[^>]*>Agentic BI/);
    assert.match(html,/<title>[^<]*Agentic BI/);
    assert(html.includes('href="https://agenticdatastack.org/'+prefix+'resources/bi-tools"'));
    assert.equal((html.match(/class="agentic-bi-guide site-section"/g)||[]).length,1);
    assert(html.includes(prefix?'如何为 AI Agent 选择 BI 工具':'How to choose BI tools for AI agents'));
    assert(html.includes(prefix?'用同一套任务检验每个候选工具':'Evaluate every candidate with the same task'));
    assert(html.includes('bi-table-wrap')&&html.includes('scope="col"')&&html.includes('scope="row"'));
    assert(html.includes('tool-grid')||html.includes('topic-grid'));
    for(const slug of ['metabase','lightdash','apache-superset','redash','rill']) {
      const target=prefix+'resources/bi-tools/'+slug+'.html';
      assert(html.includes('href="/'+prefix+'resources/bi-tools/'+slug+'"'));
      assert(readFileSync('out/'+target,'utf8').includes('<h1'));
    }
    assert(!html.includes('Articles and case studies for BI Tools are coming soon.'));
  }
});

test('guide renders official evidence links and a localized native consent-aware signup',()=>{
  for(const prefix of ['', 'zh/']) {
    const html=readFileSync('out/'+prefix+'resources/bi-tools.html','utf8');
    const guide=html.split('class="agentic-bi-guide site-section"')[1].split('</main>')[0];
    for(const source of ['https://www.metabase.com/docs/latest/ai/mcp','https://www.metabase.com/docs/latest/ai/agent-api','https://www.lightdash.com/analytics-as-code','https://www.lightdash.com/pricing','https://superset.apache.org/admin-docs/configuration/mcp-server/','https://superset.apache.org/docs/api/','https://redash.io/help/user-guide/integrations-and-api/api/']) assert(guide.includes('href="'+source+'"'));
    assert(guide.includes('metadata__newsletter_consent'));
    assert(guide.includes('value="agreed"'));
    assert(guide.includes('name="metadata__lang" value="'+(prefix?'chinese':'english')+'"'));
    assert(guide.includes('action="https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack"'));
  }
  assert(!readFileSync('out/resources/catalog-service.html','utf8').includes('class="agentic-bi-guide'));
});
