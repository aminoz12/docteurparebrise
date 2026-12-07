/**
 * Google tags: GTM, GA4 and Google Ads, with Consent Mode v2.
 *
 * The consent default (denied) is set by CONSENT_DEFAULT_SCRIPT before any tag
 * loads. The cookie banner calls applyConsent() to update it.
 */

export const GTM_ID = "GTM-W9T6DT3J";
export const GA_ID = "G-824PBH7EQK";
export const ADS_ID = "AW-17613712674";

/** "Annonce Appel Direct" – fired when a visitor taps a phone link. */
const CALL_CONVERSION_LABEL = "u0aECK3Psc8cEKLa785B";
/**
 * Google Ads conversion label for a submitted callback / booking form.
 * Leave empty until the conversion action exists in Google Ads; the GA4
 * "generate_lead" event below is sent regardless.
 */
const LEAD_CONVERSION_LABEL = "";

export const CONSENT_STORAGE_KEY = "dpb-consent";
export type ConsentChoice = "granted" | "denied";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Inline script injected before any Google tag. Restores a stored choice,
 * otherwise defaults every consent type to "denied" (Consent Mode v2).
 */
export const CONSENT_DEFAULT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = window.gtag || gtag;
var stored = null;
try { stored = localStorage.getItem('${CONSENT_STORAGE_KEY}'); } catch (e) {}
var state = stored === 'granted' ? 'granted' : 'denied';
gtag('consent', 'default', {
  ad_storage: state,
  ad_user_data: state,
  ad_personalization: state,
  analytics_storage: state
});
gtag('js', new Date());
gtag('config', '${ADS_ID}');
`;

export function readStoredConsent(): ConsentChoice | null {
  try {
    const value = localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function applyConsent(choice: ConsentChoice) {
  try {
    localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    /* storage unavailable (private mode) – the choice still applies for this page */
  }
  window.gtag?.("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
    analytics_storage: choice,
  });
}

/**
 * Reports a direct-call conversion.
 *
 * Deliberately does not block navigation: gtag sends the hit with sendBeacon, so
 * the dialer opens even if the tag is slow, and the phone link keeps working when
 * gtag.js is blocked (an ad blocker would otherwise swallow the event_callback).
 */
/**
 * Reports a submitted lead form (hero callback card or booking form).
 * Sends the GA4 recommended "generate_lead" event, a GTM-friendly dataLayer
 * event, and the Google Ads conversion once its label is configured.
 */
export function reportLeadConversion(method: "callback" | "booking", service?: string) {
  window.dataLayer?.push({ event: "lead_form_submit", lead_method: method, lead_service: service });
  window.gtag?.("event", "generate_lead", {
    method,
    service,
    currency: "EUR",
    value: 1.0,
  });
  if (LEAD_CONVERSION_LABEL) {
    window.gtag?.("event", "conversion", {
      send_to: `${ADS_ID}/${LEAD_CONVERSION_LABEL}`,
      value: 1.0,
      currency: "EUR",
    });
  }
}

export function reportCallConversion() {
  window.gtag?.("event", "conversion", {
    send_to: `${ADS_ID}/${CALL_CONVERSION_LABEL}`,
    value: 1.0,
    currency: "EUR",
  });
}
