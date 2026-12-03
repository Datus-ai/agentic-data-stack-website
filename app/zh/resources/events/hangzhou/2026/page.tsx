import EventResourcePage from '@/components/community/EventResourcePage';
import { pageMetadata } from '@/lib/community';
export const metadata = pageMetadata(
  { en: 'Hangzhou Meetup Slides', zh: '杭州 Meetup 演讲资料' },
  {
    en: 'Get the Chinese-language slides from the Hangzhou Agentic Data Stack meetup, covering data agents, business context, ontology and agent memory.',
    zh: '领取 Agentic Data Stack 杭州 Meetup 中文演讲资料，了解 Data Agent、业务上下文、本体与 Agent Memory 的技术实践。',
  },
  '/resources/events/hangzhou/2026',
  'zh',
);
export default function Page(){return <EventResourcePage locale="zh"/>}
