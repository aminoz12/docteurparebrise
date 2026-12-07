import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';
import { PageHeader } from '@/components/ui/page-header';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Mentions légales',
  description: 'Informations légales sur l’éditeur et l’hébergeur du site Docteur Pare-Brise.',
  path: '/mentions-legales',
});

const LAST_UPDATE = '10 septembre 2026';

export default function MentionsLegalesPage() {
  return (
    <section className="section-y">
      <div className="container-page">
        <PageHeader eyebrow="Légal" title="Mentions légales">
          <p className="mt-3 text-sm text-neutral-500">Dernière mise à jour : {LAST_UPDATE}</p>
        </PageHeader>

        <div className="max-w-3xl space-y-10 leading-relaxed text-neutral-700">
          <section aria-labelledby="editeur">
            <h2 id="editeur" className="card-title">
              1. Éditeur du site
            </h2>
            <p className="mt-3">
              {siteConfig.name}
              <br />
              {siteConfig.addressLine1}
              <br />
              {siteConfig.addressLine2}
              <br />
              SIREN : {siteConfig.siren}
              <br />
              SIRET (siège) : {siteConfig.siret}
              <br />
              Tél : {siteConfig.phone}
              <br />
              Email : {siteConfig.email}
            </p>
          </section>

          <section aria-labelledby="hebergeur">
            <h2 id="hebergeur" className="card-title">
              2. Hébergeur
            </h2>
            <p className="mt-3">
              Le site est hébergé par Netlify, Inc.
              <br />
              512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis
              <br />
              Site web :{' '}
              <a
                href="https://www.netlify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary"
              >
                www.netlify.com
              </a>
            </p>
          </section>

          <section aria-labelledby="donnees">
            <h2 id="donnees" className="card-title">
              3. Données personnelles
            </h2>
            <p className="mt-3">
              Les formulaires présents sur ce site (prise de rendez-vous, contact) recueillent
              uniquement les informations nécessaires au traitement de votre demande : identité,
              coordonnées, informations relatives à votre véhicule et à votre disponibilité.
            </p>
            <p className="mt-3">
              Ces informations ne sont pas revendues et sont utilisées exclusivement pour :
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>répondre à vos demandes de devis ou de rendez-vous ;</li>
              <li>vous recontacter en cas de besoin lié à une intervention ;</li>
              <li>respecter nos obligations légales (facturation, garantie).</li>
            </ul>
            <p className="mt-3">
              Le détail de nos traitements figure dans notre{' '}
              <Link href="/politique-confidentialite" className="font-semibold text-primary">
                politique de confidentialité
              </Link>
              .
            </p>
          </section>

          <section aria-labelledby="droits">
            <h2 id="droits" className="card-title">
              4. Droits des personnes
            </h2>
            <p className="mt-3">
              Conformément au Règlement général sur la protection des données (RGPD), vous
              disposez d&apos;un droit d&apos;accès, de rectification, de limitation et de
              suppression des données vous concernant.
            </p>
            <p className="mt-3">
              Pour exercer ces droits, contactez-nous à l&apos;adresse suivante :{' '}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="cookies">
            <h2 id="cookies" className="card-title">
              5. Cookies & mesure d&apos;audience
            </h2>
            <p className="mt-3">
              Ce site utilise des cookies techniques nécessaires à son fonctionnement, ainsi que
              des cookies de mesure d&apos;audience et de suivi publicitaire (Google Analytics,
              Google Tag Manager, Google Ads) déposés uniquement après votre accord via le
              bandeau de consentement. Consultez notre{' '}
              <Link href="/politique-confidentialite" className="font-semibold text-primary">
                politique de confidentialité
              </Link>{' '}
              pour en savoir plus ou modifier votre choix.
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
