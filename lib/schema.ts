import { siteConfig } from "./siteConfig";
import { absoluteUrl, BUILD_DATE } from "./seo";
import { services, servicePath, type ServiceDef } from "./services";
import type { FaqItem } from "./faq";

/**
 * Schema.org JSON-LD builders (GEO / AEO).
 *
 * Every page embeds a small graph that links back to the same two entities via
 * stable `@id`s: the business (`/#business`) and the website (`/#website`).
 * Search engines and AI answer engines (Google AI Overviews, ChatGPT search,
 * Perplexity, Copilot…) use these to disambiguate the company, its location,
 * its services and its opening hours, and to cite the right page.
 *
 * Deliberately NOT included: AggregateRating / Review. Google's guidelines only
 * allow rating markup for reviews collected on the site itself, and marking up
 * Google reviews is treated as "self-serving" and can trigger a manual action.
 */

export type Thing = Record<string, unknown>;

export const SCHEMA_CONTEXT = "https://schema.org";
export const BUSINESS_ID = `${absoluteUrl("/")}#business`;
export const WEBSITE_ID = `${absoluteUrl("/")}#website`;

const LOGO_URL = absoluteUrl("/logo.png");
const OG_IMAGE_URL = absoluteUrl("/opengraph-image.png");
const PHONE_INTL = siteConfig.phone.replace(/\s/g, "");
const WHATSAPP_INTL = siteConfig.whatsapp.replace(/\s/g, "");

const DAY_NAMES: Record<number, string> = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};

export function openingHoursSpecification(): Thing[] {
  return siteConfig.openingHours
    .filter((entry) => entry.open && entry.close)
    .map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${DAY_NAMES[entry.dow]}`,
      opens: entry.open,
      closes: entry.close,
    }));
}

function postalAddress(): Thing {
  return {
    "@type": "PostalAddress",
    streetAddress: siteConfig.addressLine1,
    addressLocality: siteConfig.city,
    postalCode: siteConfig.postalCode,
    addressRegion: siteConfig.region,
    addressCountry: "FR",
  };
}

function geoCoordinates(): Thing {
  return {
    "@type": "GeoCoordinates",
    latitude: siteConfig.geo.latitude,
    longitude: siteConfig.geo.longitude,
  };
}

/** Towns + départements + radius: the three ways engines match "near me" queries. */
export function areaServed(): Thing[] {
  const cities = siteConfig.serviceAreas.map((area) => ({
    "@type": "City",
    name: area.city,
    address: { "@type": "PostalAddress", postalCode: area.postalCode, addressCountry: "FR" },
  }));
  const departments = siteConfig.serviceDepartments.map((department) => ({
    "@type": "AdministrativeArea",
    name: `${department.name} (${department.code})`,
  }));
  const circle = {
    "@type": "GeoCircle",
    geoMidpoint: geoCoordinates(),
    geoRadius: siteConfig.serviceRadiusMeters,
  };
  return [...cities, ...departments, circle];
}

function serviceRef(service: ServiceDef): Thing {
  const url = absoluteUrl(servicePath(service.slug));
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.serviceType,
    url,
  };
}

export function businessNode(): Thing {
  return {
    "@type": "AutoRepair",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: siteConfig.alternateNames,
    description: siteConfig.description,
    slogan: "Votre pare-brise remplacé, sans rien avancer.",
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: LOGO_URL },
    image: [OG_IMAGE_URL, LOGO_URL],
    telephone: PHONE_INTL,
    email: siteConfig.email,
    identifier: [
      { "@type": "PropertyValue", propertyID: "SIREN", value: siteConfig.siren.replace(/\s/g, "") },
      { "@type": "PropertyValue", propertyID: "SIRET", value: siteConfig.siret.replace(/\s/g, "") },
    ],
    address: postalAddress(),
    geo: geoCoordinates(),
    hasMap: siteConfig.mapsUrl,
    openingHoursSpecification: openingHoursSpecification(),
    priceRange: "€€",
    currenciesAccepted: "EUR",
    paymentAccepted: siteConfig.paymentMethods.join(", "),
    areaServed: areaServed(),
    sameAs: siteConfig.social.map((social) => social.href),
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: PHONE_INTL,
        email: siteConfig.email,
        availableLanguage: ["fr"],
        areaServed: "FR",
      },
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        name: "WhatsApp",
        telephone: WHATSAPP_INTL,
        url: `https://wa.me/${WHATSAPP_INTL.replace("+", "")}`,
        availableLanguage: ["fr"],
      },
    ],
    knowsAbout: [
      "Remplacement de pare-brise",
      "Réparation d'impact sur pare-brise",
      "Calibrage caméra ADAS",
      "Vitrage automobile homologué 43R",
      "Garantie bris de glace",
      "Vitres teintées homologuées",
      "Rénovation d'optiques de phares",
      "Reproduction de clés et télécommandes de véhicule",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services vitrage automobile",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: serviceRef(service),
        areaServed: `${siteConfig.city} et ${siteConfig.region}`,
      })),
    },
    makesOffer: [
      ...services.map((service) => ({
        "@type": "Offer",
        itemOffered: serviceRef(service),
      })),
      // Key duplication has no landing page yet: it lives in the /services hub.
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Reproduction de clés",
          serviceType: "Reproduction de clés et télécommandes de véhicule",
          url: `${absoluteUrl("/services")}#cles`,
        },
      },
    ],
  };
}

