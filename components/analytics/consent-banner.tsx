'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { applyConsent, readStoredConsent, type ConsentChoice } from '@/lib/gtag';
import { buttonClass } from '@/lib/button-styles';

/**
 * Cookie banner (CNIL): Google tags start with every consent type denied and
 * are only upgraded once the visitor accepts.
 *
 * A slim bar rather than a card: the card sat on top of the booking form. While it is
 * open, its height is published as --consent-h, which adds a spacer after the footer,
 * scroll padding for focused fields (globals.css) and lifts the WhatsApp button, so the
 * bar never hides part of the page for good.
 */
export function ConsentBanner() {
  const [visible, setVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisible(readStoredConsent() === null);
  }, []);

  useEffect(() => {
    const bar = barRef.current;
    if (!visible || !bar) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty('--consent-h', `${bar.offsetHeight}px`);
    });
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty('--consent-h');
    };
  }, [visible]);

  if (!visible) return null;

  const decide = (choice: ConsentChoice) => {
    applyConsent(choice);
    setVisible(false);
  };

  return (
    <>
      {/* Lets the end of the page scroll above the bar. */}
      <div aria-hidden="true" className="h-[var(--consent-h,0px)] shrink-0" />
      <div
        ref={barRef}
        role="dialog"
        aria-label="Gestion des cookies"
        className="fixed inset-x-0 bottom-0 z-[70] border-t border-neutral-200 bg-white shadow-large"
      >
        <div className="container-page flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:gap-6">
          <p className="text-sm leading-snug text-neutral-600 sm:flex-1">
            <span className="font-bold text-neutral-900">Cookies : </span>
            nous utilisons Google Analytics et Google Ads pour mesurer l&apos;audience et nos
            annonces, seulement si vous l&apos;acceptez.{' '}
            <Link
              href="/politique-confidentialite"
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              En savoir plus
            </Link>
          </p>
          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              onClick={() => decide('denied')}
              className={buttonClass({ variant: 'outline', size: 'sm', className: 'flex-1 sm:flex-none' })}
            >
              Refuser
            </button>
            <button
              type="button"
              onClick={() => decide('granted')}
              className={buttonClass({ size: 'sm', className: 'flex-1 sm:flex-none' })}
            >
              Accepter
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
