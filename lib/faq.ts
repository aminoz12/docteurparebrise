import { siteConfig, openingHoursSummary } from "./siteConfig";
import { insurers } from "./insurers";

export type FaqCategory = "assurance" | "intervention" | "reparation" | "reglementation" | "pratique";

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  category?: FaqCategory;
};

/** Display order and headings for the grouped FAQ page. */
export const faqCategories: { id: FaqCategory; title: string }[] = [
  { id: "assurance", title: "Assurance, franchise & prix" },
  { id: "intervention", title: "Intervention, délais & garantie" },
  { id: "reparation", title: "Réparation ou remplacement ?" },
  { id: "reglementation", title: "Réglementation & contrôle technique" },
  { id: "pratique", title: "Rendez-vous, zone d'intervention & paiement" },
];

const insurerNames = insurers.map((insurer) => insurer.name).join(", ");
const areaNames = siteConfig.serviceAreas
  .slice(1, 13)
  .map((area) => area.city)
  .join(", ");

/**
 * Single source of truth for the FAQ (home preview, FAQ page, FAQ JSON-LD and
 * llms.txt). The first four items are the ones previewed on the home page.
 *
 * Answers are written to be quotable by answer engines: one direct answer in
 * the first sentence, then the concrete numbers and conditions.
 */
