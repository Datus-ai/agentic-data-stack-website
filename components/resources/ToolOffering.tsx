import {offeringLabels, offeringKinds, toolOffering} from '@/lib/tool-offerings';
import type {ComponentInfo} from '@/lib/categories';
import type {Locale} from '@/lib/community';

export default function ToolOffering({component, locale, details = false}: {component: Pick<ComponentInfo, 'slug' | 'license' | 'github'>; locale: Locale; details?: boolean}) {
  const offering = toolOffering(component);
  const badges = offeringKinds(offering).map(kind => <span key={kind} className={`tool-offering offering-${kind}`} title={offering.note[locale]}>{offeringLabels[kind][locale]}</span>);
  return details ? <div className="tool-offering-details">
    <p className="tool-offering-badges">{badges}</p>
    <p className="aside-meta">{offering.license}</p>
    <p className="aside-meta">{offering.note[locale]}</p>
    <a className="aside-link" href={offering.sourceUrl} target="_blank" rel="noopener noreferrer">{locale === 'zh' ? '产品与许可来源' : 'Product & license source'}<span className="arr" aria-hidden="true">↗</span></a>
    {offering.commercialEdition&&<a className="aside-link" href={offering.commercialEdition.sourceUrl} target="_blank" rel="noopener noreferrer">{offering.commercialEdition.name}<span className="arr" aria-hidden="true">↗</span></a>}
  </div> : <span className="tool-offering-badges">{badges}</span>;
}