export function websiteNode(): Thing {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    inLanguage: siteConfig.locale,
    publisher: { "@id": BUSINESS_ID },
  };
}

/** Root graph embedded once in the layout: the business + the website. */
export function siteGraph(): Thing {
  return { "@context": SCHEMA_CONTEXT, "@graph": [businessNode(), websiteNode()] };
}

export type Crumb = { name: string; path: string };

export function breadcrumbNode(crumbs: Crumb[], pageUrl: string): Thing {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export type WebPageType =
  | "WebPage"
  | "AboutPage"
  | "ContactPage"
  | "CollectionPage"
  | "FAQPage"
  | "ItemPage";

export type WebPageInput = {
  path: string;
  title: string;
  description: string;
  type?: WebPageType;
  /** Breadcrumb trail. "Accueil" is prepended automatically. */
  crumbs?: Crumb[];
  /** CSS selectors of the passages best suited to be read aloud / quoted. */
  speakable?: string[];
  image?: string;
  /** Extra properties merged into the WebPage node (e.g. FAQ mainEntity). */
  extra?: Thing;
};

/** WebPage node (+ BreadcrumbList when a trail is given). */
export function webPageNodes({
  path,
  title,
  description,
  type = "WebPage",
  crumbs,
  speakable,
  image,
  extra,
}: WebPageInput): Thing[] {
  const url = absoluteUrl(path);
  const trail: Crumb[] = [{ name: "Accueil", path: "/" }, ...(crumbs ?? [])];
  const hasBreadcrumb = trail.length > 1;
  const page: Thing = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: siteConfig.locale,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    dateModified: BUILD_DATE,
    ...(image && { primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(image) } }),
    ...(hasBreadcrumb && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    ...(speakable && {
      speakable: { "@type": "SpeakableSpecification", cssSelector: speakable },
    }),
    ...extra,
  };
  return hasBreadcrumb ? [page, breadcrumbNode(trail, url)] : [page];
}

export function faqMainEntity(items: FaqItem[]): Thing[] {
  return items.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  }));
}

/** Stand-alone FAQPage node for pages whose main content is a FAQ. */
export function faqNode(items: FaqItem[], path?: string): Thing {
  return {
    "@type": "FAQPage",
    ...(path && { "@id": `${absoluteUrl(path)}#faq`, url: absoluteUrl(path) }),
    mainEntity: faqMainEntity(items),
  };
}

export function serviceNode(service: ServiceDef): Thing {
  const url = absoluteUrl(servicePath(service.slug));
  const pricingFact = service.facts.find((fact) =>
    ["Prise en charge", "Tarif"].includes(fact.label),
  );
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.serviceType,
    description: service.summary,
    url,
    image: absoluteUrl(service.image),
    category: "Vitrage automobile",
    provider: { "@id": BUSINESS_ID },
    areaServed: areaServed(),
    hoursAvailable: openingHoursSpecification(),
    offers: {
      "@type": "Offer",
      url: absoluteUrl("/rendez-vous"),
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
      ...(pricingFact && { description: pricingFact.value }),
      seller: { "@id": BUSINESS_ID },
    },
    potentialAction: {
      "@type": "ReserveAction",
      name: "Prendre rendez-vous",
      target: {
        "@type": "EntryPoint",
        urlTemplate: absoluteUrl("/rendez-vous"),
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
    },
  };
}

/** Full graph for a service landing page: Service + WebPage + breadcrumb + FAQ. */
export function serviceGraph(service: ServiceDef): Thing {
  const path = servicePath(service.slug);
  return {
    "@context": SCHEMA_CONTEXT,
    "@graph": [
      serviceNode(service),
      ...webPageNodes({
        path,
        title: service.title,
        description: service.metaDescription,
        type: "ItemPage",
        image: service.image,
        crumbs: [
          { name: "Services", path: "/services" },
          { name: service.name, path },
        ],
        speakable: ["#resume", ".faq-answer"],
        extra: { mainEntity: { "@id": `${absoluteUrl(path)}#service` } },
      }),
      faqNode(service.faq, path),
    ],
  };
}

/** Graph for an ordinary page. */
export function pageGraph(input: WebPageInput, ...nodes: Thing[]): Thing {
  return { "@context": SCHEMA_CONTEXT, "@graph": [...webPageNodes(input), ...nodes] };
}
