import settings from "@/content/newsletter-settings.json";

export default function SubscribeForm({ compact, locale = "en" }: { compact?: boolean; locale?: "en" | "zh" }) {
  const zh = locale === "zh";
  const username = settings.buttondownUsername;
  const form = <form action={`https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(username)}`} method="post" className="compact-subscribe">
    <label className="subscribe-email-label">
      <span className="sr-only">{zh ? "邮箱地址" : "Email address"}</span>
      <input type="email" name="email" aria-label={zh ? "邮箱地址" : "Email address"} autoComplete="email" placeholder="your@email.com" required className="subscribe-input"/>
    </label>
    <input type="hidden" name="metadata__newsletter_consent" value="agreed"/>
    <input type="hidden" name="metadata__lang" value={zh ? "chinese" : "english"}/>
    <button type="submit" className="button">{zh ? "订阅" : "Subscribe"}</button>
    <p className="subscribe-credit"><a href={`https://buttondown.com/refer/${encodeURIComponent(username)}`} target="_blank" rel="noopener noreferrer">Powered by Buttondown.</a></p>
  </form>;
  if (compact) return form;
  return <div className="subscribe-card rounded-2xl">
    <div className="subscribe-card-head"><div>
      <h3>{zh ? "Agentic Data Stack 双周简报" : "Agentic Data Stack Biweekly Digest"}</h3>
      <p>{zh ? "每两周精选 Data Agent、业务上下文、数据基础设施的行业趋势与实践洞察，订阅后通过邮件接收。" : "Get our biweekly digest of market trends, product releases, open-source developments, and practical insights across the Agentic Data Stack."}</p>
    </div></div>
    {form}
  </div>;
}
