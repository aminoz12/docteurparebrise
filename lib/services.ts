import type { FaqItem } from "./faq";
import type { bookingServices } from "./booking";

/**
 * Single source of truth for the four service landing pages
 * (/services/<slug>/), the services hub, the footer links, the JSON-LD offer
 * catalogue and llms.txt.
 *
 * Writing guidance (SEO / AEO / GEO): every page opens with a `summary` that
 * answers the search query in 2–3 plain sentences with concrete numbers, then
 * expands with H2 sections, a numbered process and a page-specific FAQ.
 */

export type ServiceFact = { label: string; value: string };
export type ServiceSection = { title: string; paragraphs: string[]; bullets?: string[] };
export type ServiceStep = { title: string; description: string };
export type ServiceIcon = "wrench" | "droplets" | "sun" | "sparkles";

export type ServiceDef = {
  slug: string;
  /** Short name used in navigation, lists and structured data. */
  name: string;
  /** Page H1. */
  title: string;
  /** <title> without the brand suffix (the layout template adds it). */
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  lead: string;
  /** Direct 2–3 sentence answer, shown first and reused by AI engines. */
  summary: string;
  facts: ServiceFact[];
  sections: ServiceSection[];
  steps: ServiceStep[];
  faq: FaqItem[];
  image: string;
  imageAlt: string;
  icon: ServiceIcon;
  badge: string;
  badgeStyle: "primary" | "accent";
  /** schema.org `serviceType` */
  serviceType: string;
  keywords: string[];
  /** Pre-selects the right option on the booking form. */
  bookingService: (typeof bookingServices)[number];
  /** Show the "réparation vs remplacement" comparison table. */
  showComparison?: boolean;
  related: string[];
};

export const servicePath = (slug: string) => `/services/${slug}`;

