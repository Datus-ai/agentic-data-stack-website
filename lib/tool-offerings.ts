import records from '../content/tool-offerings.json';
import type {ComponentInfo} from './categories';
import type {Locale} from './community';

export type OfferingKind = 'open-source' | 'commercial' | 'source-available';
export type ToolOffering = {
  kind: OfferingKind;
  additionalKinds?: OfferingKind[];
  commercialEdition?: {name: string; sourceUrl: string};
  license: string;
  sourceUrl: string;
  reviewedAt?: string;
  note: Record<Locale, string>;
};

export const offeringLabels: Record<OfferingKind, Record<Locale, string>> = {
  'open-source': {en: 'Open-source project', zh: '开源项目'},
  commercial: {en: 'Commercial product', zh: '商业产品'},
  'source-available': {en: 'Source-available', zh: '源码可见'},
};

const knownOpenLicenses = new Set(['Apache-2.0', 'MIT', 'BSD-2-Clause', 'BSD-3-Clause', 'GPL-3.0', 'AGPL-3.0', 'PostgreSQL']);

export function toolOffering(component: Pick<ComponentInfo, 'slug' | 'license' | 'github'>): ToolOffering {
  const curated = (records as Record<string, ToolOffering>)[component.slug];
  if (curated) return curated;
  // New entries with a specific open license and a project repository are safe
  // to label. Missing licenses and arbitrary GitHub URLs never imply open source.
  if (component.license && knownOpenLicenses.has(component.license) && /^https:\/\/github\.com\/[^/]+\/[^/?#]+\/?$/.test(component.github || '')) {
    return {kind: 'open-source', license: component.license, sourceUrl: component.github!, note: {
      en: 'The label describes the licensed project. External services and model endpoints have their own terms.',
      zh: '标签对应采用所列许可的项目；外部服务与模型端点另有条款。',
    }};
  }
  throw new Error(`Review the product/project offering before listing ${component.slug}`);
}

export function offeringKinds(offering: ToolOffering): OfferingKind[] {
  return Array.from(new Set([offering.kind, ...(offering.additionalKinds || [])]));
}
