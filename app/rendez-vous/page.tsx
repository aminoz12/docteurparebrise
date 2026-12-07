import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';
import { RendezvousForm } from '@/components/sections/rendezvous-form';
import { PageHeader } from '@/components/ui/page-header';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { WebPageJsonLd } from '@/components/seo/json-ld';

const title = 'Prendre rendez-vous : pare-brise, vitres teintées, phares';
const description = `Réservez en ligne votre remplacement ou réparation de pare-brise, pose de vitres teintées ou rénovation de phares à Argenteuil ou à domicile. Créneaux souvent le jour même, confirmation par téléphone au ${siteConfig.phone}.`;

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: '/rendez-vous',
  keywords: ['rendez-vous pare-brise Argenteuil', 'réserver remplacement pare-brise'],
});

export default function RendezVousPage() {
  return (
    <section className="section-y bg-neutral-50">
      <WebPageJsonLd
        path="/rendez-vous"
        title={title}
        description={description}
        crumbs={[{ name: 'Rendez-vous', path: '/rendez-vous' }]}
      />
      <div className="container-page">
        <Breadcrumbs items={[{ name: 'Rendez-vous', path: '/rendez-vous' }]} />
        <PageHeader
          eyebrow="Rendez-vous"
          align="center"
          title="Prise de rendez-vous en ligne"
          lead="Choisissez votre service, une date et un créneau horaire, à l'atelier d'Argenteuil ou à votre domicile. Un conseiller vous rappelle pour confirmer et lance les démarches avec votre assurance."
        />
        <RendezvousForm />
      </div>
    </section>
  );
}
