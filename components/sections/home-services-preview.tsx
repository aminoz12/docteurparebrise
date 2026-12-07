import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from '@/components/ui/app-icons';
import { buttonClass } from '@/lib/button-styles';
import { SectionHeader } from '@/components/ui/section-header';
import { SwipeRow } from '@/components/ui/swipe-row';
import { servicePath } from '@/lib/services';

const services = [
  {
    title: 'Pare-brise & tout vitrage',
    href: servicePath('remplacement-pare-brise'),
    image: '/parebrise.png',
    label: 'Pris en charge par l’assurance',
    text: 'Remplacement en 1h30 à 2h30, à domicile ou en atelier. Calibrage ADAS inclus.',
  },
  {
    title: 'Vitres teintées',
    href: servicePath('vitres-teintees'),
    image: '/vitrage.png',
    label: 'Films homologués',
    text: 'Plusieurs niveaux de teinte, conformes à la législation. Certificat fourni.',
  },
  {
    title: 'Rénovation de phares',
    href: servicePath('renovation-phares'),
    image: '/phares.png',
    label: 'Avant / après',
    text: 'Optiques jaunies retrouvées en 1 heure. Meilleure visibilité de nuit.',
  },
  {
    title: 'Reproduction de clés',
    href: '/services#cles',
    image: '/cle.png',
    label: 'Nouveau',
    text: 'Clés simples et télécommandes électroniques : reproduction et programmation.',
  },
];

/**
 * Services as one joined grid (same construction as the yellow
 * "Comment ça marche" cards): photo on top, a short red label, title, one
 * line of facts. The whole cell is the link.
 */
export function HomeServicesPreview() {
  return (
    <section className="section-y bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Nos services"
          title={
            <>
              Des <span className="mark-accent">solutions</span> professionnelles pour votre{' '}
              <span className="text-primary">véhicule</span>
            </>
          }
          lead="Expertise, qualité et rapidité pour tous vos besoins en vitrage automobile."
        />

        <SwipeRow
          label="Nos services"
          className="md:grid md:grid-cols-2 md:gap-px md:overflow-hidden md:rounded-3xl md:border md:border-neutral-200 md:bg-neutral-200 lg:grid-cols-4"
        >
          {services.map((service) => {
            const body = (
              <>
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 86vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    {service.label}
                  </p>
                  <h3 className="card-title mt-2">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{service.text}</p>
                  {service.href && (
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-neutral-900 group-hover:text-primary">
                      En savoir plus
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  )}
                </div>
              </>
            );
            return (
              <li
                key={service.title}
                className="flex bg-white max-md:overflow-hidden max-md:rounded-3xl max-md:border max-md:border-neutral-200"
              >
                {service.href ? (
                  <Link href={service.href} className="group flex w-full flex-col">
                    {body}
                  </Link>
                ) : (
                  <div className="flex w-full flex-col opacity-70">{body}</div>
                )}
              </li>
            );
          })}
        </SwipeRow>

        <div className="mt-8 md:mt-10">
          <Link href="/rendez-vous" className={buttonClass({ size: 'lg' })}>
            Prendre rendez-vous
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
