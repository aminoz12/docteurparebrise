'use client';

import { CONSENT_STORAGE_KEY } from '@/lib/gtag';
import { buttonClass } from '@/lib/button-styles';

/** Lets a visitor change their cookie choice: clears the stored choice and shows the banner again. */
export function ConsentResetButton() {
  const reset = () => {
    try {
      localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    window.location.reload();
  };

  return (
    <button type="button" onClick={reset} className={buttonClass({ variant: 'outline', size: 'sm' })}>
      Modifier mes préférences cookies
    </button>
  );
}
