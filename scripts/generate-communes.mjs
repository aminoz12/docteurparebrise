#!/usr/bin/env node
/**
 * Builds lib/data/communes.json: every commune within RADIUS_KM of the
 * workshop, from the official French government API (geo.api.gouv.fr, INSEE
 * data), plus a driving route to the workshop for the larger towns
 * (OpenStreetMap routing, OSRM). Used by the local landing pages
 * (/pare-brise/<ville>/) and the "Zones d'intervention" hubs.
 *
 * Re-run any time:  node scripts/generate-communes.mjs
 * Routes already in lib/data/communes.json are reused (no new request).
 */
import { writeFileSync, mkdirSync, existsSync, readFileSync } from 'node:fs';

const WORKSHOP = { lat: 48.9377154, lng: 2.2191504 }; // keep in sync with lib/siteConfig.ts
const RADIUS_KM = 50;
const NEIGHBOURS = 8;
/** Driving routes are computed for communes at least this big (pages use >= 10,000). */
const ROUTE_MIN_POPULATION = 5000;
const OUTPUT = 'lib/data/communes.json';

// Départements that can contain communes within 50 km of Argenteuil.
const DEPARTEMENTS = ['75', '77', '78', '91', '92', '93', '94', '95', '60', '27', '28'];

const DEPT_NAMES = {
  '27': 'Eure',
  '28': 'Eure-et-Loir',
  '60': 'Oise',
  '75': 'Paris',
  '77': 'Seine-et-Marne',
  '78': 'Yvelines',
  '91': 'Essonne',
  '92': 'Hauts-de-Seine',
  '93': 'Seine-Saint-Denis',
  '94': 'Val-de-Marne',
  '95': "Val-d'Oise",
};

const FIELDS = 'nom,code,codesPostaux,centre,population,surface,codeEpci,epci,codeDepartement';

// Public OSRM servers (fair use: at most 1 request per second, identify the client).
const ROUTERS = [
  'https://routing.openstreetmap.de/routed-car/route/v1/driving',
  'https://router.project-osrm.org/route/v1/driving',
];
const USER_AGENT = 'docteurparebrise-site-generator/1.0';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function haversineKm(a, b) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Compass direction of `to` as seen from `from`, in French. */
function direction(from, to) {
  const toRad = (d) => (d * Math.PI) / 180;
  const y = Math.sin(toRad(to.lng - from.lng)) * Math.cos(toRad(to.lat));
  const x =
    Math.cos(toRad(from.lat)) * Math.sin(toRad(to.lat)) -
    Math.sin(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.cos(toRad(to.lng - from.lng));
  const deg = (Math.atan2(y, x) * 180) / Math.PI + 360;
  const labels = ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'];
  return labels[Math.round((deg % 360) / 45) % 8];
}

function slugify(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** "Paris 17e Arrondissement" -> "Paris 17e" (shorter, as people write it). */
function displayName(nom) {
  return nom.replace(/ Arrondissement$/i, '');
}

async function getJson(url, headers = {}) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (error) {
      if (attempt === 3) throw new Error(`${url}: ${error.message}`);
      await sleep(1500 * attempt);
    }
  }
}

/** "D 106;N 315" -> "D106" (first road number, no space). */
const cleanRef = (ref) => ref.split(';')[0].replace(/\s+/g, '').trim();

/** Driving route town centre -> workshop: minutes, km and main numbered roads. */
async function route(c) {
  const path = `${c.lng},${c.lat};${WORKSHOP.lng},${WORKSHOP.lat}?overview=false&steps=true`;
  for (const base of ROUTERS) {
    try {
      const json = await getJson(`${base}/${path}`, { 'User-Agent': USER_AGENT });
      const r = json.routes?.[0];
      if (!r) continue;
      const byRoad = {};
      for (const leg of r.legs) {
        for (const step of leg.steps) {
          if (!step.ref) continue;
          const ref = cleanRef(step.ref);
          byRoad[ref] = (byRoad[ref] ?? 0) + step.distance;
        }
      }
      const roads = Object.entries(byRoad)
        .filter(([, metres]) => metres >= 1000)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 2)
        .map(([ref]) => ref);
      return {
        minutes: Math.max(1, Math.round(r.duration / 60)),
        km: Math.round(r.distance / 100) / 10,
        roads,
      };
    } catch {
      // try the next router
    }
  }
  return null;
}

