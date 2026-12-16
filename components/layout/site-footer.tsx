import Link from 'next/link';
import Image from 'next/image';
import {
  Phone,
  Mail,
  MapPin,
  Calendar,
  Instagram,
  Facebook,
  Linkedin,
  Music2,
  type AppIcon,
} from '@/components/ui/app-icons';
import { siteConfig, formatOpening, type SocialLink } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { services, servicePath } from '@/lib/services';
import { CallLink } from '@/components/analytics/call-link';
import { WhatsAppLink } from '@/components/analytics/whatsapp-link';
import { WhatsAppIcon } from '@/components/ui/icons';

const socialIcons: Record<SocialLink['name'], AppIcon> = {
  Instagram,
  Facebook,
  TikTok: Music2,
  LinkedIn: Linkedin,
};

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-neutral-950 text-neutral-300">
      {/* CTA band */}
      <div className="border-b border-white/10">
        <div className="container-page py-14 text-center md:py-16">
          <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-white md:text-3xl">
            Besoin d&apos;un <span className="text-accent">pare-brise</span> rapidement ?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-neutral-300">
            Intervention rapide en atelier ou à domicile, prise en charge assurance et
            garantie 2 ans.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/rendez-vous" className={buttonClass({ size: 'lg' })}>
              <Calendar className="h-5 w-5" />
              Prendre rendez-vous
            </Link>
            <CallLink className={buttonClass({ variant: 'onDark', size: 'lg' })}>
              <Phone className="h-5 w-5" />
              Appeler maintenant
            </CallLink>
          </div>
        </div>
      </div>

      {/* Columns */}
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={581}
            height={190}
            className="h-14 w-auto"
          />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-300">
            Spécialiste pare-brise, vitrages, vitres teintées et rénovation de phares à
            Argenteuil (95). Intervention en atelier ou à domicile dans le Val-d&apos;Oise, les
            Hauts-de-Seine, les Yvelines, la Seine-Saint-Denis et Paris.
          </p>
          {siteConfig.social.length > 0 && (
            <ul className="mt-5 flex gap-2" aria-label="Réseaux sociaux">
              {siteConfig.social.map((social) => {
                const Icon = socialIcons[social.name];
                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-accent hover:text-accent"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-white">Services</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={servicePath(service.slug)}
                  className="text-neutral-300 transition hover:text-accent"
                >
                  {service.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="text-neutral-300 transition hover:text-accent">
                Tous nos services
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-white">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <CallLink className="flex items-start gap-3 text-neutral-300 transition hover:text-accent">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{siteConfig.phone}</span>
              </CallLink>
            </li>
            <li>
              <WhatsAppLink
                placement="footer"
                className="flex items-start gap-3 text-neutral-300 transition hover:text-accent"
              >
                <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>WhatsApp : {siteConfig.whatsapp}</span>
              </WhatsAppLink>
            </li>
            <li>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-3 break-all text-neutral-300 transition hover:text-accent"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{siteConfig.email}</span>
              </a>
            </li>
            <li>
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-neutral-300 transition hover:text-accent"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {siteConfig.addressLine1}
                  <br />
                  {siteConfig.addressLine2}
                </span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-bold text-white">Horaires</h3>
          <dl className="mt-4 space-y-1.5 text-sm">
            {siteConfig.openingHours.map((entry) => {
              const closed = !entry.open;
              return (
                <div key={entry.day} className="flex justify-between gap-4">
                  <dt className="text-neutral-300">{entry.day}</dt>
                  <dd className={closed ? 'text-neutral-500' : 'font-semibold text-white'}>
                    {formatOpening(entry)}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-center text-sm text-neutral-400 md:flex-row md:text-left">
          <p>
            © {year} {siteConfig.name}. Tous droits réservés.
          </p>
          <nav aria-label="Liens légaux" className="flex items-center gap-6">
            <Link href="/mentions-legales" className="transition hover:text-white">
              Mentions légales
            </Link>
            <Link href="/politique-confidentialite" className="transition hover:text-white">
              Confidentialité
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
