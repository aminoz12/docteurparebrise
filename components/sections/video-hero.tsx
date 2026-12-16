'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ShieldCheck, Star, Clock } from '@/components/ui/app-icons';
import { siteConfig } from '@/lib/siteConfig';
import { HeroLeadForm } from './hero-lead-form';

const trust = [
  { icon: Star, label: `${siteConfig.rating.value}/5 sur Google` },
  { icon: ShieldCheck, label: 'Garantie 2 ans' },
  { icon: Clock, label: 'Intervention le jour même' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function VideoHero() {
  return (
    // Screen height minus promo bar (2.75rem / 3rem + 2px border) and header (4rem / 4.5rem).
    // No overflow-hidden: the callback card's service list may open past the bottom of the hero
    // (the background photo and its overlays are absolute inset-0, so nothing else spills out).
    <section className="relative flex min-h-[calc(100svh-7rem)] w-full items-start bg-neutral-950 text-white md:min-h-[calc(100svh-7.75rem)]">
      {/*
        Background photo (decorative): a still image loads faster than the old video, above all on phones.
        Below xl the text sits on the photo, so all of it is darkened. From xl the photo fills the right
        58 % and fades into the dark background, so the technician stays visible next to the text.
        The alt text is for Google Images; screen readers skip it (the wrapper is aria-hidden).
      */}
      <div className="absolute inset-0 z-0 xl:left-auto xl:w-[58%]" aria-hidden="true">
        <Image
          src="/hero-atelier.jpg"
          alt={`Technicien ${siteConfig.name} inspectant un impact sur un pare-brise dans l'atelier`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center xl:object-[60%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/40 xl:hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_110%,rgba(0,0,0,0.9)_0%,transparent_60%)] xl:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-neutral-950 to-transparent to-35% xl:block" />
        <div className="absolute inset-0 hidden bg-gradient-to-t from-neutral-950 to-transparent to-25% xl:block" />
      </div>

      {/* Content, anchored top left of the hero (not the centred page column), so it hugs the left edge on wide screens too */}
      <div className="relative z-10 w-full px-4 pb-10 pt-8 sm:px-6 md:pb-12 md:pt-10 lg:px-10 xl:px-16">
        {/*
          Order: tag, title, then the callback card straight away so the name/phone fields and the
          button are visible without scrolling on a laptop; the descriptive paragraph comes after.
        */}
        <motion.div className="max-w-2xl" variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-block rounded-md bg-accent px-3 py-1.5 text-xs font-extrabold uppercase tracking-wide text-neutral-900 sm:text-sm"
          >
            Franchise offerte · jusqu&apos;à 200 € remboursés
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-5 text-balance font-display text-[2.25rem] font-extrabold uppercase leading-[0.98] sm:text-5xl lg:text-6xl"
          >
            Votre pare-brise remplacé à Argenteuil,{' '}
            <span className="text-accent">sans rien avancer</span>
          </motion.h1>

          <motion.div variants={item} className="mt-6 max-w-xl">
            <HeroLeadForm />
          </motion.div>

          <motion.p
            id="hero-lead"
            variants={item}
            className="mt-8 hidden max-w-xl text-base leading-relaxed text-white/80 sm:block"
          >
            Remplacement et réparation de pare-brise à Argenteuil (95), en atelier ou à votre
            domicile en Île-de-France. Vitrage homologué, calibrage ADAS inclus, garantie 2 ans.
            Nous gérons votre dossier d&apos;assurance de A à Z.
          </motion.p>

          <motion.ul
            variants={item}
            className="mt-6 flex max-w-xl flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm text-white/75"
          >
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-accent" aria-hidden="true" />
                <span className="font-medium">{label}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
