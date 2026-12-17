const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ts = require('typescript');
const matter = require('gray-matter');

// Exercise the real TypeScript helpers without adding a test-only runtime dependency.
function createLoader(mocks={}) {
  const cache = {};
  return function load(file) {
    file = path.resolve(file);
    if (cache[file]) return cache[file].exports;
    const module = {exports:{}};
    cache[file] = module;
    const localRequire = name => {
      if (Object.hasOwn(mocks,name)) return mocks[name];
      const target = name.startsWith('@/') ? path.resolve(name.slice(2)) :
        name.startsWith('.') ? path.resolve(path.dirname(file), name) : null;
      if (!target) return require(name);
      if (target.endsWith('.json')) return require(target);
      return load(fs.existsSync(target+'.ts') ? target+'.ts' : target+'.tsx');
    };
    const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), {
      compilerOptions:{module:ts.ModuleKind.CommonJS, target:ts.ScriptTarget.ES2022,
        jsx:ts.JsxEmit.ReactJSX, esModuleInterop:true},
    }).outputText;
    new Function('require', 'exports', 'module', source)(localRequire, module.exports, module);
    return module.exports;
  };
}
const load = createLoader();

const recordsApi = load('lib/update-records.ts');
const {parseUpdateRecord, getUpdateRecord, getAllUpdateRecords, extractUpdateReferences,
  expandUpdateReferences, updateAnchor, updateKinds} = recordsApi;
const {selectProjectUpdates, getProjectUpdates, validateUpdateTargets} = load('lib/project-updates.ts');
const {getBlogPostBySlug} = load('lib/blog.ts');
const {getTranslation} = load('lib/translated-content.ts');
const {calculateReadingTime} = load('lib/reading-time.ts');
const {categories} = load('lib/categories.ts');
const sha = value => crypto.createHash('sha256').update(value.trim()).digest('hex');
const sample = {
  title:'Sample announcement', summary:'One announcement, shared across its related views.',
  date:'2026-11-05', kind:'product-update', organizations:[{id:'example', name:'Example'}],
  projectIds:['data-platforms/snowflake'], stackBlocks:['semantic-layer'],
  sourceUrl:'https://example.com/announcement', digestSlug:'sample-digest', draft:false,
};
const localized = {title:'示例公告', summary:'同一条动态在相关页面中复用。'};
const asMdx = (data, body='The complete announcement and its editorial analysis.') =>
  matter.stringify(body, Object.fromEntries(Object.entries(data).filter(([, value]) => value !== undefined)));
const parse = (changes={}, chinese=localized) =>
  parseUpdateRecord('sample-update', asMdx({...sample, ...changes}), asMdx(chinese, '完整的公告与编辑解读。'));

test('record parsing validates dates, IDs, types, sources and both complete translations', () => {
  const record = parse();
  assert.equal(record.id, 'sample-update');
  assert.equal(record.date, '2026-11-05');
  assert.equal(record.locales.zh.title, localized.title);
  assert.equal(record.locales.en.body, 'The complete announcement and its editorial analysis.');
  assert.equal(parse({date:undefined}).date, undefined, 'an unknown announcement date is not invented');
  for (const changes of [
    {date:'2026-02-30'}, {date:'2026-11-5'}, {date:new Date('2026-11-05')},
    {kind:'release'}, {title:''}, {summary:null}, {digestSlug:'../other'},
    {sourceUrl:'http://example.com/update'}, {sourceUrl:'javascript:alert(1)'},
    {sourceUrl:'https://user:password@example.com/update'},
    {projectIds:['snowflake']}, {projectIds:['data-platforms/../snowflake']},
    {projectIds:['data-platforms/snowflake', 'data-platforms/snowflake']},
    {stackBlocks:['../semantic-layer']}, {organizations:[]},
    {organizations:[{id:'example',name:'Example'},{id:'example',name:'Duplicate'}]},
    {organizations:[{id:'example',name:''}]}, {draft:'false'},
  ]) assert.throws(() => parse(changes), undefined, JSON.stringify(changes));
  for (const chinese of [{summary:'摘要'}, {title:'标题'}, {...localized, summary:''}])
    assert.throws(() => parse({}, chinese), undefined, 'required Chinese copy');
  assert.throws(() => parseUpdateRecord('sample-update', asMdx(sample), asMdx(localized, '')),
    undefined, 'the full Chinese body is required');
});

