"use client";

import { TRACKING_ENABLED, openCookieSettings } from "@/lib/tracking";

export default function CookieSettingsButton({ className = "" }: { className?: string }) {
  if (!TRACKING_ENABLED) return null;
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}
