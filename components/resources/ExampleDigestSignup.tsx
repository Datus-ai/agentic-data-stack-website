import SubscribeForm from '@/components/newsletter/SubscribeForm';
import type {Locale} from '@/lib/community';

export default function ExampleDigestSignup({locale,topic}:{locale:Locale;topic:'semantic'|'ontology'}) {
  const zh=locale==='zh';
  const title=topic==='semantic'
    ? (zh?'关注语义层与 Data Agent 的进展':'Follow semantic layers and Data Agents')
    : (zh?'关注本体与 Data Agent 的进展':'Follow ontology and Data Agents');
  return <aside className="example-subscribe-box" aria-label={zh?'订阅双周简报':'Subscribe to the biweekly digest'}>
    <div><h3>{title}</h3><p>{zh?'每两周，通过邮件接收 Agentic Data Stack 的精选产品更新、开源进展与实践洞察。':'Every two weeks, get selected product updates, open-source developments and practical insights across the Agentic Data Stack by email.'}</p></div>
    <SubscribeForm compact locale={locale}/>
  </aside>;
}