test('update lookup rejects unknown IDs and traversal before reading arbitrary files', () => {
  for (const id of ['../package', '../../content/blog/post', '/tmp/record', 'a/b', 'a\\b',
    'a%2fb', '', '.', '..', 'Sample', 'sample.mdx', 'sample--update']) {
    assert.throws(() => getUpdateRecord(id), /Invalid update ID/, id);
    assert.throws(() => parseUpdateRecord(id, asMdx(sample), asMdx(localized)), /Invalid update ID/, id);
  }
  assert.throws(() => getUpdateRecord('nonexistent-update-record'), /both English and Chinese|Unknown update/);
  assert.throws(() => expandUpdateReferences('<DigestUpdate id="nonexistent-update-record" />'),
    /both English and Chinese|Unknown update/);
  assert.deepEqual(extractUpdateReferences(`Snowflake and LangChain are mentioned in prose.
<DigestUpdate id="first-update" />
<DigestUpdate id='second-update' />
\`\`\`mdx
<DigestUpdate id="example-only" />
\`\`\`
~~~mdx
<DigestUpdate id="another-example" />
~~~`), ['first-update', 'second-update']);
});

const fixtureRecord = (id, date, changes={}) => ({...parse(), id, date, ...changes});
const fixtureDigest = (slug, date, updateIds, changes={}) => ({
  slug, date, isDraft:false, title:{en:slug, zh:slug+'中文'}, hasChinese:true,
  updateIds, chineseUpdateIds:updateIds, ...changes,
});
const NOW = Date.parse('2026-12-07T12:00:00Z');

test('tool updates use explicit product IDs, announcement dates and a default three-item limit', () => {
  const records = [
    fixtureRecord('earliest', '2026-11-01', {digestSlug:'newer-digest'}),
    fixtureRecord('latest', '2026-11-30', {digestSlug:'older-digest'}),
    fixtureRecord('middle', '2026-11-20', {digestSlug:'older-digest'}),
    fixtureRecord('fourth', '2026-11-10', {digestSlug:'newer-digest'}),
    fixtureRecord('same-company-other-product', '2026-12-01', {
      digestSlug:'newer-digest', projectIds:['data-platforms/databricks'],
    }),
  ];
  const digests = [
    fixtureDigest('older-digest', '2026-12-01', ['latest','middle']),
    fixtureDigest('newer-digest', '2026-12-03', ['earliest','fourth','same-company-other-product']),
  ];
  const result = selectProjectUpdates(records, digests, 'data-platforms/snowflake', 'en', NOW);
  assert.deepEqual(result.map(item => item.record.id), ['latest','middle','fourth']);
  assert.equal(result[0].href, '/blog/older-digest#update-latest');
  assert.equal(result[0].digest.date, '2026-12-01', 'publication remains distinct from the announcement date');
  assert.equal(selectProjectUpdates(records, digests, 'data-platforms/snowflake', 'en', NOW, 10).length, 4);
  assert.deepEqual(selectProjectUpdates(records, digests, 'snowflake', 'en', NOW), [], 'unqualified names are not product IDs');
  assert.deepEqual(selectProjectUpdates(records, digests, 'data-platforms/snowflake', 'en', NOW, 0), []);
  const zh = selectProjectUpdates(records, digests, 'data-platforms/snowflake', 'zh', NOW);
  assert.equal(zh[0].title, localized.title);
  assert.equal(zh[0].summary, localized.summary);
  assert.equal(zh[0].href, '/zh/blog/older-digest#update-latest');
  for (const limit of [-1, 1.5, NaN]) assert.throws(() => selectProjectUpdates(records, digests,
    'data-platforms/snowflake', 'en', NOW, limit));
  assert.throws(() => selectProjectUpdates(records, digests, 'data-platforms/snowflake', 'en', NaN));
});

