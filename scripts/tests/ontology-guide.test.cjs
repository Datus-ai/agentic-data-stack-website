const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), ts = require('typescript');
const cache = {};
function load(file) {
  file = path.resolve(file);
  if (cache[file]) return cache[file].exports;
  const module = {exports:{}};
  cache[file] = module;
  new Function('require', 'exports', 'module', ts.transpileModule(fs.readFileSync(file, 'utf8'), {compilerOptions:{module:ts.ModuleKind.CommonJS, esModuleInterop:true}}).outputText)(name => name.endsWith('.json') ? require(path.resolve(path.dirname(file), name)) : name.startsWith('.') ? load(path.resolve(path.dirname(file), name + '.ts')) : require(name), module.exports, module);
  return module.exports;
}
const {getCategoryBySlug, getCategoryProjects} = load('lib/categories.ts');
const {ontologyStatusLabel} = load('lib/ontology-status.ts');
const projects = getCategoryProjects(getCategoryBySlug('ontology'));
const page = prefix => fs.readFileSync(`out/${prefix}resources/ontology.html`, 'utf8');

test('both final exports retain every catalog member, canonical profile and feature-specific maturity', () => {
  assert(projects.length > 10);
  for (const prefix of ['', 'zh/']) {
    const html = page(prefix);
    assert.equal((html.match(/class="ontology-agent-guide site-section"/g) || []).length, 1);
    const tools = html.split('class="ontology-agent-guide')[0];
    for (const {component, category} of projects) {
      const href = `/${prefix}resources/${category.slug}/${component.slug}`;
      assert(tools.includes(`href="${href}"`), href);
      assert(fs.existsSync(`out${href}.html`));
      assert(component.ontologyEvidence, component.slug);
      assert(tools.includes(ontologyStatusLabel(component.ontologyEvidence.status, prefix ? 'zh' : 'en')));
    }
    assert.equal((tools.match(/class="ontology-status /g) || []).length, projects.length);
    assert(html.indexOf('class="ontology-agent-guide') > html.indexOf('ontology-status'));
  }
});

test('both languages include comparison, traceable example, validation distinction and acceptance tasks', () => {
  for (const prefix of ['', 'zh/']) {
    const html = page(prefix), guide = html.split('class="ontology-agent-guide site-section"')[1].split('</main>')[0];
    assert.equal((guide.match(/scope="row"/g) || []).length, 4);
    assert.equal((guide.match(/<details class="faq-item"/g) || []).length, 2);
    const checks = guide.match(/<ol class="bi-checks">([\s\S]*?)<\/ol>/)[1];
    assert.equal((checks.match(/<li>/g) || []).length, 6);
    for (const id of ['ontology-guide-title', 'ontology-example', 'ontology-acceptance']) {
      assert(html.includes(`href="#${id}"`));
      assert(html.includes(`id="${id}"`));
    }
    for (const source of ['https://www.w3.org/TR/skos-primer/', 'https://www.w3.org/TR/owl2-overview/', 'https://www.w3.org/TR/shacl/', 'https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl']) assert(guide.includes(`href="${source}"`));
    assert(guide.includes('paid_by'));
    assert(guide.includes('received_by'));
    assert(guide.includes('ontology-relationship-figure'));
    const graph = guide.match(/<svg class="ontology-relationship-svg"[\s\S]*?<\/svg>/)[0];
    assert(graph.includes('<title') && graph.includes('<desc'));
    for (const type of ['Customer', 'OrderLine', 'Product']) assert(graph.includes(type));
    assert.equal((guide.match(/class="ontology-step-graphic"/g) || []).length, 4);
    assert(guide.includes(prefix ? '这是虚构的建模任务' : 'This is a fictional modeling task'));
    assert(guide.includes(prefix ? '推理与约束校验需要分别验证' : 'Test reasoning and constraint validation separately'));
    assert(guide.includes(prefix ? 'Released 或 Experimental 不等于 GA' : 'Released or Experimental does not mean GA'));
    assert(guide.includes(prefix ? '本体中的关系不会自动授予' : 'a relationship in the ontology does not grant'));
  }
});

test('ontology metadata is localized and consistent across canonical, schema and social descriptions', () => {
  const descriptions = [];
  for (const prefix of ['', 'zh/']) {
    const html = page(prefix), url = `https://agenticdatastack.org/${prefix}resources/ontology`;
    const description = html.match(/<meta name="description" content="([^"]+)"/)[1];
    descriptions.push(description);
    assert(html.includes(prefix ? 'Data Agent 本体选型指南' : 'Ontology vs Semantic Layer for Data Agents'));
    assert(html.includes(`rel="canonical" href="${url}"`));
    assert(html.includes(`name="twitter:description" content="${description}"`));
    assert(html.includes(`property="og:description" content="${description}"`));
    for (const lang of ['', 'zh/']) assert(html.includes(`href="https://agenticdatastack.org/${lang}resources/ontology"`));
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const collection = schemas.find(item => item['@type'] === 'CollectionPage');
    if (!prefix) { assert(collection); assert.equal(collection.url, url); }
  }
  assert.notEqual(...descriptions);
});

test('resource discovery and semantic guide lead to the localized ontology guide; signup stays explicit', () => {
  for (const prefix of ['', 'zh/']) {
    const target = `/${prefix}resources/ontology#ontology-guide-title`;
    const hub = fs.readFileSync(`out/${prefix}resources.html`, 'utf8');
    const cards = [...hub.matchAll(/<article class="discovery-card[^>]*>[\s\S]*?<\/article>/g)].map(match => match[0]);
    const card = cards.find(card => card.includes(`href="${target}"`));
    assert(card);
    for (const tag of ['tag-ontology', 'tag-tool-selection', 'tag-evaluation']) assert(card.includes(tag));
    assert(fs.readFileSync(`out/${prefix}resources/semantic-layer.html`, 'utf8').includes(`href="${target}"`));
    const guide = page(prefix).split('class="ontology-agent-guide site-section"')[1].split('</main>')[0];
    for (const route of ['resources/catalog-service', 'resources/semantic-layer', 'resources/graph-database', 'semantic-layer-example', 'newsletter']) assert(guide.includes(`href="/${prefix}${route}"`));
    assert(guide.includes('name="metadata__newsletter_consent" value="agreed"'));
    assert(guide.includes(`name="metadata__lang" value="${prefix ? 'chinese' : 'english'}"`));
    assert(guide.indexOf('<table') < guide.indexOf('<form'));
  }
});
