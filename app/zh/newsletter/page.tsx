import NewsletterLanding, { newsletterMetadata } from '@/components/newsletter/NewsletterLanding';
export const metadata = newsletterMetadata('zh');
export default function Page() {
  return <NewsletterLanding locale="zh" />;
}
