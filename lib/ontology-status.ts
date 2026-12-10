import type {Locale} from './community';

export type OntologyMaturity =
  | 'ga' | 'released' | 'beta' | 'public-preview' | 'private-preview' | 'early-access'
  | 'experimental' | 'development' | 'unconfirmed' | 'archived';

const labels: Record<OntologyMaturity, Record<Locale, string>> = {
  ga: {en: 'Ontology · GA', zh: '本体能力 · GA'},
  released: {en: 'Ontology · Released', zh: '本体能力 · 已发布'},
  beta: {en: 'Ontology · Beta (not GA)', zh: '本体能力 · Beta（非 GA）'},
  'public-preview': {en: 'Ontology · Public preview (not GA)', zh: '本体能力 · 公开预览（非 GA）'},
  'private-preview': {en: 'Ontology · Private preview (not GA)', zh: '本体能力 · 私有预览（非 GA）'},
  'early-access': {en: 'Ontology · Early access (not GA)', zh: '本体能力 · 早期试用（非 GA）'},
  experimental: {en: 'Ontology · Released experimental (not GA)', zh: '本体能力 · 已发布实验性（非 GA）'},
  development: {en: 'Ontology · In development (not GA)', zh: '本体能力 · 开发中（非 GA）'},
  unconfirmed: {en: 'Ontology · GA status unconfirmed', zh: '本体能力 · GA 状态待核实'},
  archived: {en: 'Ontology · Released integration; package archived', zh: '本体能力 · 已发布集成，组件包已归档'},
};

export function isOntologyMaturity(value: unknown): value is OntologyMaturity {
  return typeof value === 'string' && Object.hasOwn(labels, value);
}

export function ontologyStatusLabel(status: OntologyMaturity, locale: Locale): string {
  if (!isOntologyMaturity(status)) throw new Error(`Unknown ontology maturity: ${status}`);
  return labels[status][locale];
}