export const faqItems: FaqItem[] = [
  {
    id: "duree-intervention",
    category: "intervention",
    question: "Quelle est la durée d'une intervention ?",
    answer:
      "Pour un remplacement de pare-brise, comptez entre 1h30 et 2h30, temps de séchage et contrôles inclus. Une réparation d'impact prend environ 30 à 45 minutes, une rénovation de phares 1h, et une pose de vitres teintées 2 à 4h selon le véhicule.",
  },
  {
    id: "assurance",
    category: "assurance",
    question: "Comment se passent les démarches avec mon assurance ?",
    answer:
      "Nous nous occupons de tout : déclaration, constitution du dossier et échanges avec votre assureur. Dans la grande majorité des contrats, la garantie bris de glace couvre l'intervention et vous n'avez aucun frais à avancer.",
  },
  {
    id: "franchise",
    category: "assurance",
    question: "Dois-je payer une franchise ?",
    answer:
      "Non. Pour un remplacement pris en charge par votre garantie bris de glace, nous offrons la franchise et vous pouvez recevoir jusqu'à 200 € selon les conditions de votre contrat. Pour une réparation d'impact, la plupart des assureurs n'appliquent de toute façon aucune franchise.",
  },
  {
    id: "garantie",
    category: "intervention",
    question: "Proposez-vous une garantie sur les travaux effectués ?",
    answer:
      "Oui. Toutes nos interventions sont garanties 2 ans, pièces et main-d'œuvre, que le travail soit réalisé en atelier ou à domicile. En cas de doute après l'intervention, nous réalisons un contrôle complémentaire sans frais.",
  },
  {
    id: "prix",
    category: "assurance",
    question: "Combien coûte un remplacement de pare-brise ?",
    answer:
      "Avec une garantie bris de glace : 0 € à avancer, nous sommes réglés directement par votre assureur et la franchise est offerte. Sans assurance bris de glace, le prix dépend du modèle et de ses équipements (capteur de pluie, caméra ADAS, pare-brise chauffant ou acoustique) : nous établissons un devis gratuit avant toute intervention.",
  },
  {
    id: "libre-choix",
    category: "assurance",
    question: "Mon assureur peut-il m'imposer un réparateur agréé ?",
    answer:
      "Non. L'article L211-5-1 du Code des assurances vous garantit le libre choix du réparateur, et votre assureur doit vous en informer. Vous pouvez donc confier votre véhicule à Docteur Pare-Brise quelle que soit votre compagnie : nous gérons le dossier directement avec elle.",
  },
  {
    id: "assureurs",
    category: "assurance",
    question: "Avec quelles assurances travaillez-vous ?",
    answer: `Avec toutes les compagnies et mutuelles, notamment ${insurerNames}. Le libre choix du réparateur s'applique quel que soit votre contrat : nous traitons directement avec votre assureur.`,
  },
  {
    id: "domicile",
    category: "intervention",
    question: "Pouvez-vous intervenir à mon domicile ou sur mon lieu de travail ?",
    answer:
      "Oui. Notre service mobile se déplace sur le lieu de votre choix (domicile, lieu de travail, parking sécurisé) dans notre zone d'intervention en Île-de-France, sans supplément. Précisez-le simplement lors de la prise de rendez-vous.",
  },
  {
    id: "adas",
    category: "intervention",
    question: "Qu'est-ce que le calibrage ADAS et est-il inclus ?",
    answer:
      "Les ADAS sont les aides à la conduite (freinage d'urgence, maintien de voie, lecture des panneaux) qui s'appuient sur une caméra fixée derrière le pare-brise. Après un remplacement, cette caméra doit être recalibrée pour fonctionner correctement. Nous réalisons ce calibrage, statique ou dynamique selon le constructeur, juste après la pose et sans supplément.",
  },
  {
    id: "origine",
    category: "intervention",
    question: "Posez-vous des pare-brise d'origine ?",
    answer:
      "Nous posons des vitrages homologués selon le règlement européen 43R, de qualité équivalente à la pièce d'origine : mêmes dimensions, même teinte, mêmes équipements (capteur de pluie, pare-brise chauffant, acoustique, support de caméra). Notre stock permanent permet souvent une intervention le jour même.",
  },
  {
    id: "impact",
    category: "reparation",
    question: "Faut-il remplacer systématiquement un pare-brise en cas d'impact ?",
    answer:
      "Non. Un impact de moins de 2,5 cm (une pièce de 2 €), situé hors du champ de vision du conducteur et à plus de 5 cm du bord, peut être réparé par injection de résine en 30 à 45 minutes, sans remplacement. Nous réalisons un diagnostic visuel gratuit pour vous proposer la solution la plus adaptée et la plus économique.",
  },
  {
    id: "impact-visible",
    category: "reparation",
    question: "Un impact réparé reste-t-il visible ?",
    answer:
      "Une légère trace peut subsister selon la forme de l'impact, mais la résine injectée le rend très discret. Surtout, la résistance du pare-brise est rétablie : la fissure ne pourra plus progresser, et vous conservez votre vitrage d'origine.",
  },
  {
    id: "fissure-rouler",
    category: "reglementation",
    question: "Peut-on rouler avec un pare-brise fissuré ?",
    answer:
      "C'est déconseillé et, selon l'emplacement, sanctionnable. Depuis la réforme du contrôle technique de 2018, un impact ou une fissure dans le champ de vision du conducteur constitue une défaillance majeure entraînant une contre-visite. Une fissure peut aussi s'étendre brutalement avec les écarts de température ou une vibration : faites-la traiter rapidement.",
  },
  {
    id: "vitres-teintees-loi",
    category: "reglementation",
    question: "Les vitres teintées sont-elles autorisées ?",
    answer:
      "Oui, sous conditions. Depuis le 1er janvier 2017, le pare-brise et les vitres latérales avant doivent laisser passer au moins 70 % de la lumière, sous peine d'une amende de 135 € et d'un retrait de 3 points. Les vitres arrière et la lunette arrière peuvent être teintées librement. Nous posons uniquement des films homologués et fournissons un certificat de conformité.",
  },
  {
    id: "zone",
    category: "pratique",
    question: "Dans quelles villes intervenez-vous ?",
    answer: `Notre atelier se trouve à Argenteuil (${siteConfig.postalCode}). Notre service mobile intervient dans tout le Val-d'Oise, les Hauts-de-Seine, les Yvelines, la Seine-Saint-Denis et Paris, notamment à ${areaNames}.`,
  },
  {
    id: "rdv",
    category: "pratique",
    question: "Comment prendre rendez-vous et sous quel délai ?",
    answer: `Par téléphone au ${siteConfig.phone}, par WhatsApp au ${siteConfig.whatsapp} ou via notre formulaire de rendez-vous en ligne. Grâce à notre stock permanent, nous intervenons souvent le jour même ou sous 24 à 48 h. L'atelier est ouvert ${openingHoursSummary()}.`,
  },
  {
    id: "paiement",
    category: "pratique",
    question: "Quels sont les moyens de paiement acceptés ?",
    answer:
      "Nous acceptons la carte bancaire, le virement et les espèces. Pour les interventions prises en charge par l'assurance, nous sommes réglés directement par votre assureur.",
  },
];

/** FAQ items grouped by category, in display order (empty groups are skipped). */
export function groupedFaq(items: FaqItem[] = faqItems) {
  return faqCategories
    .map((category) => ({
      ...category,
      items: items.filter((item) => item.category === category.id),
    }))
    .filter((group) => group.items.length > 0);
}
