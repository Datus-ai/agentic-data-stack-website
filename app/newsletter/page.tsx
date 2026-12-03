import NewsletterLanding, { newsletterMetadata } from '@/components/newsletter/NewsletterLanding';
export const metadata = newsletterMetadata('en');
export default function Page() {
  return <NewsletterLanding locale="en" />;
}