test('a record appears only after its own referenced, non-draft digest is published in the requested language', () => {
  const eligible = fixtureRecord('eligible', '2026-11-01');
  const records = [eligible,
    fixtureRecord('draft-record', '2026-11-30', {draft:true}),
    fixtureRecord('future-record', '2027-01-01'),
    fixtureRecord('draft-digest-record', '2026-11-30', {digestSlug:'draft-digest'}),
    fixtureRecord('future-digest-record', '2026-11-30', {digestSlug:'future-digest'}),
    fixtureRecord('missing-digest-record', '2026-11-30', {digestSlug:'missing-digest'}),
    fixtureRecord('not-referenced', '2026-11-30'),
    fixtureRecord('referenced-elsewhere', '2026-11-30', {digestSlug:'another-digest'}),
  ];
  const digests = [fixtureDigest('sample-digest', '2026-12-03',
    ['eligible','draft-record','future-record','referenced-elsewhere']),
    fixtureDigest('draft-digest', '2026-12-03', ['draft-digest-record'], {isDraft:true}),
    fixtureDigest('future-digest', '2027-01-01', ['future-digest-record']),
    fixtureDigest('another-digest', '2026-12-03', []),
  ];
  assert.deepEqual(selectProjectUpdates(records, digests, 'data-platforms/snowflake', 'en', NOW, 20)
    .map(item => item.record.id), ['eligible']);
  assert.deepEqual(selectProjectUpdates(records, digests, 'data-platforms/snowflake', 'en',
    Date.parse('2026-12-02T00:00:00Z')), [], 'the November announcement waits for the December digest publication');
  const untranslated = digests.map(digest => ({...digest, hasChinese:false}));
  assert.equal(selectProjectUpdates(records, untranslated, 'data-platforms/snowflake', 'en', NOW).length, 1);
  assert.deepEqual(selectProjectUpdates(records, untranslated, 'data-platforms/snowflake', 'zh', NOW), []);
  const translatedWithoutUpdate = digests.map(digest => ({...digest, chineseUpdateIds:[]}));
  assert.equal(selectProjectUpdates(records, translatedWithoutUpdate, 'data-platforms/snowflake', 'en', NOW).length, 1);
  assert.deepEqual(selectProjectUpdates(records, translatedWithoutUpdate, 'data-platforms/snowflake', 'zh', NOW), [],
    'an explicitly empty translated reference list never falls back to English sections');
  const undated = fixtureRecord('undated', undefined);
  const selected = selectProjectUpdates([undated], [fixtureDigest('sample-digest', '2026-12-03', ['undated'])],
    'data-platforms/snowflake', 'en', NOW);
  assert.equal(selected[0].record.date, undefined, 'a fallback sort date does not become an announcement date');
});

// Virtual future records exercise authoring rules without mutating the archived content.
function virtualRecords() {
  const files = new Map();
  for (const [id,changes] of Object.entries({
    'sample-update':{}, 'chinese-only-update':{}, 'draft-update':{draft:true},
    'other-edition-update':{digestSlug:'other-digest'},
  })) {
    files.set(path.resolve('content/updates/'+id+'.mdx'), asMdx({...sample,...changes}));
    files.set(path.resolve('content/zh/updates/'+id+'.mdx'), asMdx(localized,'完整的公告与编辑解读。'));
  }
  const virtualFs = {...fs,
    existsSync:file => files.has(String(file)) || fs.existsSync(file),
    readFileSync:(file,...args) => files.has(String(file)) ? files.get(String(file)) : fs.readFileSync(file,...args),
  };
  return createLoader({'node:fs':virtualFs})('lib/update-records.ts');
}

test('shared reference validation rejects duplicates, another edition and draft records in either language', () => {
  const api = virtualRecords();
  for (const locale of ['en','zh']) {
    assert.deepEqual(api.validateDigestUpdateReferences('<DigestUpdate id="sample-update" />',
      'sample-digest',false,locale), ['sample-update']);
    assert.throws(() => api.validateDigestUpdateReferences(
      '<DigestUpdate id="sample-update" />\n<DigestUpdate id="sample-update" />',
      'sample-digest',false,locale), /repeat|duplicate/i, locale+' duplicate reference');
    assert.throws(() => api.validateDigestUpdateReferences('<DigestUpdate id="other-edition-update" />',
      'sample-digest',false,locale), /belong/i, locale+' wrong owning edition');
    assert.throws(() => api.validateDigestUpdateReferences('<DigestUpdate id="draft-update" />',
      'sample-digest',false,locale), /draft/i, locale+' published translation cannot reveal a draft record');
    assert.deepEqual(api.validateDigestUpdateReferences('<DigestUpdate id="draft-update" />',
      'sample-digest',true,locale), ['draft-update'], locale+' explicit draft preview remains possible');
    assert.throws(() => api.validateDigestUpdateReferences('<DigestUpdate id="missing-update" />',
      'sample-digest',false,locale), /both English and Chinese|Unknown update/, locale+' unknown reference');
  }
});

