import SubscribeForm from '@/components/newsletter/SubscribeForm';
import type {Locale} from '@/lib/community';

export default function BlogSubscribeBox({locale}:{locale:Locale}) {
 const zh=locale==='zh';
 return <section className="blog-subscribe-box" aria-label={zh?'订阅双周简报':'Subscribe to the biweekly digest'}>
  <h2>{zh?'订阅双周简报':'Get the biweekly digest'}</h2>
  <p>{zh?'每两周，通过邮件了解 Data Agent、业务上下文与数据基础设施的进展。':'Data agents, business context and data infrastructure—every two weeks by email.'}</p>
  <SubscribeForm locale={locale} compact/>
 </section>;
}
