/**
 * Ad tracking (Meta Pixel + LinkedIn Insight Tag), loaded only after the
 * visitor accepts cookies. These IDs are public (they appear in the page
 * source on every site that uses them). Env vars can override them; set an
 * env var to "off" to disable that tag.
 */

const DEFAULT_META_PIXEL_ID = "2223025058637913"; // Meta dataset "NexOra Website Pixel"
const DEFAULT_LINKEDIN_PARTNER_ID = "10287978"; // LinkedIn ad account 539780090

function pickId(envValue: string | undefined, fallback: string) {
  if (envValue === "off") return "";
  return envValue || fallback;
}

export const META_PIXEL_ID = pickId(
  process.env.NEXT_PUBLIC_META_PIXEL_ID,
  DEFAULT_META_PIXEL_ID,
);
export const LINKEDIN_PARTNER_ID = pickId(
  process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID,
  DEFAULT_LINKEDIN_PARTNER_ID,
);

export const TRACKING_ENABLED = Boolean(META_PIXEL_ID || LINKEDIN_PARTNER_ID);

export const CONSENT_STORAGE_KEY = "nexora-cookie-consent";
export const OPEN_CONSENT_EVENT = "nexora:open-cookie-settings";

export type ConsentChoice = "granted" | "denied";

type Fbq = (...args: unknown[]) => void;

declare global {
  interface Window {
    fbq?: Fbq;
    lintrk?: (...args: unknown[]) => void;
  }
}

export function readConsent(): ConsentChoice | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}

/** Fire a "Lead" conversion (e.g. after the contact form is sent). No-op without consent. */
export function trackLead() {
  if (typeof window === "undefined" || readConsent() !== "granted") return;
  window.fbq?.("track", "Lead");
}