test('live project selection links only to updates actually present in the selected digest translation', () => {
  const api = virtualRecords();
  let translatedContent = '该期译文尚未收录这条动态。';
  const post = {slug:'sample-digest',isDraft:false,
    frontmatter:{series:'biweekly-digest',date:'2026-12-03',title:'Sample digest'},
    content:'<DigestUpdate id="sample-update" />'};
  const isolated = createLoader({
    './blog':{getAllBlogPosts:() => [post]},
    './translated-content':{getTranslation:() => ({title:'示例简报',content:translatedContent})},
    './update-records':{...api,getAllUpdateRecords:() => [api.getUpdateRecord('sample-update'),api.getUpdateRecord('chinese-only-update')]},
  })('lib/project-updates.ts');
  const project = 'data-platforms/snowflake';
  assert.deepEqual(isolated.getProjectUpdates(project,'en',NOW).map(update => update.record.id), ['sample-update']);
  assert.deepEqual(isolated.getProjectUpdates(project,'zh',NOW), [], 'an existing translation without this reference has no broken deep link');
  translatedContent = '<DigestUpdate id="chinese-only-update" />';
  const chinese = isolated.getProjectUpdates(project,'zh',NOW);
  assert.deepEqual(chinese.map(update => update.record.id), ['chinese-only-update'], 'the actual Chinese references determine Chinese eligibility');
  assert.equal(chinese[0].href, '/zh/blog/sample-digest#update-chinese-only-update');
  assert.deepEqual(isolated.getProjectUpdates(project,'en',NOW).map(update => update.record.id), ['sample-update'],
    'a Chinese-only section is not invented in the English digest');
  translatedContent = '<DigestUpdate id="sample-update" />\n<DigestUpdate id="sample-update" />';
  assert.throws(() => isolated.getProjectUpdates(project,'zh',NOW), /repeat|duplicate/i,
    'the tool feed also validates the actual translated digest before creating links');
});

const findElements = (element,predicate) => {
  if (!element || typeof element !== 'object') return [];
  const children = element.props?.children;
  return [...(predicate(element) ? [element] : []),
    ...(Array.isArray(children) ? children.flat(Infinity) : [children]).flatMap(child => findElements(child,predicate))];
};

test('future updates without legacy anchors render headings that the live table of contents can target', () => {
  const record = parse({title:'Context 2.1: “Trust” & control'});
  assert.equal(record.locales.en.legacyAnchor, undefined);
  const renderUpdate = createLoader({
    '@/lib/update-records':{...recordsApi,getUpdateRecord:() => record},
    'next-mdx-remote/rsc':{MDXRemote:() => null}, 'remark-gfm':() => {}, 'rehype-slug':() => {},
  })('components/blog/DigestUpdate.tsx').default;
  const update = renderUpdate({id:record.id,locale:'en'});
  const heading = findElements(update,element => element.type === 'h3')[0];
  assert(heading?.props.id, 'a newly authored update gets an actual heading ID');
  const hooks = {
    useState:initial => [initial,() => {}],
    useMemo:compute => compute(),
    // Observing the viewport is unrelated to the rendered link targets.
    useEffect:() => {},
  };
  const TableOfContents = createLoader({react:hooks})('components/blog/TableOfContents.tsx').default;
  const content = `## Context\n\n### ${record.locales.en.title}\n\n## Next steps`;
  const toc = TableOfContents({content});
  const link = findElements(toc,element => element.type === 'a' && element.props.children === record.locales.en.title)[0];
  assert.equal(link?.props.href, '#'+heading.props.id, 'the actual TOC link resolves to the actual rendered heading');
  const chineseUpdate = renderUpdate({id:record.id,locale:'zh'});
  const chineseHeading = findElements(chineseUpdate,element => element.type === 'h3')[0];
  assert(chineseHeading?.props.id, 'a title containing only Chinese characters still gets a nonempty heading ID');
  assert.notEqual(chineseHeading.props.id, chineseUpdate.props.id, 'the heading does not duplicate its enclosing shared section ID');
  record.locales.en.legacyAnchor = 'retained-existing-heading';
  assert.equal(findElements(renderUpdate({id:record.id,locale:'en'}),element => element.type === 'h3')[0].props.id,
    'retained-existing-heading', 'migration anchors retain precedence over the fallback');
});

test('Chinese article rendering validates its actual update references before rendering the digest', () => {
  const api = virtualRecords();
  let translatedContent = '<DigestUpdate id="sample-update" />';
  const noop = () => null;
  const post = {slug:'sample-digest',isDraft:false,frontmatter:{series:'biweekly-digest',date:'2026-12-03',title:'Sample digest'}};
  const ChineseContent = createLoader({
    '@/components/resources/ProjectDetail':noop,
    '@/components/resources/AgenticBiGuide':{default:noop,biGuideMeta:{}},
    '@/components/resources/CatalogGuide':{default:noop,catalogGuideMeta:{}},
    '@/components/resources/SemanticLayerGuide':{default:noop,semanticGuideMeta:{}},
    '@/components/discovery/StackHub':noop, './EventRecapContent':{EventResourceCard:noop},
    './Pages':{Shell:noop}, 'next/link':noop,
    'next/navigation':{notFound:() => {throw new Error('unexpected missing page');}},
    'next-mdx-remote/rsc':{MDXRemote:noop}, 'remark-gfm':noop, 'rehype-slug':noop,
    '@/lib/blog':{getBlogPostBySlug:() => post,getAllBlogPosts:() => [post]},
    '@/lib/newsletter':{getNewsletterBySlug:noop,getAllNewsletterIssues:() => []},
    '@/lib/translated-content':{getTranslation:() => ({title:'示例简报',description:'简报描述',format:'mdx',content:translatedContent})},
    '@/components/newsletter/SubscribeForm':noop, '@/components/blog/DigestUpdate':noop,
    '@/lib/update-records':api,
  })('components/community/ChineseContent.tsx').default;
  assert.doesNotThrow(() => ChineseContent({slug:['blog','sample-digest']}));
  for (const [content,message] of [
    ['<DigestUpdate id="sample-update" />\n<DigestUpdate id="sample-update" />', /repeat|duplicate/i],
    ['<DigestUpdate id="other-edition-update" />', /belong/i],
    ['<DigestUpdate id="draft-update" />', /draft/i],
  ]) {
    translatedContent = content;
    assert.throws(() => ChineseContent({slug:['blog','sample-digest']}), message,
      'translated content must be validated independently of the English source');
  }
});

