import type { Metadata } from 'next';
import { siteConfig } from '@/lib/siteConfig';
import { PageHeader } from '@/components/ui/page-header';
import { ConsentResetButton } from '@/components/analytics/consent-reset-button';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'Politique de confidentialité',
  description:
    'Politique de confidentialité et traitement des données personnelles conformément au RGPD.',
  path: '/politique-confidentialite',
});

const LAST_UPDATE = '10 septembre 2026';

export default function PolitiqueConfidentialitePage() {
  return (
    <section className="section-y">
      <div className="container-page">
        <PageHeader
          eyebrow="Confidentialité"
          title="Politique de confidentialité"
          lead={`${siteConfig.name} s'engage à protéger vos données personnelles et à respecter votre vie privée. Cette politique explique comment nous collectons, utilisons et protégeons vos informations.`}
        >
          <p className="mt-3 text-sm text-neutral-500">Dernière mise à jour : {LAST_UPDATE}</p>
        </PageHeader>

        <div className="max-w-3xl space-y-10 leading-relaxed text-neutral-700">
          <section aria-labelledby="collecte">
            <h2 id="collecte" className="card-title">
              1. Collecte des données
            </h2>
            <p className="mt-3">
              Nous collectons les données personnelles que vous nous fournissez volontairement
              lorsque vous :
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>remplissez le formulaire de prise de rendez-vous ;</li>
              <li>nous contactez par téléphone, email ou WhatsApp ;</li>
              <li>visitez notre site web (données de navigation, avec votre accord).</li>
            </ul>
            <p className="mt-3">
              Les données collectées peuvent inclure : nom, prénom, numéro de téléphone, adresse
              email, informations sur votre véhicule et toute autre information que vous
              choisissez de nous communiquer.
            </p>
          </section>

          <section aria-labelledby="utilisation">
            <h2 id="utilisation" className="card-title">
              2. Utilisation des données
            </h2>
            <p className="mt-3">Vos données personnelles sont utilisées exclusivement pour :</p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>répondre à vos demandes de devis, rendez-vous ou informations ;</li>
              <li>traiter et gérer vos interventions ;</li>
              <li>vous contacter concernant vos demandes ou interventions ;</li>
              <li>respecter nos obligations légales et réglementaires ;</li>
              <li>mesurer l&apos;audience du site et l&apos;efficacité de nos annonces (avec votre accord).</li>
            </ul>
            <p className="mt-3">
              Nous ne vendons, ne louons ni ne partageons vos données personnelles avec des tiers
              à des fins commerciales.
            </p>
          </section>

          <section aria-labelledby="conservation">
            <h2 id="conservation" className="card-title">
              3. Conservation des données
            </h2>
            <p className="mt-3">
              Vos données personnelles sont conservées uniquement pendant la durée nécessaire
              aux finalités pour lesquelles elles ont été collectées :
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>données de contact : 3 ans à compter du dernier contact ;</li>
              <li>données de facturation : durée légale de conservation (10 ans) ;</li>
              <li>données de navigation : 13 mois maximum.</li>
            </ul>
          </section>

          <section aria-labelledby="securite">
            <h2 id="securite" className="card-title">
              4. Sécurité des données
            </h2>
            <p className="mt-3">
              Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour
              protéger vos données personnelles contre tout accès non autorisé, perte,
              destruction ou altération. Cependant, aucune méthode de transmission sur Internet
              n&apos;est totalement sécurisée.
            </p>
          </section>

          <section aria-labelledby="droits">
            <h2 id="droits" className="card-title">
              5. Vos droits
            </h2>
            <p className="mt-3">
              Conformément au Règlement général sur la protection des données (RGPD), vous
              disposez des droits suivants :
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              <li>
                <strong>Droit d&apos;accès</strong> : demander une copie de vos données personnelles ;
              </li>
              <li>
                <strong>Droit de rectification</strong> : demander la correction de données inexactes ;
              </li>
              <li>
                <strong>Droit à l&apos;effacement</strong> : demander la suppression de vos données ;
              </li>
              <li>
                <strong>Droit à la limitation</strong> : demander la limitation du traitement ;
              </li>
              <li>
                <strong>Droit d&apos;opposition</strong> : vous opposer au traitement de vos données ;
              </li>
              <li>
                <strong>Droit à la portabilité</strong> : demander le transfert de vos données.
              </li>
            </ul>
            <p className="mt-3">
              Pour exercer ces droits, contactez-nous à :{' '}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary">
                {siteConfig.email}
              </a>
              .
            </p>
          </section>

          <section aria-labelledby="cookies">
            <h2 id="cookies" className="card-title">
              6. Cookies et mesure d&apos;audience
            </h2>
            <p className="mt-3">
              Notre site utilise des cookies techniques nécessaires à son fonctionnement, qui ne
              requièrent pas votre consentement.
            </p>
            <p className="mt-3">
              Avec votre accord, nous utilisons également Google Analytics, Google Tag Manager et
              Google Ads pour mesurer l&apos;audience du site et l&apos;efficacité de nos
              campagnes publicitaires. Ces services ne déposent de cookies qu&apos;après votre
              acceptation via le bandeau de consentement ; sans accord, ils fonctionnent sans
              cookie ni identifiant personnel.
            </p>
            <p className="mt-3">Vous pouvez modifier votre choix à tout moment :</p>
            <div className="mt-3">
              <ConsentResetButton />
            </div>
          </section>

          <section aria-labelledby="modifications">
            <h2 id="modifications" className="card-title">
              7. Modifications de la politique
            </h2>
            <p className="mt-3">
              Nous nous réservons le droit de modifier cette politique de confidentialité à tout
              moment. Toute modification sera publiée sur cette page avec une mise à jour de la
              date de dernière modification.
            </p>
          </section>

          <section aria-labelledby="contact">
            <h2 id="contact" className="card-title">
              8. Contact
            </h2>
            <p className="mt-3">
              Pour toute question concernant cette politique ou le traitement de vos données
              personnelles :
            </p>
            <p className="mt-3">
              {siteConfig.name}
              <br />
              {siteConfig.addressLine1}
              <br />
              {siteConfig.addressLine2}
              <br />
              Tél : {siteConfig.phone}
              <br />
              Email : {siteConfig.email}
            </p>
          </section>
        </div>
      </div>
    </section>
  );
}