export const services: ServiceDef[] = [
  {
    slug: "remplacement-pare-brise",
    name: "Remplacement de pare-brise",
    title: "Remplacement de pare-brise à Argenteuil",
    metaTitle: "Remplacement de pare-brise à Argenteuil",
    metaDescription:
      "Remplacement de pare-brise à Argenteuil (95) en 1h30 à 2h30, en atelier ou à domicile. Vitrage homologué, calibrage ADAS inclus, franchise offerte, garantie 2 ans.",
    eyebrow: "Pare-brise & vitrages",
    lead:
      "Pare-brise fissuré ou impact trop important pour être réparé ? Nous remplaçons votre vitrage avec une pièce homologuée, recalibrons vos caméras ADAS et gérons votre dossier d'assurance de A à Z.",
    summary:
      "Docteur Pare-Brise remplace votre pare-brise à Argenteuil ou à votre domicile en Île-de-France, en 1h30 à 2h30. Le vitrage est homologué (norme 43R), le calibrage des caméras ADAS est inclus et l'intervention est garantie 2 ans. Avec votre garantie bris de glace, vous n'avancez aucun frais : la franchise est offerte.",
    facts: [
      { label: "Durée", value: "1h30 à 2h30" },
      { label: "Prise en charge", value: "Assurance bris de glace, franchise offerte" },
      { label: "Garantie", value: "2 ans pièces et main-d'œuvre" },
      { label: "Lieu", value: "Atelier à Argenteuil ou à domicile" },
    ],
    sections: [
      {
        title: "Quand faut-il remplacer le pare-brise ?",
        paragraphs: [
          "Le remplacement s'impose dès que la réparation n'est plus possible ou plus sûre. Le pare-brise participe à la rigidité de l'habitacle et au bon déploiement des airbags : un vitrage affaibli est un risque réel en cas de choc.",
          "Depuis la réforme du contrôle technique de 2018, un impact ou une fissure situés dans le champ de vision du conducteur constituent une défaillance majeure et entraînent une contre-visite.",
        ],
        bullets: [
          "Fissure de plus de quelques centimètres, ou qui progresse",
          "Impact dans le champ de vision direct du conducteur",
          "Impact au bord du pare-brise ou près des capteurs",
          "Plusieurs impacts ou impact déjà sale / ancien",
          "Pare-brise délaminé, piqué ou rayé en profondeur",
        ],
      },
      {
        title: "Vitrage homologué 43R : la même qualité que l'origine",
        paragraphs: [
          "Nous posons uniquement des pare-brise feuilletés homologués selon le règlement européen 43R, identiques en dimensions, teinte et épaisseur à la pièce d'origine. Les équipements intégrés sont respectés : capteur de pluie et de luminosité, pare-brise chauffant, vitrage acoustique, athermique, support de caméra ou affichage tête haute.",
          "Grâce à notre stock permanent, la plupart des références courantes sont disponibles immédiatement : votre véhicule peut souvent être pris en charge le jour même.",
        ],
      },
      {
        title: "Calibrage ADAS inclus",
        paragraphs: [
          "Sur les véhicules récents, la caméra des aides à la conduite (freinage d'urgence, maintien de voie, lecture des panneaux) est fixée derrière le pare-brise. Après un remplacement, elle doit être recalibrée pour viser exactement la route : quelques millimètres d'écart suffisent à fausser les détections.",
          "Nous réalisons le calibrage statique ou dynamique requis par le constructeur, directement après la pose, sans coût supplémentaire.",
        ],
      },
      {
        title: "Vitres latérales, lunette arrière, toit panoramique",
        paragraphs: [
          "Nous remplaçons tous les vitrages du véhicule : vitres de porte, custodes, déflecteurs, lunette arrière chauffante ou toit panoramique. Après un bris, nous nettoyons soigneusement l'habitacle des éclats de verre avant restitution.",
        ],
      },
      {
        title: "Combien coûte un remplacement de pare-brise ?",
        paragraphs: [
          "Avec une garantie bris de glace, vous ne payez rien : nous sommes réglés directement par votre assureur et nous prenons votre franchise en charge. Selon votre contrat, vous pouvez même recevoir jusqu'à 200 € après l'intervention.",
          "Sans assurance bris de glace, le prix dépend du modèle et de ses équipements (capteurs, caméra ADAS, pare-brise chauffant ou acoustique). Nous établissons un devis gratuit et détaillé avant toute intervention.",
        ],
      },
    ],
    steps: [
      {
        title: "Diagnostic et devis",
        description:
          "Par téléphone, WhatsApp (une photo suffit) ou à l'atelier, nous confirmons si le pare-brise doit être remplacé et identifions la référence exacte.",
      },
      {
        title: "Démarches avec votre assureur",
        description:
          "Nous ouvrons le dossier bris de glace avec vous et traitons directement avec votre compagnie : aucun frais à avancer.",
      },
      {
        title: "Dépose et pose du vitrage",
        description:
          "Retrait de l'ancien pare-brise, préparation de la carrosserie, collage du vitrage neuf avec une colle à prise rapide, remontage des joints et accessoires.",
      },
      {
        title: "Calibrage ADAS et contrôle qualité",
        description:
          "Recalibrage des caméras et capteurs si le véhicule en est équipé, test d'étanchéité et vérification complète avant restitution.",
      },
      {
        title: "Restitution et garantie",
        description:
          "Nous vous expliquons l'intervention et vous remettons votre facture et votre garantie 2 ans.",
      },
    ],
    faq: [
      {
        id: "rpb-duree",
        question: "Combien de temps dure un remplacement de pare-brise ?",
        answer:
          "Entre 1h30 et 2h30 selon le véhicule, temps de séchage de la colle et calibrage ADAS compris. Vous repartez avec votre véhicule à la fin de l'intervention.",
      },
      {
        id: "rpb-rouler",
        question: "Puis-je rouler immédiatement après le remplacement ?",
        answer:
          "Oui : le temps de prise de la colle est inclus dans la durée annoncée. Pendant les 24 premières heures, évitez simplement le lavage haute pression et ne claquez pas les portes afin de ne pas mettre le joint sous pression.",
      },
      {
        id: "rpb-choix",
        question: "Mon assureur peut-il m'imposer un réparateur ?",
        answer:
          "Non. L'article L211-5-1 du Code des assurances vous garantit le libre choix du réparateur. Vous pouvez confier votre véhicule à Docteur Pare-Brise quelle que soit votre compagnie : nous gérons le dossier avec elle.",
      },
      {
        id: "rpb-adas",
        question: "Le calibrage des caméras ADAS est-il inclus ?",
        answer:
          "Oui. Si votre véhicule possède une caméra derrière le pare-brise, nous réalisons le calibrage statique ou dynamique prévu par le constructeur juste après la pose, sans supplément.",
      },
      {
        id: "rpb-documents",
        question: "Quels documents dois-je apporter ?",
        answer:
          "Votre carte grise (certificat d'immatriculation) et votre attestation d'assurance ou votre numéro de contrat. Nous nous occupons de la déclaration de bris de glace avec vous.",
      },
    ],
    image: "/parebrise.png",
    imageAlt: "Pare-brise, lunette arrière et vitre latérale neufs homologués",
    icon: "wrench",
    badge: "Garantie & assurance",
    badgeStyle: "primary",
    serviceType: "Remplacement de pare-brise",
    keywords: [
      "remplacement pare-brise Argenteuil",
      "changer pare-brise",
      "pare-brise fissuré",
      "calibrage ADAS",
      "bris de glace",
    ],
    bookingService: "Remplacement de pare-brise",
    showComparison: true,
    related: ["reparation-impact", "vitres-teintees"],
  },
  {
    slug: "reparation-impact",
    name: "Réparation d'impact",
    title: "Réparation d'impact de pare-brise à Argenteuil",
    metaTitle: "Réparation d'impact de pare-brise à Argenteuil",
    metaDescription:
      "Réparation d'impact (étoile, œil de bœuf) sur pare-brise en 30 à 45 minutes à Argenteuil ou à domicile. Prise en charge assurance, généralement sans franchise.",
    eyebrow: "Réparation",
    lead:
      "Un gravillon a laissé une étoile sur votre pare-brise ? Réparé rapidement, un impact évite la fissure et le remplacement complet. Intervention en 30 à 45 minutes, prise en charge par votre assurance.",
    summary:
      "Un impact de moins de 2,5 cm (la taille d'une pièce de 2 €), situé hors du champ de vision du conducteur et à plus de 5 cm des bords, se répare en 30 à 45 minutes par injection de résine. La réparation est prise en charge par la garantie bris de glace, le plus souvent sans franchise, et évite un remplacement complet du pare-brise.",
    facts: [
      { label: "Durée", value: "30 à 45 minutes" },
      { label: "Prise en charge", value: "Assurance bris de glace, généralement sans franchise" },
      { label: "Garantie", value: "2 ans" },
      { label: "Lieu", value: "Atelier à Argenteuil ou à domicile" },
    ],
    sections: [
      {
        title: "Impact réparable ou remplacement ?",
        paragraphs: [
          "Trois critères déterminent si un impact peut être réparé : sa taille, son emplacement et sa profondeur. Nous réalisons un diagnostic visuel gratuit et vous proposons systématiquement la solution la plus économique.",
        ],
        bullets: [
          "Taille : inférieure à 2,5 cm environ (une pièce de 2 €)",
          "Emplacement : hors du champ de vision direct du conducteur et à plus de 5 cm du bord",
          "Profondeur : seule la couche extérieure du verre est touchée, sans fissure partante",
          "Nombre : au-delà de 2 ou 3 impacts, le remplacement est recommandé",
        ],
      },
      {
        title: "Pourquoi réparer rapidement ?",
        paragraphs: [
          "Un impact fragilise le verre feuilleté. Les variations de température (dégivrage, climatisation, soleil), les vibrations et les nids-de-poule peuvent le transformer en fissure en quelques jours. Une fois fissuré, le pare-brise doit être remplacé.",
          "Réparer vite, c'est aussi garder le pare-brise d'origine, parfaitement ajusté à votre véhicule, et éviter toute immobilisation prolongée.",
        ],
      },
      {
        title: "La technique : injection de résine sous pression",
        paragraphs: [
          "Après nettoyage de l'impact, nous injectons une résine transparente sous pression qui remplit la cavité et les micro-fissures, puis nous la durcissons aux ultraviolets avant de polir la surface. La rigidité du vitrage est rétablie et l'impact devient très discret.",
        ],
      },
      {
        title: "Une réparation prise en charge par votre assurance",
        paragraphs: [
          "La réparation d'impact est couverte par la garantie bris de glace de la quasi-totalité des contrats, et la plupart des assureurs n'appliquent aucune franchise pour une réparation. Nous nous chargeons de la déclaration et sommes réglés directement par votre compagnie.",
        ],
      },
    ],
    steps: [
      {
        title: "Diagnostic gratuit",
        description:
          "Envoyez-nous une photo par WhatsApp ou passez à l'atelier : nous vous disons immédiatement si l'impact est réparable.",
      },
      {
        title: "Déclaration bris de glace",
        description:
          "Nous ouvrons le dossier avec votre assureur. Dans la grande majorité des cas, aucune franchise ne s'applique à une réparation.",
      },
      {
        title: "Injection de résine",
        description:
          "Nettoyage de l'impact, injection de la résine sous pression, durcissement aux UV et polissage : 30 à 45 minutes.",
      },
      {
        title: "Contrôle et garantie",
        description:
          "Vérification de la réparation et remise de votre garantie 2 ans. Vous repartez immédiatement.",
      },
    ],
    faq: [
      {
        id: "imp-visible",
        question: "Un impact réparé reste-t-il visible ?",
        answer:
          "Une légère trace peut subsister selon la forme de l'impact, mais la résine le rend très discret et, surtout, la résistance du pare-brise est rétablie : la fissure ne pourra plus progresser.",
      },
      {
        id: "imp-champ",
        question: "Peut-on réparer un impact dans le champ de vision du conducteur ?",
        answer:
          "Nous le déconseillons : une réparation laisse une légère déformation optique, gênante dans le champ de vision, et un défaut à cet endroit est relevé au contrôle technique. Dans ce cas, nous recommandons le remplacement.",
      },
      {
        id: "imp-franchise",
        question: "La réparation d'impact est-elle vraiment sans franchise ?",
        answer:
          "Dans la grande majorité des contrats, oui : les assureurs encouragent la réparation, moins coûteuse qu'un remplacement, et n'appliquent pas de franchise. Nous vérifions les conditions de votre contrat avec vous.",
      },
      {
        id: "imp-delai",
        question: "Combien de temps puis-je attendre avant de réparer ?",
        answer:
          "Le moins possible. Protégez l'impact avec un adhésif transparent pour éviter que la saleté ou l'humidité ne s'y infiltre, et prenez rendez-vous rapidement : nous intervenons souvent le jour même.",
      },
    ],
    image: "/impact.jpg",
    imageAlt: "Berline grise dans un atelier, pare-brise touché par un impact étoilé",
    icon: "droplets",
    badge: "Sans franchise",
    badgeStyle: "accent",
    serviceType: "Réparation d'impact sur pare-brise",
    keywords: [
      "réparation impact pare-brise",
      "impact pare-brise Argenteuil",
      "étoile pare-brise",
      "réparer pare-brise sans franchise",
    ],
    bookingService: "Réparation d'impact",
    showComparison: true,
    related: ["remplacement-pare-brise", "renovation-phares"],
  },
  {
    slug: "vitres-teintees",
    name: "Vitres teintées",
    title: "Pose de vitres teintées à Argenteuil",
    metaTitle: "Vitres teintées à Argenteuil : pose de films homologués",
    metaDescription:
      "Pose de vitres teintées à Argenteuil (95) : films homologués, conformes à la réglementation, certificat fourni. Protection UV, confort thermique, intimité. Pose en 2 à 4h.",
    eyebrow: "Confort & esthétique",
    lead:
      "Moins de chaleur, plus d'intimité et une protection contre les UV, avec des films homologués et une pose propre, sans bulles. Nous vous conseillons la teinte adaptée à votre véhicule et à la réglementation.",
    summary:
      "Nous posons des films teintés homologués sur les vitres latérales arrière et la lunette arrière, en 2 à 4 heures selon le véhicule. Les films filtrent la quasi-totalité des UV, réduisent la chaleur dans l'habitacle et protègent votre intimité. Un certificat de conformité vous est remis pour le contrôle technique. La pose est garantie 2 ans.",
    facts: [
      { label: "Durée", value: "2 à 4 heures" },
      { label: "Conformité", value: "Films homologués, certificat fourni" },
      { label: "Garantie", value: "2 ans sur la pose" },
      { label: "Lieu", value: "Atelier à Argenteuil" },
    ],
    sections: [
      {
        title: "Que dit la réglementation sur les vitres teintées ?",
        paragraphs: [
          "Depuis le 1er janvier 2017, le pare-brise et les vitres latérales avant doivent laisser passer au moins 70 % de la lumière (transmission lumineuse ou TLV). Rouler avec des vitres avant trop sombres expose à une amende de 135 € et à un retrait de 3 points sur le permis.",
          "Les vitres latérales arrière et la lunette arrière ne sont pas concernées par cette limite : vous pouvez choisir la teinte que vous souhaitez. Nous posons uniquement des films homologués et vous remettons un certificat de conformité.",
        ],
      },
      {
        title: "Les avantages des vitres teintées",
        paragraphs: [
          "Au-delà de l'esthétique, un film teinté de qualité améliore réellement le confort et la sécurité de vos passagers.",
        ],
        bullets: [
          "Moins de chaleur dans l'habitacle et climatisation moins sollicitée",
          "Filtration de la quasi-totalité des rayons UV : protection des passagers et des matériaux intérieurs",
          "Intimité et dissuasion : les objets laissés à bord sont moins visibles",
          "Réduction de l'éblouissement",
          "Maintien des éclats de verre en cas de bris",
        ],
      },
      {
        title: "Plusieurs niveaux de teinte",
        paragraphs: [
          "Du film clair au film très foncé, nous vous présentons les différents niveaux de teinte sur votre véhicule avant la pose, afin de choisir le rendu qui vous convient tout en restant conforme pour les vitres avant.",
        ],
      },
      {
        title: "Une pose propre et garantie",
        paragraphs: [
          "Les films sont découpés aux dimensions exactes de chaque vitre puis posés à l'atelier, à l'abri de la poussière, pour un résultat sans bulles ni plis. Ils sont démontables sans laisser de traces et la pose est garantie 2 ans.",
        ],
      },
    ],
    steps: [
      {
        title: "Conseil et choix de la teinte",
        description:
          "Nous vous présentons les niveaux de teinte disponibles et la réglementation applicable à chaque vitre.",
      },
      {
        title: "Préparation des vitres",
        description: "Nettoyage minutieux des vitres pour une adhérence parfaite du film.",
      },
      {
        title: "Découpe et pose du film",
        description: "Découpe sur mesure, pose sans bulles et finition des bords, à l'atelier.",
      },
      {
        title: "Remise du certificat",
        description:
          "Nous vous remettons le certificat de conformité des films et nos conseils d'entretien pour les premiers jours.",
      },
    ],
    faq: [
      {
        id: "vt-legal",
        question: "Les vitres teintées sont-elles légales en France ?",
        answer:
          "Oui, à condition de respecter la règle en vigueur depuis le 1er janvier 2017 : le pare-brise et les vitres latérales avant doivent laisser passer au moins 70 % de la lumière. Les vitres arrière et la lunette arrière peuvent être teintées librement.",
      },
      {
        id: "vt-avant",
        question: "Peut-on teinter les vitres avant ?",
        answer:
          "Uniquement avec un film très clair qui conserve une transmission lumineuse d'au moins 70 %. Nous vous indiquons les films compatibles avec cette obligation.",
      },
      {
        id: "vt-duree",
        question: "Combien de temps dure la pose ?",
        answer:
          "Entre 2 et 4 heures selon le nombre de vitres et la complexité des formes (lunette arrière très bombée, par exemple). Vous récupérez votre véhicule le jour même.",
      },
      {
        id: "vt-entretien",
        question: "Comment entretenir des vitres teintées ?",
        answer:
          "Attendez quelques jours avant de baisser les vitres, le temps que le film adhère complètement. Ensuite, nettoyez avec un chiffon doux et un produit sans ammoniaque ni abrasif.",
      },
      {
        id: "vt-retrait",
        question: "Le film peut-il être retiré ?",
        answer:
          "Oui, un film de qualité posé correctement se retire sans laisser de traces ni abîmer la vitre.",
      },
    ],
    image: "/vitrage.png",
    imageAlt: "Vitres latérales et lunette arrière teintées",
    icon: "sun",
    badge: "Conforme à la législation",
    badgeStyle: "accent",
    serviceType: "Pose de vitres teintées",
    keywords: [
      "vitres teintées Argenteuil",
      "film teinté voiture",
      "vitres teintées légales",
      "pose vitres teintées 95",
    ],
    bookingService: "Vitres teintées",
    related: ["renovation-phares", "remplacement-pare-brise"],
  },
  {
    slug: "renovation-phares",
    name: "Rénovation de phares",
    title: "Rénovation de phares à Argenteuil",
    metaTitle: "Rénovation de phares à Argenteuil : optiques comme neuves",
    metaDescription:
      "Rénovation de phares jaunis ou ternis à Argenteuil en 1 heure : ponçage, polissage et protection anti-UV. Meilleure visibilité de nuit, contrôle technique facilité.",
    eyebrow: "Visibilité & sécurité",
    lead:
      "Phares jaunis, ternis ou rayés ? En une heure, nous redonnons à vos optiques leur transparence d'origine et nous les protégeons durablement contre les UV.",
    summary:
      "La rénovation de phares redonne leur transparence à des optiques jaunies ou ternies en 1 heure environ : ponçage multi-grains, polissage puis application d'une protection anti-UV longue durée. Résultat : une visibilité de nuit retrouvée, un passage au contrôle technique facilité et un coût bien inférieur au remplacement des optiques. Devis gratuit.",
    facts: [
      { label: "Durée", value: "Environ 1 heure" },
      { label: "Tarif", value: "Devis gratuit, bien moins cher qu'un remplacement" },
      { label: "Garantie", value: "2 ans" },
      { label: "Lieu", value: "Atelier à Argenteuil ou à domicile" },
    ],
    sections: [
      {
        title: "Pourquoi les phares jaunissent-ils ?",
        paragraphs: [
          "Les optiques modernes sont en polycarbonate, protégé en usine par un vernis anti-UV. Avec les années, le soleil, les lavages et les projections de la route dégradent ce vernis : le plastique s'oxyde, jaunit et devient opaque. L'éclairage peut perdre une part importante de son efficacité, surtout de nuit et par temps de pluie.",
        ],
      },
      {
        title: "Notre méthode en trois étapes",
        paragraphs: [
          "Nous ne nous contentons pas d'un simple polissage de surface, qui ne tiendrait que quelques semaines.",
        ],
        bullets: [
          "Ponçage multi-grains pour retirer la couche oxydée",
          "Polissage et lustrage pour retrouver une transparence parfaite",
          "Application d'une nouvelle protection anti-UV longue durée",
        ],
      },
      {
        title: "Phares et contrôle technique",
        paragraphs: [
          "Des optiques ternies réduisent la portée et la qualité du faisceau. Elles peuvent être relevées lors du contrôle technique et sont, dans tous les cas, un facteur de risque de nuit. Une rénovation avant le contrôle évite une mauvaise surprise.",
        ],
      },
      {
        title: "Rénover ou remplacer ?",
        paragraphs: [
          "Le remplacement d'une optique coûte souvent plusieurs centaines d'euros par phare. Tant que le polycarbonate n'est ni fissuré ni embué de l'intérieur, la rénovation offre un résultat comparable au neuf pour une fraction du prix. À l'atelier, nous vous montrons systématiquement la comparaison avant / après.",
        ],
      },
    ],
    steps: [
      {
        title: "Diagnostic et devis gratuit",
        description:
          "Nous vérifions l'état des optiques (oxydation, rayures, fissures, humidité) et vous remettons un devis.",
      },
      {
        title: "Ponçage",
        description: "Retrait progressif de la couche oxydée avec plusieurs grains de ponçage.",
      },
      {
        title: "Polissage",
        description: "Polissage et lustrage jusqu'à retrouver une transparence parfaite.",
      },
      {
        title: "Protection anti-UV",
        description:
          "Application d'un traitement protecteur longue durée, puis comparaison avant / après avec vous.",
      },
    ],
    faq: [
      {
        id: "ph-duree",
        question: "Combien de temps dure une rénovation de phares ?",
        answer:
          "Environ 1 heure pour les deux optiques, protection anti-UV comprise. Vous repartez le jour même.",
      },
      {
        id: "ph-tenue",
        question: "Combien de temps tient le résultat ?",
        answer:
          "Grâce à la protection anti-UV appliquée après le polissage, le résultat se maintient plusieurs années dans des conditions normales d'utilisation, contrairement à un simple polissage qui jaunit à nouveau en quelques semaines.",
      },
      {
        id: "ph-assurance",
        question: "La rénovation de phares est-elle prise en charge par l'assurance ?",
        answer:
          "La rénovation est une prestation à la carte : nous vous remettons un devis gratuit. Si une optique est cassée ou fissurée, c'est votre garantie bris de glace qui peut intervenir : nous vérifions votre contrat avec vous.",
      },
      {
        id: "ph-tous",
        question: "Tous les phares peuvent-ils être rénovés ?",
        answer:
          "Toutes les optiques en polycarbonate jaunies, ternies ou légèrement rayées se rénovent. En revanche, une optique fissurée ou embuée de l'intérieur doit être remplacée : nous vous le dirons dès le diagnostic.",
      },
    ],
    image: "/phares.png",
    imageAlt: "Phare de voiture avant et après rénovation : optique jaunie puis transparente",
    icon: "sparkles",
    badge: "Effet avant / après",
    badgeStyle: "primary",
    serviceType: "Rénovation d'optiques de phares",
    keywords: [
      "rénovation phares Argenteuil",
      "phares jaunis",
      "polissage phares",
      "rénovation optiques",
    ],
    bookingService: "Rénovation de phares",
    related: ["vitres-teintees", "reparation-impact"],
  },
];

export function getService(slug: string): ServiceDef | undefined {
  return services.find((service) => service.slug === slug);
}

/** Row data for the "réparation vs remplacement" comparison table. */
export const repairVsReplace = {
  columns: ["Critère", "Réparation d'impact", "Remplacement de pare-brise"],
  rows: [
    [
      "Cas typique",
      "Impact < 2,5 cm, hors champ de vision",
      "Fissure, impact dans le champ de vision ou au bord",
    ],
    ["Durée", "30 à 45 minutes", "1h30 à 2h30"],
    ["Franchise", "Généralement aucune", "Offerte par Docteur Pare-Brise"],
    ["Pare-brise", "Conservé (origine)", "Neuf, homologué 43R"],
    ["Calibrage ADAS", "Non nécessaire", "Inclus si le véhicule en est équipé"],
    ["Garantie", "2 ans", "2 ans pièces et main-d'œuvre"],
  ],
} as const;