test('real record targets resolve to existing qualified projects and Stack blocks', () => {
  const records = getAllUpdateRecords();
  assert.doesNotThrow(() => validateUpdateTargets(records));
  assert.throws(() => validateUpdateTargets([fixtureRecord('bad-target', '2026-11-01',
    {projectIds:['data-platforms/does-not-exist']})]), /Unknown project/);
  assert.throws(() => validateUpdateTargets([fixtureRecord('bad-block', '2026-11-01',
    {stackBlocks:['does-not-exist']})]), /Unknown Stack block/);
});

const migration = require('./fixtures/november-2026-update-migration.json');
const projectIds = ['data-platforms/snowflake','data-platforms/databricks','agent-observability/langsmith'];
const ontologyUpdateIds = new Set(['2026-11-03-snowflake-business-ontology',
  '2026-11-11-databricks-genie-ontology','2026-11-17-collate-2-1']);

test('the ten November records have one canonical metadata definition and complete original bilingual bodies', () => {
  const records = getAllUpdateRecords();
  const expectedIds = migration.records.map(record => record.id).sort();
  assert.equal(expectedIds.length, 10);
  for (const id of expectedIds) assert(records.some(record => record.id === id), id+' archived record retained');
  const files = directory => fs.readdirSync(directory).filter(file => file.endsWith('.mdx')).sort();
  assert.deepEqual(files('content/updates'), files('content/zh/updates'), 'every record has matching language files');
  assert.deepEqual(records.map(record => record.id+'.mdx').sort(), files('content/updates'),
    'all current files are parsed, including later publications');
  for (const expected of migration.records) {
    const record = getUpdateRecord(expected.id);
    for (const field of ['date','kind','organizations','projectIds','sourceUrl','digestSlug'])
      assert.deepEqual(record[field], expected[field], expected.id+' canonical '+field);
    assert.deepEqual(record.stackBlocks,ontologyUpdateIds.has(expected.id)
      ?['ontology',...expected.stackBlocks]:expected.stackBlocks,
      expected.id+' retains original capabilities with explicit Ontology enrichment only where covered');
    assert.equal(record.draft, false);
    assert.equal(updateAnchor(record.id), 'update-'+record.id);
    assert(updateKinds[record.kind].en && updateKinds[record.kind].zh, record.id+' localized content type');
    for (const locale of ['en','zh']) {
      const copy = record.locales[locale], original = expected.locales[locale];
      assert.equal(copy.title, original.title, record.id+' '+locale+' original heading');
      assert.equal(copy.legacyAnchor, original.legacyAnchor, record.id+' '+locale+' existing inbound anchor');
      assert.equal(sha(copy.body), original.bodySha256,
        record.id+' '+locale+' complete original prose, links, figure and analysis');
      assert(copy.summary.length > 15 && copy.summary.length < 250, record.id+' '+locale+' concise summary');
    }
    const chinese = matter(fs.readFileSync('content/zh/updates/'+record.id+'.mdx','utf8')).data;
    assert.deepEqual(Object.keys(chinese).sort(), ['legacyAnchor','summary','title'],
      record.id+' Chinese copy inherits shared metadata');
    const english = matter(fs.readFileSync('content/updates/'+record.id+'.mdx','utf8')).data;
    assert.deepEqual(Object.keys(english).sort(), ['categorySlug','date','digestSlug','draft','kind','legacyAnchor',
      'organizations','projectIds','sourceUrl','stackBlocks','summary','title'].sort());
  }
  const baselineRecords = expectedIds.map(id => getUpdateRecord(id));
  const baselineDigests = migration.digests.filter(digest => digest.locale === 'en').map(digest => {
    const chinese = migration.digests.find(copy => copy.slug === digest.slug && copy.locale === 'zh');
    return fixtureDigest(digest.slug, digest.frontmatter.date, digest.updateIds,
      {title:{en:digest.frontmatter.title,zh:chinese.frontmatter.title}});
  });
  assert.deepEqual([...new Set(baselineRecords.flatMap(record => record.projectIds))].sort(), projectIds.slice().sort());
  assert.deepEqual(getUpdateRecord('2026-11-17-collate-2-1').projectIds, [],
    'Collate paid-product functionality is not attributed to OpenMetadata');
  assert.deepEqual(getUpdateRecord('2026-11-05-langchain-async-subagents').projectIds, [],
    'Deep Agents is not attributed to LangGraph, LangChain or LangSmith through company ownership');
  for (const id of projectIds) for (const locale of ['en','zh'])
    assert.equal(selectProjectUpdates(baselineRecords, baselineDigests, id, locale, NOW).length, 1,
      id+' '+locale+' archived exact tool association');
  const relatedCompanyRecords = ['2026-11-17-collate-2-1','2026-11-05-langchain-async-subagents']
    .map(id => getUpdateRecord(id));
  for (const id of ['metadata/openmetadata','catalog-service/openmetadata','agent-orchestration/langgraph',
    'agent-orchestration/langchain','agent-observability/langfuse','semantic-layer/cube'])
    assert.deepEqual(selectProjectUpdates(relatedCompanyRecords, baselineDigests, id, 'en', NOW), [],
      id+' no inferred company/category association from the archived Collate or Deep Agents updates');
});

