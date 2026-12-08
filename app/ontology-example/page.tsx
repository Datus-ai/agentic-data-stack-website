import OntologyExample, {ontologyExampleMetadata} from '@/components/resources/OntologyExample';
export const metadata = ontologyExampleMetadata('en');
export default function Page(){ return <OntologyExample locale="en"/>; }
