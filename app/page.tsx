import type { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { pageMetadata } from '@/lib/seo';
import { WebPageJsonLd } from '@/components/seo/json-ld';
import { VideoHero } from '@/components/sections/video-hero';
import { AssuranceBanner } from '@/components/sections/assurance-banner';
import { Promotions } from '@/components/sections/promotions';
import { HomeServicesPreview } from '@/components/sections/home-services-preview';
import { StockDisponible } from '@/components/sections/stock-disponible';
import { Process } from '@/components/sections/process';
import { WhyChooseUs } from '@/components/sections/why-choose-us';
import { HomeTestimonials } from '@/components/sections/home-testimonials';
import { FaqSection } from '@/components/sections/faq-section';
import { Location } from '@/components/sections/location';

const title = `${siteConfig.name} – ${siteConfig.tagline}`;

export const metadata: Metadata = {
  ...pageMetadata({ title: siteConfig.tagline, description: siteConfig.description, path: '/' }),
  // The home page keeps the full brand title, without the "– Brand" template.
  title: { absolute: title },
};

export default function HomePage() {
  return (
    <>
      <WebPageJsonLd
        path="/"
        title={title}
        description={siteConfig.description}
        image="/opengraph-image.png"
        speakable={['#hero-lead', '.faq-answer']}
      />
      <VideoHero />
      <AssuranceBanner />
      <Promotions />
      <HomeServicesPreview />
      <StockDisponible />
      <Process />
      <WhyChooseUs />
      <HomeTestimonials />
      <FaqSection />
      <Location />
    </>
  );
}