test('expanded bilingual editions organize exact update records by the changed capability', () => {
  const referenced=new Set();
  for(const original of migration.digests){
    const parsed=matter(fs.readFileSync(original.path,'utf8'));
    for(const field of ['date','coverageStart','coverageEnd','series'])
      assert.equal(parsed.data[field],original.frontmatter[field],original.path+' preserves publication and coverage');
    const ids=recordsApi.validateDigestUpdateReferences(parsed.content,original.slug,false,original.locale);
    assert(ids.length>original.updateIds.length);
    for(const id of original.updateIds)assert(ids.includes(id),id+' original item retained');
    assert.equal(new Set(ids).size,ids.length,'one appearance per update');
    const counterpart=migration.digests.find(d=>d.slug===original.slug&&d.locale!==original.locale);
    assert.deepEqual(ids,extractUpdateReferences(matter(fs.readFileSync(counterpart.path,'utf8')).content));
    const expanded=expandUpdateReferences(parsed.content,original.locale);
    assert(!expanded.includes('<DigestCategory')&&!expanded.includes('<DigestUpdate'));
    for(const id of ids){
      const record=getUpdateRecord(id);referenced.add(id);
      assert.equal(record.digestSlug,original.slug);
      assert(record.categorySlug,'an explicit development category is required');
      if(record.date)assert(record.date>=parsed.data.coverageStart&&record.date<=parsed.data.coverageEnd,id+' coverage window');
      assert(expanded.includes(record.locales[original.locale].body));
    }
    if(original.locale==='en'){
      const post=getBlogPostBySlug(original.slug);
      assert.equal(post.readingContent,expanded);
      assert.equal(post.readingTime,calculateReadingTime(expanded));
    }
  }
  const novemberSlugs = new Set(migration.digests.map(digest => digest.slug));
  assert.deepEqual([...referenced].sort(), getAllUpdateRecords().filter(record => novemberSlugs.has(record.digestSlug)).map(record => record.id).sort(),
    'all November records appear in their bilingual editions');
  const snowflake=getUpdateRecord('2026-11-03-snowflake-business-ontology');
  assert.equal(snowflake.categorySlug,'ontology');
  assert.equal(getUpdateRecord('2026-11-30-databricks-november-update').categorySlug,'semantic-layer');
  const missing='<DigestUpdate id="'+snowflake.id+'" />';
  assert.throws(()=>recordsApi.validateDigestUpdateReferences(missing,snowflake.digestSlug,false),/must appear under ontology/);
  assert.throws(()=>recordsApi.validateDigestUpdateReferences('<DigestCategory slug="data-platforms" />\n'+missing,snowflake.digestSlug,false),/must appear under ontology/);
  assert.doesNotThrow(()=>recordsApi.validateDigestUpdateReferences('<DigestCategory slug="ontology" />\n'+missing,snowflake.digestSlug,false));
  assert.throws(()=>parse({categorySlug:'not-a-category'}),/Unknown update category/);
  assert.equal(parse({categorySlug:'ontology'}).categorySlug,'ontology');
});

