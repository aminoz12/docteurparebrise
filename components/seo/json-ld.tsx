import type { FaqItem } from '@/lib/faq';
import type { ServiceDef } from '@/lib/services';
import {
  faqMainEntity,
  pageGraph,
  serviceGraph,
  siteGraph,
  type Thing,
  type WebPageInput,
} from '@/lib/schema';

/**
 * Structured data (Schema.org JSON-LD) for SEO / GEO / AEO. The graphs are
 * built in `lib/schema.ts`; these components only serialise them.
 */
export function JsonLd({ data }: { data: Thing }) {
  return (
    <script
      type="application/ld+json"
      // Schema is static and trusted. "<" is escaped so a stray "</script>" in
      // copy can never break out of the tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  );
}

/** Business + website entities. Rendered once, in the root layout. */
export function SiteJsonLd() {
  return <JsonLd data={siteGraph()} />;
}

/** WebPage (+ BreadcrumbList) for an ordinary page. */
export function WebPageJsonLd(props: WebPageInput) {
  return <JsonLd data={pageGraph(props)} />;
}

/** FAQ page: WebPage/FAQPage with its questions, plus breadcrumb. */
export function FaqJsonLd({
  items,
  path,
  title,
  description,
}: {
  items: FaqItem[];
  path: string;
  title: string;
  description: string;
}) {
  return (
    <JsonLd
      data={pageGraph({
        path,
        title,
        description,
        type: 'FAQPage',
        crumbs: [{ name: title, path }],
        speakable: ['.faq-answer'],
        extra: { mainEntity: faqMainEntity(items) },
      })}
    />
  );
}

/** Service landing page: Service + WebPage + breadcrumb + page-specific FAQ. */
export function ServiceJsonLd({ service }: { service: ServiceDef }) {
  return <JsonLd data={serviceGraph(service)} />;
}