// Reuse routes from a previous run (keyed by INSEE code).
const previousRoutes = new Map();
if (existsSync(OUTPUT)) {
  try {
    const prev = JSON.parse(readFileSync(OUTPUT, 'utf8'));
    for (const c of prev.communes ?? []) if (c.drive) previousRoutes.set(c.insee, c.drive);
  } catch {
    // ignore a broken previous file
  }
}

const raw = [];
for (const dept of DEPARTEMENTS) {
  const url =
    dept === '75'
      ? `https://geo.api.gouv.fr/communes?codeDepartement=75&type=arrondissement-municipal&fields=${FIELDS}&format=json`
      : `https://geo.api.gouv.fr/departements/${dept}/communes?fields=${FIELDS}&format=json`;
  const list = await getJson(url);
  for (const c of list) raw.push({ ...c, codeDepartement: c.codeDepartement ?? dept });
  console.log(`${dept}: ${list.length} communes fetched`);
}

const inRange = raw
  .filter((c) => c.centre?.coordinates)
  .map((c) => {
    const [lng, lat] = c.centre.coordinates;
    const km = haversineKm(WORKSHOP, { lat, lng });
    return {
      name: displayName(c.nom),
      insee: c.code,
      postalCodes: [...new Set(c.codesPostaux ?? [])].sort(),
      dept: c.codeDepartement,
      deptName: DEPT_NAMES[c.codeDepartement] ?? c.codeDepartement,
      population: c.population ?? 0,
      // INSEE gives the surface in hectares.
      areaKm2: c.surface ? Math.round(c.surface) / 100 : null,
      epci: c.epci ? { code: c.epci.code, name: c.epci.nom } : null,
      lat: Math.round(lat * 1e5) / 1e5,
      lng: Math.round(lng * 1e5) / 1e5,
      distanceKm: Math.round(km * 10) / 10,
      direction: km < 1.5 ? null : direction(WORKSHOP, { lat, lng }),
    };
  })
  .filter((c) => c.distanceKm <= RADIUS_KM)
  .sort((a, b) => a.distanceKm - b.distanceKm);

// Unique slugs: suffix the département code when two communes share a name.
const counts = {};
for (const c of inRange) counts[slugify(c.name)] = (counts[slugify(c.name)] ?? 0) + 1;
for (const c of inRange) {
  const base = slugify(c.name);
  c.slug = counts[base] > 1 ? `${base}-${c.dept}` : base;
}

// Nearest neighbours (for internal links between town pages).
for (const c of inRange) {
  c.neighbours = inRange
    .filter((o) => o !== c)
    .map((o) => ({ slug: o.slug, d: haversineKm(c, o) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, NEIGHBOURS)
    .map((o) => o.slug);
}

// Driving routes (politely: one request per second, cached between runs).
const needRoute = inRange.filter((c) => c.population >= ROUTE_MIN_POPULATION);
let fetched = 0;
let reused = 0;
let failed = 0;
for (const c of needRoute) {
  if (previousRoutes.has(c.insee)) {
    c.drive = previousRoutes.get(c.insee);
    reused++;
    continue;
  }
  c.drive = await route(c);
  if (c.drive) fetched++;
  else failed++;
  if ((fetched + failed) % 25 === 0) console.log(`routes: ${fetched + failed}/${needRoute.length - reused}`);
  await sleep(1100);
}
console.log(`routes: ${fetched} fetched, ${reused} reused, ${failed} failed`);

mkdirSync('lib/data', { recursive: true });
writeFileSync(
  OUTPUT,
  JSON.stringify({
    source: 'geo.api.gouv.fr (INSEE); routes: OpenStreetMap / OSRM',
    generatedAt: new Date().toISOString().slice(0, 10),
    radiusKm: RADIUS_KM,
    workshop: WORKSHOP,
    communes: inRange,
  }),
);

const byDept = {};
for (const c of inRange) byDept[c.dept] = (byDept[c.dept] ?? 0) + 1;
console.log(`\n${inRange.length} communes within ${RADIUS_KM} km`);
console.log('by département:', JSON.stringify(byDept));