test('coverage review accounts for its catalog snapshot without manufacturing news for later additions', () => {
  const review=JSON.parse(fs.readFileSync('content/november-2026-tool-coverage.json','utf8'));
  // The recorded review is a historical catalog snapshot. A later reviewedAt
  // is not a creation date: refreshing Fivetran does not remove it from November.
  const current=new Set(categories.flatMap(c=>c.components.map(p=>`${c.slug}/${p.slug}`)));
  const snapshot=new Set(review.projects.map(p=>p.projectId));
  assert.equal(snapshot.size,review.projects.length);
  for(const id of snapshot)assert(current.has(id),id);
  const records=getAllUpdateRecords();
  const novemberSlugs = new Set(migration.digests.map(digest => digest.slug));
  for(const record of records.filter(r=>novemberSlugs.has(r.digestSlug)))
    for(const id of record.projectIds)assert(snapshot.has(id),'November target missing from historical review: '+id);
  for(const project of review.projects){
    const matches=records.filter(r=>novemberSlugs.has(r.digestSlug)&&r.projectIds.includes(project.projectId));
    if(project.status==='included')assert.deepEqual(project.updateIds.slice().sort(),matches.map(r=>r.id).sort());
    else {assert.equal(project.status,'no-qualifying-item-confirmed');assert.equal(matches.length,0);assert(project.note&&project.sources.length);}
  }
  for(const item of review.newRecordEvidence){
    const record=getUpdateRecord(item.id),post=getBlogPostBySlug(record.digestSlug);
    assert.equal(record.sourceUrl,item.sourceUrl);
    assert.deepEqual(record.projectIds,[item.projectId]);
    assert.equal(record.categorySlug,item.categorySlug);
    if(record.date)assert(record.date>=post.frontmatter.coverageStart&&record.date<=post.frontmatter.coverageEnd);
    else {assert(item.sourcePeriod);assert(item.sourcePeriod.start>=post.frontmatter.coverageStart&&item.sourcePeriod.end<=post.frontmatter.coverageEnd);}
  }
});

const decodeHtml = value => value.replace(/&#(?:x([0-9a-f]+)|(\d+));/gi,
  (_, hex, decimal) => String.fromCodePoint(parseInt(hex || decimal, hex ? 16 : 10)))
  .replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>')
  .replace(/&nbsp;/g,' ').replace(/&amp;/g,'&');
const plainHtml = value => decodeHtml(value.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
  .replace(/<\/(?:p|h[1-6]|li|figcaption|section|div|ol|ul|figure)>/g,' ')
  .replace(/<[^>]+>/g,'')).replace(/\s+/g,' ').trim();
