import { faqItems } from '@/lib/faq';
import { insurers } from '@/lib/insurers';
import { absoluteUrl } from '@/lib/seo';
import { services, servicePath } from '@/lib/services';
import { formatOpening, siteConfig } from '@/lib/siteConfig';

/**
 * /llms.txt — a plain-Markdown summary of the business for LLM crawlers and
 * AI assistants (llmstxt.org convention). Generated from the same data as the
 * pages so it can never drift from the site. Prerendered at build time.
 */
export const dynamic = 'force-static';

const line = (label: string, value: string) => `- ${label} : ${value}`;

function build(): string {
  const areas = siteConfig.serviceAreas
    .map((area) => `${area.city} (${area.postalCode})`)
    .join(', ');
  const departments = siteConfig.serviceDepartments
    .map((department) => `${department.name} (${department.code})`)
    .join(', ');

  const serviceBlocks = services.map((service) => {
    const facts = service.facts.map((fact) => line(fact.label, fact.value)).join('\n');
    const faq = service.faq.map((item) => `- **${item.question}** ${item.answer}`).join('\n');
    return [
      `### ${service.name}`,
      '',
      `URL : ${absoluteUrl(servicePath(service.slug))}`,
      '',
      service.summary,
      '',
      facts,
      '',
      faq,
    ].join('\n');
  });

  const hours = siteConfig.openingHours
    .map((entry) => line(entry.day, formatOpening(entry)))
    .join('\n');

  const faq = faqItems.map((item) => `- **${item.question}** ${item.answer}`).join('\n');

  const links = [
    ['Accueil', '/'],
    ['Services', '/services'],
    ...services.map((service) => [service.name, servicePath(service.slug)]),
    ['Prendre rendez-vous', '/rendez-vous'],
    ['FAQ', '/faq'],
    ['À propos', '/a-propos'],
    ['Contact & accès', '/contact'],
    ["Zones d'intervention (toutes les villes desservies)", '/zones-intervention'],
  ]
    .map(([label, path]) => line(label, absoluteUrl(path)))
    .join('\n');

  return `# ${siteConfig.name}

> ${siteConfig.description} Spécialiste du vitrage automobile à ${siteConfig.city} (${siteConfig.department}) : remplacement et réparation de pare-brise, vitres latérales et lunette arrière, vitres teintées homologuées et rénovation de phares. Intervention à l'atelier ou à domicile en ${siteConfig.region}, prise en charge directe par les assurances (garantie bris de glace), franchise offerte, calibrage ADAS inclus, garantie 2 ans.

## Informations entreprise

${line('Nom', siteConfig.name)}
${line('Autres orthographes', siteConfig.alternateNames.join(', '))}
${line('Activité', 'Réparation et remplacement de pare-brise et vitrages automobiles (schema.org : AutoRepair)')}
${line('Adresse', `${siteConfig.addressLine1}, ${siteConfig.addressLine2}`)}
${line('Coordonnées GPS', `${siteConfig.geo.latitude}, ${siteConfig.geo.longitude}`)}
${line('Téléphone', siteConfig.phone)}
${line('WhatsApp', siteConfig.whatsapp)}
${line('Email', siteConfig.email)}
${line('SIREN', siteConfig.siren)}
${line('SIRET (siège)', siteConfig.siret)}
${line('Note Google', `${siteConfig.rating.value}/5 sur plus de ${siteConfig.rating.count} avis`)}
${line('Fiche Google Maps', siteConfig.mapsUrl)}
${line('Moyens de paiement', siteConfig.paymentMethods.join(', '))}
${line('Langue', 'Français')}

## Horaires d'ouverture

${hours}

## Zone d'intervention

Atelier à ${siteConfig.city}. Service mobile (à domicile ou sur le lieu de travail, sans supplément) dans un rayon d'environ ${Math.round(siteConfig.serviceRadiusMeters / 1000)} km : ${departments}.

Villes desservies notamment : ${areas}.

## Services

${serviceBlocks.join('\n\n')}

### Reproduction de clés

URL : ${absoluteUrl('/services')}#cles

Reproduction de clés et de télécommandes de véhicule : clés simples et télécommandes électroniques, synchronisation et programmation. Sur rendez-vous (formulaire en ligne) ou par téléphone au ${siteConfig.phone}.

## Avantages

- Prise en charge directe par l'assurance (garantie bris de glace) : aucun frais à avancer.
- Franchise offerte sur le remplacement de pare-brise ; jusqu'à 200 € remboursés selon le contrat.
- Libre choix du réparateur garanti par l'article L211-5-1 du Code des assurances : nous travaillons avec toutes les compagnies, notamment ${insurers.map((insurer) => insurer.name).join(', ')}.
- Garantie 2 ans pièces et main-d'œuvre, en atelier comme à domicile.
- Vitrages homologués 43R, calibrage des caméras ADAS inclus.
- Stock permanent : intervention souvent le jour même, sous 24 à 48 h au plus.
- Parrainage : 50 € offerts pour chaque client parrainé.

## Questions fréquentes

${faq}

## Pages

${links}
`;
}

export function GET() {
  return new Response(build(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
