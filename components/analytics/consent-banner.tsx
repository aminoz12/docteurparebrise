'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { applyConsent, readStoredConsent, type ConsentChoice } from '@/lib/gtag';
import { buttonClass } from '@/lib/button-styles';

/**
 * Cookie banner (CNIL): Google tags start with every consent type denied and
 * are only upgraded once the visitor accepts.
 */
export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readStoredConsent() === null);
  }, []);

  if (!visible) return null;

  const decide = (choice: ConsentChoice) => {
    applyConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Gestion des cookies"
      className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-md sm:p-0"
    >
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-large">
        <p className="font-display text-base font-bold text-neutral-900">
          Cookies et mesure d&apos;audience
        </p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          Nous utilisons Google Analytics et Google Ads pour mesurer l&apos;audience du site et
          l&apos;efficacité de nos annonces. Ces cookies ne sont déposés qu&apos;avec votre accord.{' '}
          <Link
            href="/politique-confidentialite"
            className="font-semibold text-primary underline-offset-2 hover:underline"
          >
            En savoir plus
          </Link>
        </p>
        <div className="mt-4 flex gap-3">
          <button
            type="button"
            onClick={() => decide('denied')}
            className={buttonClass({ variant: 'outline', size: 'sm', className: 'flex-1' })}
          >
            Refuser
          </button>
          <button
            type="button"
            onClick={() => decide('granted')}
            className={buttonClass({ size: 'sm', className: 'flex-1' })}
          >
            Accepter
          </button>
        </div>
      </div>
    </div>
  );
}