const plainMarkdown = value => plainHtml(value.replace(/\[([^\]]+)\]\(([^()]|\([^()]*\))*\)/g,'$1')
  .replace(/\*\*([^*]+)\*\*/g,'$1').replace(/\*([^*]+)\*/g,'$1').replace(/`([^`]+)`/g,'$1'));
const readDigest = (slug, locale) => fs.readFileSync(`out/${locale === 'zh' ? 'zh/' : ''}blog/${slug}.html`,'utf8');
const sections = html => html.match(/<section class="digest-update"[\s\S]*?<\/section>/g) || [];

test('all twenty rendered update sections retain full prose, original anchors, official sources and exact related tools', () => {
  let count = 0, figures = {en:0,zh:0};
  for (const digest of migration.digests) {
    const html = readDigest(digest.slug, digest.locale);
    if (digest.locale === 'en') assert.match(html, new RegExp(`<span>${getBlogPostBySlug(digest.slug).readingTime} min read</span>`),
      digest.slug+' final exported reading time matches the original complete article');
    const renderedSections = sections(html);
    assert.equal(renderedSections.length,extractUpdateReferences(matter(fs.readFileSync(digest.path,'utf8')).content).length,digest.path+' complete expanded sections');
    for (const id of digest.updateIds) {
      const record = getUpdateRecord(id), copy = record.locales[digest.locale];
      const section = renderedSections.find(section=>section.includes(`id="${updateAnchor(id)}"`)), rendered = plainHtml(section);
      assert(section.includes(`id="${updateAnchor(id)}"`), id+' stable shared anchor in original order');
      assert.equal((html.match(new RegExp('id="'+updateAnchor(id)+'"','g')) || []).length, 1,
        id+' one shared anchor');
      assert(section.includes(`id="${copy.legacyAnchor}"`), id+' '+digest.locale+' retained legacy heading ID');
      assert(rendered.includes(copy.title), id+' '+digest.locale+' full localized heading');
      assert(section.includes(`datetime="${record.date}"`), id+' announcement time separate from digest date');
      assert(rendered.includes(updateKinds[record.kind][digest.locale]), id+' correct localized announcement type');
      for (const paragraph of copy.body.replace(/<figure>[\s\S]*?<\/figure>/g,'').split(/\n\s*\n/).filter(Boolean)) {
        const text = plainMarkdown(paragraph);
        assert(rendered.includes(text), id+' '+digest.locale+' complete original paragraph: '+text.slice(0,80));
      }
      for (const figure of copy.body.match(/<figure>[\s\S]*?<\/figure>/g) || []) {
        const caption = figure.match(/<figcaption>([\s\S]*?)<\/figcaption>/)[1];
        assert(rendered.includes(plainHtml(caption)), id+' '+digest.locale+' complete original figure caption');
        figures[digest.locale]++;
      }
      assert(section.includes(`href="${record.sourceUrl}"`), id+' official source remains in full body');
      for (const project of record.projectIds) {
        const href = `${digest.locale === 'zh' ? '/zh' : ''}/resources/${project}`;
        assert(section.includes(`href="${href}"`), id+' explicit localized related project');
        assert(fs.existsSync('out'+href+'.html'), id+' exported related project destination');
      }
      if (!record.projectIds.length) assert(!section.includes('class="digest-update-projects"'), id+' no manufactured tool association');
      count++;
    }
  }
  assert.equal(count, 20);
  assert.deepEqual(figures, {en:7,zh:7});
});

test('only explicitly associated tool exports show updates after technical features and references and preserve their information and learning paths', () => {
  let panels = 0, expectedPanels = 0;
  const renderedAt = Date.now();
  for (const category of categories) for (const project of category.components) for (const locale of ['en','zh']) {
    const id = `${category.slug}/${project.slug}`, prefix = locale === 'zh' ? '/zh' : '';
    const html = fs.readFileSync(`out${prefix}/resources/${id}.html`,'utf8');
    const panel = html.match(/<section class="project-updates"[\s\S]*?<\/section>/)?.[0];
    const updates = getProjectUpdates(id,locale,renderedAt);
    if (updates.length) expectedPanels++;
    assert.equal(Boolean(panel), updates.length > 0, locale+' '+id+' published explicit update scope');
    assert(html.includes('project-detail-hero'), locale+' '+id+' overview merged into hero');
    assert(!html.includes('class="project-about"'), locale+' '+id+' no duplicate overview section');
    assert(html.includes('class="tool-aside"'), locale+' '+id+' product information retained');
    assert(html.includes('class="aside-card tool-learning"'), locale+' '+id+' Continue learning retained');
    if (!panel) continue;
    for (const section of ['project-features','project-references']) {
      const index=html.indexOf('class="'+section+'"');
      if (index!==-1) assert(index<html.indexOf('class="project-updates"'), locale+' '+id+' updates follow '+section);
    }
    assert(panel.includes('id="tool-updates"'), locale+' '+id+' latest updates expose a page-navigation target');
    assert(plainHtml(panel).includes(locale === 'zh' ? '最新动态' : 'Latest updates'));
    assert.equal((panel.match(/<li>/g) || []).length, updates.length);
    assert(updates.length <= 3, locale+' '+id+' bounded latest list');
    for (const update of updates) {
      assert(plainHtml(panel).includes(update.title), locale+' '+id+' localized shared title');
      assert(plainHtml(panel).includes(update.summary), locale+' '+id+' localized shared summary');
      assert(panel.includes(`href="${update.href}"`), locale+' '+id+' stable localized digest destination');
      const item=(panel.match(/<li>[\s\S]*?<\/li>/g)||[]).find(item=>item.includes(`href="${update.href}"`));
      const topics=item?.match(/<div class="project-update-topics"[^>]*>[\s\S]*?<\/div>/)?.[0];
      assert(topics,locale+' '+id+' development-specific capability labels');
      for(const block of update.record.stackBlocks)
        assert(topics.includes(`href="${prefix}/insights?tag=${block}"`),locale+' '+id+' precise '+block+' insight topic');
      const sourceUrl = update.record.sourceUrl.replaceAll('&','&amp;').replaceAll('"','&quot;');
      assert(panel.includes(`href="${sourceUrl}"`), locale+' '+id+' original official source');
      const displayedDate = update.record.date || update.digest.date;
      assert(panel.includes(`datetime="${displayedDate}"`), locale+' '+id+' known announcement or labeled inclusion date');
      const [route,anchor] = update.href.split('#');
      const target = fs.readFileSync('out'+route+'.html','utf8');
      assert(target.includes(`id="${anchor}"`), locale+' '+id+' resolves to rendered full digest section');
    }
    panels++;
  }
  assert.equal(panels, expectedPanels, 'all currently eligible tools show their localized updates');
});
