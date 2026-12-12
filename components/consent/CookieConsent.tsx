"use client";

import Link from "next/link";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  CONSENT_STORAGE_KEY,
  LINKEDIN_PARTNER_ID,
  META_PIXEL_ID,
  OPEN_CONSENT_EVENT,
  TRACKING_ENABLED,
  readConsent,
  type ConsentChoice,
} from "@/lib/tracking";

const metaPixelSnippet = (id: string) => `
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${id}');
fbq('track', 'PageView');
`;

const linkedInSnippet = (id: string) => `
window._linkedin_partner_id = "${id}";
window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
window._linkedin_data_partner_ids.push(window._linkedin_partner_id);
(function(l){if(!l){window.lintrk=function(a,b){window.lintrk.q.push([a,b])};
window.lintrk.q=[]}var s=document.getElementsByTagName("script")[0];
var b=document.createElement("script");b.type="text/javascript";b.async=true;
b.src="https://snap.licdn.com/li.lms-analytics/insight.min.js";
s.parentNode.insertBefore(b,s);})(window.lintrk);
`;

const SAFE_ID = /^\d+$/;
const CONSENT_CHANGED_EVENT = "nexora:cookie-consent-changed";

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

// Before hydration we don't know the choice yet: show nothing.
const getServerSnapshot = () => "unknown" as const;

export default function CookieConsent() {
  const stored = useSyncExternalStore(subscribe, readConsent, getServerSnapshot);
  const consent = stored === "unknown" ? null : stored;
  const [settingsOpen, setSettingsOpen] = useState(false);
  const bannerOpen = stored === null || settingsOpen;
  const pathname = usePathname();
  const firstPath = useRef(true);

  useEffect(() => {
    const reopen = () => setSettingsOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  // Count client-side route changes as page views for the Meta Pixel.
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (consent === "granted") window.fbq?.("track", "PageView");
  }, [pathname, consent]);

  if (!TRACKING_ENABLED) return null;

  const choose = (choice: ConsentChoice) => {
    const withdrew = consent === "granted" && choice === "denied";
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      /* storage blocked: banner will show again next visit */
    }
    setSettingsOpen(false);
    window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
    // Scripts already running can't be unloaded; reload so they stop.
    if (withdrew) window.location.reload();
  };

  const loadMeta = consent === "granted" && SAFE_ID.test(META_PIXEL_ID);
  const loadLinkedIn =
    consent === "granted" && SAFE_ID.test(LINKEDIN_PARTNER_ID);

  return (
    <>
      {loadMeta && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {metaPixelSnippet(META_PIXEL_ID)}
        </Script>
      )}
      {loadLinkedIn && (
        <Script id="linkedin-insight" strategy="afterInteractive">
          {linkedInSnippet(LINKEDIN_PARTNER_ID)}
        </Script>
      )}

      {bannerOpen && (
        <div
          role="dialog"
          aria-live="polite"
          aria-label="Cookie choices"
          className="surface-dark fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-[640px] rounded-[var(--radius-lg)] border border-[var(--color-border)] p-5 shadow-2xl md:inset-x-6 md:bottom-6 md:p-6"
          style={{ background: "var(--color-void-deep)" }}
        >
          <p className="text-sm font-light leading-body text-[var(--color-text-secondary)]">
            We use cookies from Meta and LinkedIn to measure visits and show
            our ads to people who have been here before. They only switch on if
            you accept. Read our{" "}
            <Link href="/cookies" className="underline hover:text-[var(--color-cyan)]">
              cookie policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => choose("granted")}
              className="btn-primary inline-flex flex-1 items-center justify-center border-0"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => choose("denied")}
              className="btn-primary inline-flex flex-1 items-center justify-center border-0"
            >
              Reject
            </button>
          </div>
        </div>
      )}
    </>
  );
}
