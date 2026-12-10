import SubscribeForm from '@/components/newsletter/SubscribeForm';
import type {Locale} from '@/lib/community';

export default function ToolSubscribeBox({locale}:{locale:Locale}) {
 const zh=locale==='zh';
 return <section className="tool-subscribe-box" aria-label={zh?'订阅双周简报':'Subscribe to the biweekly digest'}>
  <h3>{zh?'订阅双周简报':'Get the biweekly digest'}</h3>
  <p>{zh?'每两周，精选 Data Agent、业务上下文与数据基础设施的进展。':'Selected developments in data agents, business context and data infrastructure, every two weeks.'}</p>
  <SubscribeForm locale={locale} compact/>
 </section>;
}
