import {ontologyStatusLabel, type OntologyMaturity} from '@/lib/ontology-status';
import type {Locale} from '@/lib/community';

export default function OntologyStatus({status, locale}: {status: OntologyMaturity; locale: Locale}) {
  return <span className={`ontology-status status-${status}`}>{ontologyStatusLabel(status, locale)}</span>;
}
