import type { MetadataRoute } from 'next';
import { absoluteUrl } from '@/lib/seo';
import { services, servicePath } from '@/lib/services';
import {
  LOCAL_DATA_DATE,
  ZONES_PATH,
  cityPath,
  departements,
  deptPath,
  hasTownPages,
  pageCommunes,
} from '@/lib/local-seo';

type Route = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  /** Real date of the last content change. Left out rather than faked: Google stops trusting
   *  lastmod when every URL says "changed today" on each deploy. */
  lastModified?: string;
};

// Public, indexable routes. Keep in sync with the App Router pages.
const staticRoutes: Route[] = [
  { path: '/', priority: 1.0, changeFrequency: 'weekly' },
  { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/rendez-vous', priority: 0.9, changeFrequency: 'monthly' },
  { path: '/contact', priority: 0.8, changeFrequency: 'yearly' },
  { path: '/faq', priority: 0.8, changeFrequency: 'monthly' },
  { path: '/a-propos', priority: 0.7, changeFrequency: 'yearly' },
  { path: ZONES_PATH, priority: 0.7, changeFrequency: 'monthly' },
  { path: '/mentions-legales', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/politique-confidentialite', priority: 0.3, changeFrequency: 'yearly' },
];

const serviceRoutes: Route[] = services.map((service) => ({
  path: servicePath(service.slug),
  priority: 0.9,
  changeFrequency: 'monthly',
}));

// Local SEO: département hubs (only those with town pages), then one page per commune
// (closest first). Their content comes from the communes data, hence its date.
const localRoutes: Route[] = [
  ...departements.filter(hasTownPages).map((d) => ({
    path: deptPath(d.slug),
    priority: 0.6,
    changeFrequency: 'monthly' as const,
    lastModified: LOCAL_DATA_DATE,
  })),
  ...pageCommunes.map((c) => ({
    path: cityPath(c.slug),
    // Towns close to the workshop matter most.
    priority: c.distanceKm <= 15 ? 0.6 : c.distanceKm <= 30 ? 0.5 : 0.4,
    changeFrequency: 'monthly' as const,
    lastModified: LOCAL_DATA_DATE,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticRoutes, ...serviceRoutes, ...localRoutes].map(
    ({ path, priority, changeFrequency, lastModified }) => ({
      // absoluteUrl() adds the trailing slash so the sitemap matches the
      // canonical URLs (next.config `trailingSlash: true`) without a redirect.
      url: absoluteUrl(path),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency,
      priority,
    }),
  );
}
