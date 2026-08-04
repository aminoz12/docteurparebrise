/**
 * Google Ads conversion tracking.
 *
 * The gtag.js library itself is loaded once by <GoogleAnalytics> in app/layout.tsx;
 * the Ads destination is registered there with gtag('config', 'AW-17613712674').
 */

const ADS_ID = "AW-17613712674";

/** "Annonce Appel Direct" – fired when a visitor taps a phone link. */
const CALL_CONVERSION_LABEL = "u0aECK3Psc8cEKLa785B";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Reports a direct-call conversion.
 *
 * Deliberately does not block navigation: gtag sends the hit with sendBeacon, so
 * the dialer opens even if the tag is slow, and the phone link keeps working when
 * gtag.js is blocked (an ad blocker would otherwise swallow the event_callback).
 */
export function reportCallConversion() {
  window.gtag?.("event", "conversion", {
    send_to: `${ADS_ID}/${CALL_CONVERSION_LABEL}`,
    value: 1.0,
    currency: "EUR",
  });
}
