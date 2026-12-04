const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');

const page = prefix => readFileSync(`out/${prefix}resources/catalog-service.html`, 'utf8');

test('both catalog exports preserve tool destinations and add one localized guide', () => {
  for (const prefix of ['', 'zh/']) {
    const html = page(prefix);
    assert.equal((html.match(/class="catalog-agent-guide site-section"/g) || []).length, 1);
    assert.match(html, prefix ? /<h1[^>]*>面向 AI Agent 的数据目录服务<\/h1>/ : /<h1[^>]*>Data Catalog Services for AI Agents<\/h1>/);
    assert(html.includes(`href="https://agenticdatastack.org/${prefix}resources/catalog-service"`));
    assert(html.includes(prefix ? '数据目录服务：元数据、权限与选型' : 'Data Catalog Services for AI Agents: Metadata &amp; Access'));
    assert(html.includes('tool-grid') || html.includes('topic-grid'));
    for (const slug of ['apache-polaris', 'unity-catalog', 'gravitino', 'hive-metastore', 'atlan', 'alation']) {
      assert(html.includes(`href="/${prefix}resources/catalog-service/${slug}"`));
      assert(readFileSync(`out/${prefix}resources/catalog-service/${slug}.html`, 'utf8').includes('<h1'));
    }
    assert(!html.includes('central nervous system'));
    assert(!html.includes('Articles and case studies for Catalog Service are coming soon.'));
    for (const id of ['catalog-guide-title', 'catalog-selection-paths']) {
      assert(html.includes(`href="#${id}"`));
      assert(html.includes(`id="${id}"`));
    }
  }
  assert(!readFileSync('out/resources/bi-tools.html', 'utf8').includes('class="catalog-agent-guide'));
});

test('catalog guide retains documented boundaries, semantic links and consent-aware localized signup', () => {
  for (const prefix of ['', 'zh/']) {
    const html = page(prefix);
    const guide = html.split('class="catalog-agent-guide site-section"')[1].split('</main>')[0];
    assert.equal((guide.match(/<details class="faq-item"/g) || []).length, 2);
    assert.equal((guide.match(/scope="row"/g) || []).length, 3);
    assert(guide.includes('bi-table-wrap') && guide.includes('scope="col"'));
    for (const source of [
      'https://docs.datahub.com/docs/features/feature-guides/mcp',
      'https://docs.open-metadata.org/v2.1.x/how-to-guides/mcp',
      'https://docs.open-metadata.org/v2.1.x/how-to-guides/guide-for-data-users/versions',
      'https://gravitino.apache.org/docs/1.3.1/security/credential-vending/',
      'https://gravitino.apache.org/docs/1.3.1/security/access-control/',
    ]) assert(guide.includes(`href="${source}"`));
    assert(guide.includes(prefix ? '凭据可能是临时或静态的' : 'Credentials may be temporary or static'));
    assert(guide.includes('Bot JWT'));
    assert(guide.includes(`href="/${prefix}resources/semantic-layer"`));
    assert(guide.includes(`href="/${prefix}blog/agentic-data-stack-evaluation-framework"`));
    assert(guide.includes('action="https://buttondown.com/api/emails/embed-subscribe/agentic-data-stack"'));
    assert(guide.includes('name="metadata__newsletter_consent" value="agreed"'));
    assert(guide.includes(`name="metadata__lang" value="${prefix ? 'chinese' : 'english'}"`));
  }
});
