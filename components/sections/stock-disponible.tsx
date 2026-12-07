import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Phone } from '@/components/ui/app-icons';
import { buttonClass } from '@/lib/button-styles';
import { CallLink } from '@/components/analytics/call-link';
import { siteConfig } from '@/lib/siteConfig';

const features = [
  {
    title: 'Stock toujours disponible',
    description:
      'Une large gamme de pare-brise et vitrages en stock permanent pour tous types de véhicules.',
  },
  {
    title: 'Réparation instantanée',
    description: "Intervention immédiate, sans commande ni délai d'attente.",
  },
  {
    title: 'Gain de temps garanti',
    description: 'Votre véhicule réparé le jour même : vous repartez sans perdre une minute.',
  },
];

/**
 * Stock section: photo with a black "Jour même" badge (like the footer), and
 * the three promises numbered 01 / 02 / 03 like the "Comment ça marche" cards.
 */
export function StockDisponible() {
  return (
    <section className="section-y bg-neutral-50">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-neutral-200">
            <Image
              src="/stock.png"
              alt="Technicien présentant un pare-brise neuf en stock"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-5 left-5 rounded-2xl bg-neutral-950 px-5 py-4 text-white shadow-large sm:left-8">
            <p className="font-display text-3xl font-extrabold uppercase leading-none text-accent">
              Jour même
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-white/70">
              Pare-brise en stock
            </p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Stock permanent
          </p>
          <h2 className="section-title">
            Stock toujours dispo, <span className="text-primary">réparation instantanée</span>
          </h2>
          <span aria-hidden="true" className="mt-4 block h-1 w-12 rounded-full bg-accent" />

          <ol className="mt-8 divide-y divide-neutral-200 border-y border-neutral-200">
            {features.map((feature, index) => (
              <li key={feature.title} className="flex items-start gap-5 py-5">
                <span className="w-10 shrink-0 font-display text-4xl font-extrabold leading-none text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="card-title text-lg md:text-xl">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/rendez-vous" className={buttonClass()}>
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Prendre rendez-vous
            </Link>
            <CallLink className={buttonClass({ variant: 'outline' })}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {siteConfig.phone}
            </CallLink>
          </div>
        </div>
      </div>
    </section>
  );
}
