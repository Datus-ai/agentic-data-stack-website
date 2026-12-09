import {offeringLabels, toolOffering} from '@/lib/tool-offerings';
import type {ComponentInfo} from '@/lib/categories';
import type {Locale} from '@/lib/community';

export default function ToolOffering({component, locale, details = false}: {component: Pick<ComponentInfo, 'slug' | 'license' | 'github'>; locale: Locale; details?: boolean}) {
  const offering = toolOffering(component);
  const label = offeringLabels[offering.kind][locale];
  return details ? <div className="tool-offering-details">
    <p><span className={`tool-offering offering-${offering.kind}`}>{label}</span></p>
    <p className="aside-meta">{offering.license}</p>
    <p className="aside-meta">{offering.note[locale]}</p>
    <a className="aside-link" href={offering.sourceUrl} target="_blank" rel="noopener noreferrer">{locale === 'zh' ? '产品与许可来源' : 'Product & license source'}<span className="arr" aria-hidden="true">↗</span></a>
  </div> : <span className={`tool-offering offering-${offering.kind}`} title={offering.note[locale]}>{label}</span>;
}
