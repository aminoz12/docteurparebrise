'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Star, ArrowUpRight } from '@/components/ui/app-icons';
import { siteConfig } from '@/lib/siteConfig';
import { buttonClass } from '@/lib/button-styles';
import { cn } from '@/lib/utils';
import { SectionHeader } from '@/components/ui/section-header';
import { SwipeRow } from '@/components/ui/swipe-row';

const testimonials = [
  {
    name: 'Sophie M.',
    vehicle: 'Renault Clio',
    text: "Service exceptionnel ! L'équipe a géré toute la paperasse avec mon assurance. Intervention rapide et professionnelle.",
    date: 'Il y a 2 semaines',
  },
  {
    name: 'Marc D.',
    vehicle: 'Audi A3',
    text: 'Vitres teintées posées en une matinée. Le résultat est parfait, conforme au contrôle technique. Excellent rapport qualité-prix.',
    date: 'Il y a 1 mois',
  },
  {
    name: 'Nadia K.',
    vehicle: 'Peugeot 3008',
    text: "Mes phares étaient complètement jaunis. Après la rénovation, c'est le jour et la nuit ! Service rapide et efficace.",
    date: 'Il y a 3 semaines',
  },
  {
    name: 'Thomas L.',
    vehicle: 'BMW Série 3',
    text: 'Intervention à domicile très pratique. Le technicien était ponctuel et professionnel. Pare-brise remplacé en moins de 2h.',
    date: 'Il y a 1 semaine',
  },
  {
    name: 'Julie B.',
    vehicle: 'Mercedes Classe A',
    text: 'Première fois que je fais appel à leurs services. Très bonne expérience ! Dossier assurance traité rapidement.',
    date: 'Il y a 2 mois',
  },
  {
    name: 'Pierre R.',
    vehicle: 'Volkswagen Golf',
    text: "Vitres teintées installées avec un soin remarquable. Aucune bulle, finition impeccable. L'équipe est compétente.",
    date: 'Il y a 3 semaines',
  },
  {
    name: 'Camille T.',
    vehicle: 'Citroën C3',
    text: "Impact réparé en moins d'une heure, je n'ai rien eu à avancer. Accueil chaleureux et explications claires. Je recommande vivement !",
    date: 'Il y a 2 jours',
  },
  {
    name: 'Karim B.',
    vehicle: 'Dacia Duster',
    text: "Pare-brise changé le jour même. Prise en charge totale de l'assurance, zéro paperasse de mon côté. Travail soigné et rapide.",
    date: 'Il y a 4 jours',
  },
  {
    name: 'Émilie F.',
    vehicle: 'Toyota Yaris',
    text: 'Très satisfaite ! Équipe à l\'écoute et professionnelle. Voiture déposée le matin, récupérée le soir avec tout réparé. Parfait.',
    date: 'Il y a 5 jours',
  },
];

const GROUP_SIZE = 3;
const ROTATE_MS = 8000;

function GoogleG({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8a12 12 0 1 1 7.9-21l5.7-5.7A20 20 0 1 0 24 44a20 20 0 0 0 19.6-23.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8A12 12 0 0 1 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 0 0 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.6 5.1A20 20 0 0 0 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C36.9 41.2 44 36 44 24c0-1.2-.1-2.4-.4-3.5z" />
    </svg>
  );
}

function Stars({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <span className="flex gap-0.5" aria-label="5 étoiles sur 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cn(className, 'fill-accent text-accent')} aria-hidden="true" />
      ))}
    </span>
  );
}

/** Google rating, shown on the right of the section header. */
function RatingBadge() {
  return (
    <div className="md:flex md:justify-end">
      <a
        href={siteConfig.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-5 rounded-2xl border border-neutral-200 bg-white px-5 py-4 transition hover:border-neutral-900"
      >
        <span className="font-display text-5xl font-extrabold leading-none text-neutral-900">
          {siteConfig.rating.value}
        </span>
        <span className="h-12 w-px bg-neutral-200" aria-hidden="true" />
        <span className="text-left">
          <Stars className="h-5 w-5" />
          <span className="mt-1.5 flex items-center gap-1.5 text-sm text-neutral-600">
            <GoogleG className="h-4 w-4" />
            <span>
              <strong className="text-neutral-900">+{siteConfig.rating.count} avis</strong> sur
              Google
            </span>
          </span>
        </span>
      </a>
    </div>
  );
}

/** One review: big yellow quote mark, stars, the text, the name. */
function ReviewBody({ item }: { item: (typeof testimonials)[number] }) {
  return (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="font-display text-6xl font-extrabold leading-[0.6] text-accent" aria-hidden="true">
          “
        </span>
        <Stars />
      </div>
      <p className="mt-5 flex-1 text-[15px] leading-relaxed text-neutral-800">{item.text}</p>
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-neutral-200 pt-4">
        <div className="min-w-0">
          <p className="truncate font-bold text-neutral-900">{item.name}</p>
          <p className="truncate text-xs text-neutral-500">
            {item.vehicle} · {item.date}
          </p>
        </div>
        <GoogleG className="h-5 w-5 shrink-0" />
      </div>
    </>
  );
}

/**
 * Reviews: title on the left, Google rating on the right. Desktop: three quotes
 * at a time in one joined grid (same construction as the "Comment ça marche"
 * cards), rotating. Phones: all reviews side by side, one per screen, swiped.
 * No coloured initial bubbles or "verified" badges.
 */
export function HomeTestimonials() {
  const [currentGroup, setCurrentGroup] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  const groups = useMemo(() => {
    const result: (typeof testimonials)[] = [];
    for (let i = 0; i < testimonials.length; i += GROUP_SIZE) {
      result.push(testimonials.slice(i, i + GROUP_SIZE));
    }
    return result;
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = setInterval(() => {
      setCurrentGroup((prev) => (prev + 1) % groups.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, reduceMotion, groups.length]);

  return (
    <section className="section-y bg-white">
      <div className="container-page">
        <SectionHeader
          eyebrow="Avis clients"
          aside={<RatingBadge />}
          title={
            <>
              Ils nous ont confié leur <span className="text-primary">véhicule</span>
            </>
          }
        />

        {/* Phones: one review per screen, in one swipeable row that moves on by itself */}
        <div className="md:hidden">
          <SwipeRow label="Avis clients" autoPlayMs={5000}>
            {testimonials.map((item) => (
              <li
                key={item.name}
                className="flex flex-col rounded-3xl border border-neutral-200 bg-white p-6"
              >
                <ReviewBody item={item} />
              </li>
            ))}
          </SwipeRow>
        </div>

        <div
          className="relative hidden md:block"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.ul
              key={currentGroup}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 md:grid-cols-3"
            >
              {groups[currentGroup].map((item) => (
                <li key={item.name} className="flex h-full flex-col bg-white p-6 md:p-8">
                  <ReviewBody item={item} />
                </li>
              ))}
            </motion.ul>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2" role="group" aria-label="Pages d'avis">
            {groups.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentGroup(i)}
                aria-label={`Afficher les avis ${i + 1} sur ${groups.length}`}
                aria-current={currentGroup === i ? 'true' : undefined}
                className={cn(
                  'h-2.5 rounded-full transition-all duration-300',
                  currentGroup === i ? 'w-7 bg-primary' : 'w-2.5 bg-neutral-300 hover:bg-neutral-400',
                )}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 text-center md:mt-10">
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass({ variant: 'outline' })}
          >
            Voir tous les avis
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
