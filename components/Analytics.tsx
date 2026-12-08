import Script from 'next/script';
import settings from '@/content/analytics-settings.json';
import newsletter from '@/content/newsletter-settings.json';

export default function Analytics() {
  if (process.env.NODE_ENV !== 'production') {
    return null;
  }

  return <Script src="/analytics.js" data-measurement-id={settings.measurementId} data-newsletter={newsletter.buttondownUsername} strategy="afterInteractive" />;
}
