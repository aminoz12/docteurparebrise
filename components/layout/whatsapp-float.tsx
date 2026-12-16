'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from '@/components/ui/icons';
import { WhatsAppLink } from '@/components/analytics/whatsapp-link';
import { cn } from '@/lib/utils';

/** How long the label stays out after the visitor scrolls past a form, in ms. */
const PEEK_MS = 5000;

/**
 * WhatsApp shortcut with a "Devis par photo" label that folds into the usual circle.
 * No chat bubble, no pulse ring: it must never hide content for long.
 * - Usually the label shows at the top of the page and folds as soon as the visitor scrolls.
 * - On phones, when the page has a form (home and town page callback form, booking form), the
 *   label would sit on its fields: the button starts as the circle and the label only slides
 *   out for a few seconds once the visitor has scrolled past the form.
 * --consent-h lifts it above the cookie bar while that is open.
 */
export function WhatsAppFloat() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    setExpanded(false);
    const forms = document.querySelectorAll('main form');
    const isPhone = window.matchMedia('(max-width: 767px)').matches;

    if (forms.length === 0 || !isPhone) {
      const update = () => setExpanded(window.scrollY < 60);
      update();
      window.addEventListener('scroll', update, { passive: true });
      return () => window.removeEventListener('scroll', update);
    }

    let timer: number | undefined;
    const observer = new IntersectionObserver((entries) => {
      const passed = entries.some((entry) => !entry.isIntersecting && entry.boundingClientRect.bottom < 0);
      if (!passed) return;
      observer.disconnect();
      setExpanded(true);
      timer = window.setTimeout(() => setExpanded(false), PEEK_MS);
    });
    forms.forEach((form) => observer.observe(form));
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [pathname]);

  return (
    <WhatsAppLink
      placement="float"
      aria-label="Devis par photo sur WhatsApp"
      className={cn(
        'fixed bottom-[calc(1rem+var(--consent-h,0px))] right-4 z-40 flex h-14 items-center rounded-full bg-[#25D366] text-[#05301a] shadow-[0_10px_28px_rgba(9,94,45,0.35),0_2px_6px_rgba(0,0,0,0.12)] transition-[transform,padding] duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 motion-reduce:transition-none md:bottom-[calc(1.5rem+var(--consent-h,0px))] md:right-6',
        expanded ? 'pr-5' : 'pr-0',
      )}
    >
      <span className="flex h-14 w-14 shrink-0 items-center justify-center text-white">
        <WhatsAppIcon className="h-7 w-7" />
      </span>
      <span
        className={cn(
          'grid overflow-hidden whitespace-nowrap leading-tight transition-[max-width,opacity] duration-300 motion-reduce:transition-none',
          expanded ? 'max-w-[11rem] opacity-100' : 'max-w-0 opacity-0',
        )}
      >
        <span className="text-[15px] font-bold">Devis par photo</span>
        <span className="text-xs font-semibold opacity-80">sur WhatsApp</span>
      </span>
    </WhatsAppLink>
  );
}
