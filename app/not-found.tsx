import Link from 'next/link';
import { ArrowRight, Calendar, Home, Phone } from '@/components/ui/app-icons';
import { buttonClass } from '@/lib/button-styles';
import { services, servicePath } from '@/lib/services';
import { siteConfig } from '@/lib/siteConfig';
import { CallLink } from '@/components/analytics/call-link';

/**
 * 404: never a dead end. Points to the services, the booking form and the
 * phone. Next.js serves it with a 404 status and a noindex robots tag.
 */
export default function NotFound() {
  return (
    <section className="section-y">
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-display text-7xl font-extrabold leading-none text-primary md:text-8xl">
            404
          </p>
          <h1 className="page-title mt-6">Cette page est introuvable</h1>
          <p className="lead mt-4">
            Le lien est peut-être ancien ou la page a été déplacée. Votre pare-brise, lui, nous
            pouvons le retrouver : choisissez un service ou appelez-nous au{' '}
            <CallLink className="font-semibold text-primary">{siteConfig.phone}</CallLink>.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className={buttonClass()}>
              <Home className="h-4 w-4" aria-hidden="true" />
              Retour à l&apos;accueil
            </Link>
            <Link href="/rendez-vous" className={buttonClass({ variant: 'outline' })}>
              <Calendar className="h-4 w-4" aria-hidden="true" />
              Prendre rendez-vous
            </Link>
            <CallLink className={buttonClass({ variant: 'ghost' })}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              Appeler
            </CallLink>
          </div>
        </div>

        <ul className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                href={servicePath(service.slug)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-soft transition hover:border-primary/40 hover:shadow-card"
              >
                <span className="font-semibold text-neutral-900">{service.name}</span>
                <ArrowRight
                  className="h-4 w-4 text-neutral-400 transition group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
