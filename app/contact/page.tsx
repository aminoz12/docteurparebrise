import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Navigation } from '@/components/ui/app-icons';
import { siteConfig, formatOpening, whatsappUrl } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { pageMetadata } from '@/lib/seo';
import { CallLink } from '@/components/analytics/call-link';
import { PageHeader } from '@/components/ui/page-header';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { WhatsAppIcon } from '@/components/ui/icons';
import { WebPageJsonLd } from '@/components/seo/json-ld';
import { ServiceAreas } from '@/components/sections/service-areas';

const title = 'Contact & atelier pare-brise à Argenteuil (95)';
const description = `Atelier Docteur Pare-Brise : ${siteConfig.addressLine1}, ${siteConfig.addressLine2}. Téléphone ${siteConfig.phone}, WhatsApp, email, horaires d'ouverture et itinéraires GPS. Intervention à domicile en Île-de-France.`;

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: '/contact',
  keywords: ['pare-brise Argenteuil adresse', 'atelier pare-brise 95100', 'contact Docteur Pare-Brise'],
});

const { latitude, longitude } = siteConfig.geo;
const mapEmbedUrl = `https://www.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;
const appleMapsUrl = `https://maps.apple.com/?daddr=${latitude},${longitude}`;
const wazeUrl = `https://waze.com/ul?ll=${latitude},${longitude}&navigate=yes`;

const contactRows = [
  {
    icon: MapPin,
    label: 'Adresse',
    content: (
      <a
        href={siteConfig.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-neutral-900 hover:text-primary"
      >
        {siteConfig.addressLine1}
        <br />
        {siteConfig.addressLine2}
      </a>
    ),
  },
  {
    icon: Phone,
    label: 'Téléphone',
    content: (
      <CallLink className="font-semibold text-neutral-900 hover:text-primary">
        {siteConfig.phone}
      </CallLink>
    ),
  },
  {
    icon: WhatsAppIcon,
    label: 'WhatsApp',
    content: (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-neutral-900 hover:text-primary"
      >
        {siteConfig.whatsapp}
      </a>
    ),
  },
  {
    icon: Mail,
    label: 'Email',
    content: (
      <a
        href={`mailto:${siteConfig.email}`}
        className="break-all font-semibold text-neutral-900 hover:text-primary"
      >
        {siteConfig.email}
      </a>
    ),
  },
];

export default function ContactPage() {
  return (
    <section className="section-y section-muted">
      <WebPageJsonLd
        path="/contact"
        title={title}
        description={description}
        type="ContactPage"
        crumbs={[{ name: 'Contact', path: '/contact' }]}
      />
      <div className="container-page">
        <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} />
        <PageHeader
          eyebrow="Contact & accès"
          title={
            <>
              Localisation & <span className="text-primary">contact</span>
            </>
          }
          lead={`Atelier facilement accessible à Argenteuil (${siteConfig.postalCode}), ligne téléphonique directe et messagerie instantanée pour vos urgences vitrage. Intervention à domicile possible dans toute l'Île-de-France.`}
        />

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch">
          <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-soft">
            <iframe
              title="Localisation de l'atelier Docteur Pare-Brise à Argenteuil"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>

          <aside className="space-y-8 rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft md:p-8">
            <address className="not-italic">
              <h2 className="card-title">Nos coordonnées</h2>
              <ul className="mt-5 space-y-4">
                {contactRows.map(({ icon: Icon, label, content }) => (
                  <li key={label} className="flex items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-neutral-900">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="text-sm">
                      <p className="text-neutral-500">{label}</p>
                      <div className="mt-0.5">{content}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </address>

            <div>
              <h3 className="text-sm font-bold text-neutral-900">Horaires d&apos;ouverture</h3>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
                {siteConfig.openingHours.map((entry) => (
                  <div key={entry.day} className="contents">
                    <dt className="text-neutral-600">{entry.day}</dt>
                    <dd
                      className={
                        entry.open
                          ? 'text-right font-semibold text-neutral-900'
                          : 'text-right text-neutral-400'
                      }
                    >
                      {formatOpening(entry)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="text-sm font-bold text-neutral-900">Itinéraires GPS</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass({ size: 'sm' })}
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Google Maps
                </a>
                <a
                  href={appleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass({ variant: 'outline', size: 'sm' })}
                >
                  Apple Plans
                </a>
                <a
                  href={wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass({ variant: 'outline', size: 'sm' })}
                >
                  Waze
                </a>
              </div>
            </div>
          </aside>
        </div>

        <ServiceAreas className="mt-8" />
      </div>
    </section>
  );
}
