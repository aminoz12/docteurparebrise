import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  CheckCircle2,
  ShieldCheck,
  Award,
  Users,
  Calendar,
  Phone,
} from '@/components/ui/app-icons';
import { buttonClass } from '@/lib/button-styles';
import { pageMetadata } from '@/lib/seo';
import { siteConfig } from '@/lib/siteConfig';
import { services, servicePath } from '@/lib/services';
import { CallLink } from '@/components/analytics/call-link';
import { PageHeader } from '@/components/ui/page-header';
import { Breadcrumbs } from '@/components/ui/breadcrumbs';
import { WebPageJsonLd } from '@/components/seo/json-ld';

const title = 'À propos : votre spécialiste pare-brise à Argenteuil';
const description =
  'Docteur Pare-Brise, atelier de vitrage automobile à Argenteuil (95) : équipe à taille humaine, techniciens formés au calibrage ADAS, partenaire de tous les assureurs, garantie 2 ans.';

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path: '/a-propos',
});

const values = [
  {
    icon: ShieldCheck,
    title: 'Sécurité',
    description:
      'Procédures strictes, contrôles visuels systématiques et respect des recommandations constructeurs.',
  },
  {
    icon: Award,
    title: 'Qualité',
    description:
      'Vitrages homologués, films teintés premium et produits de rénovation de phares longue durée.',
  },
  {
    icon: Users,
    title: 'Service client',
    description:
      "Démarches d'assurance simplifiées, créneaux adaptés et suivi personnalisé de votre dossier.",
  },
];

const commitments = [
  'Explication claire des travaux réalisés sur votre véhicule.',
  'Transparence sur les délais, tarifs et garanties.',
  "Respect de la propreté de l'habitacle et du véhicule.",
  'Contrôle qualité systématique avant restitution.',
];

const team = [
  { name: 'Julien', role: 'Spécialiste vitrage et calibrage ADAS' },
  { name: 'Sarah', role: 'Accompagnement assurance & relation client' },
  { name: 'Paul', role: 'Intervention à domicile et sur site' },
];

const keyFacts = [
  { label: 'Atelier', value: `${siteConfig.addressLine1}, ${siteConfig.addressLine2}` },
  { label: 'Zone mobile', value: `Île-de-France, environ ${Math.round(siteConfig.serviceRadiusMeters / 1000)} km autour d'Argenteuil` },
  { label: 'Garantie', value: '2 ans pièces et main-d’œuvre' },
  { label: 'Avis Google', value: `${siteConfig.rating.value}/5 sur plus de ${siteConfig.rating.count} avis` },
  { label: 'SIREN', value: siteConfig.siren },
];

export default function AProposPage() {
  return (
    <section className="section-y">
      <WebPageJsonLd
        path="/a-propos"
        title={title}
        description={description}
        type="AboutPage"
        image="/team.png"
        crumbs={[{ name: 'À propos', path: '/a-propos' }]}
      />
      <div className="container-page">
        <Breadcrumbs items={[{ name: 'À propos', path: '/a-propos' }]} />
        <PageHeader
          eyebrow="À propos"
          title={
            <>
              Votre vitrage, <span className="text-primary">notre métier</span>
            </>
          }
          lead="Docteur Pare-Brise est un atelier indépendant de vitrage automobile installé à Argenteuil, dans le Val-d'Oise. Nous avons construit notre activité autour d'une idée simple : offrir un service exigeant, transparent et axé sur la sécurité de chaque conducteur."
        />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="space-y-10">
            <div className="space-y-4 leading-relaxed text-neutral-700">
              <p>
                Chaque pare-brise, chaque impact et chaque phare raconte une histoire. Derrière
                ces interventions, il y a toujours des trajets quotidiens, des déplacements
                familiaux ou professionnels, et surtout votre sécurité et celle de vos passagers.
              </p>
              <p>
                Notre équipe cumule plusieurs années d&apos;expérience en vitrage automobile, en
                relation avec les principaux assureurs du marché. Nous suivons régulièrement des
                formations pour maîtriser les dernières technologies de capteurs, caméras et
                systèmes ADAS, et nous ne posons que des vitrages homologués 43R.
              </p>
              <p>
                Nos prestations :{' '}
                {services.map((service, index) => (
                  <span key={service.slug}>
                    <Link
                      href={servicePath(service.slug)}
                      className="font-semibold text-primary hover:underline"
                    >
                      {service.name.toLowerCase()}
                    </Link>
                    {index < services.length - 1 ? ', ' : '.'}
                  </span>
                ))}
              </p>
            </div>

            <dl className="grid gap-4 sm:grid-cols-3">
              {values.map(({ icon: Icon, title: valueTitle, description: valueDescription }) => (
                <div
                  key={valueTitle}
                  className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-soft"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-neutral-900">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <dt className="card-title mt-4 text-base">{valueTitle}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {valueDescription}
                  </dd>
                </div>
              ))}
            </dl>

            <div>
              <h2 className="card-title">Engagements au quotidien</h2>
              <ul className="mt-4 space-y-2">
                {commitments.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-neutral-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/rendez-vous" className={buttonClass()}>
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Prendre rendez-vous
              </Link>
              <CallLink className={buttonClass({ variant: 'outline' })}>
                <Phone className="h-4 w-4" aria-hidden="true" />
                Nous appeler
              </CallLink>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-neutral-200 shadow-card">
              <Image
                src="/team.png"
                alt="L'équipe Docteur Pare-Brise dans l'atelier d'Argenteuil"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-6">
              <h2 className="card-title">Une équipe à taille humaine</h2>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                Nous avons volontairement conservé une structure à taille humaine pour
                privilégier l&apos;écoute et la proximité. Vous savez à qui vous confiez votre
                véhicule.
              </p>
              <ul className="mt-4 space-y-2">
                {team.map((member) => (
                  <li
                    key={member.name}
                    className="rounded-xl border border-neutral-200 bg-white px-4 py-3"
                  >
                    <p className="font-bold text-neutral-900">{member.name}</p>
                    <p className="text-sm text-neutral-600">{member.role}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-soft">
              <h2 className="card-title">En bref</h2>
              <dl className="mt-4 space-y-3 text-sm">
                {keyFacts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="text-xs font-bold uppercase tracking-wide text-neutral-500">
                      {fact.label}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-neutral-900">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
