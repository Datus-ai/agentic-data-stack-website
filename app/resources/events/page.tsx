import EventResourcesIndex from '@/components/community/EventResourcesIndex';
import {pageMetadata} from '@/lib/community';
export const metadata=pageMetadata({zh:'活动资料',en:'Event resources'},{zh:'社区活动演讲课件与资料合集。',en:'Slide collections and materials from Agentic Data Stack community events.'},'/resources/events','en');
export default function Page(){return <EventResourcesIndex locale="en"/>}
