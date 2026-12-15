import type { Metadata } from "next";
import localFont from "next/font/local";
import ChatWidget from "@/components/chatbot/ChatWidget";
import ScrollProgressLine from "@/components/layout/ScrollProgressLine";
import CookieConsent from "@/components/consent/CookieConsent";
import "./globals.css";

// Fonts are self-hosted (from @fontsource, OFL-1.1) so builds don't depend on
// downloading them from Google Fonts.
const display = localFont({
  variable: "--font-display",
  src: [
    { path: "./fonts/space-grotesk-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/space-grotesk-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/space-grotesk-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
});

const dmSans = localFont({
  variable: "--font-body",
  src: [
    { path: "./fonts/dm-sans-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/dm-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dm-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NexOra Digital Studio",
  description: "Digital product studio for founders and businesses in the UK.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${dmSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-full flex-col overflow-x-hidden"
        suppressHydrationWarning
      >
        <ScrollProgressLine />
        {children}
        <ChatWidget />
        <CookieConsent />
      </body>
    </html>
  );
}
