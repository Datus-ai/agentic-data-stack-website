import selection from '@/content/comparison-pages.json';
import {categories} from './categories';

const tools = new Map(categories.flatMap(category => category.components).map(tool => [tool.slug, tool]));

// Use the same reviewed allowlist as the static comparison exporter. Adding a
// tool or a capability membership must never create a new comparison URL.
export function getToolComparisons(slug: string) {
  if (!tools.has(slug)) return [];
  return selection.pairs.filter(pair => pair.tools.includes(slug)).map(pair => {
    const ids = [...pair.tools].sort();
    if (ids.length !== 2 || new Set(ids).size !== 2 || ids.some(id => !tools.has(id))) {
      throw new Error('Invalid curated comparison pair');
    }
    return {
      href: '/compare-tools/' + ids.join('-vs-'),
      title: ids.map(id => tools.get(id)!.name).join(' vs '),
    };
  });
}
