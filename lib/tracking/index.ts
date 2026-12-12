/**
 * Ad tracking (Meta Pixel + LinkedIn Insight Tag), loaded only after the
 * visitor accepts cookies. IDs come from Vercel environment variables, so
 * nothing loads until they are set.
 */

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";
export const LINKEDIN_PARTNER_ID =
  process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID ?? "";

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
