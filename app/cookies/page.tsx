import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DarkPageHero, { GradientHeroTitle } from "@/components/ui/DarkPageHero";
import CookieSettingsButton from "@/components/consent/CookieSettingsButton";
import { CONTACT_EMAIL, PAGE_CONTAINER_CLASS } from "@/lib/constants";
import { SECTION_TINT_CLASS } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Cookie policy — NexOra Digital Studio",
  description:
    "Which cookies the NexOra Digital Studio website uses, why, and how to change your choice.",
};

const headingClass = "mt-10 text-xl font-semibold text-[var(--color-text-primary)]";
const bodyClass = "mt-3 font-light leading-body text-[var(--color-text-secondary)]";

export default function CookiesPage() {
  return (
    <>
      <Navbar />
      <main>
        <DarkPageHero
          pill={
            <div className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              Cookie policy
            </div>
          }
          title={<GradientHeroTitle text="Cookies on this site" />}
          lead="What we use, why we use it, and how to change your mind."
        />
        <section className={`${SECTION_TINT_CLASS} py-16 md:py-24`}>
          <div className={`${PAGE_CONTAINER_CLASS} max-w-[760px]`}>
            <h2 className={headingClass} style={{ marginTop: 0 }}>
              Cookies that are always on
            </h2>
            <p className={bodyClass}>
              We save your cookie choice in your browser so we don&apos;t ask
              you again on every page. This is needed for the site to work and
              does not track you.
            </p>

            <h2 className={headingClass}>Cookies that need your OK</h2>
            <p className={bodyClass}>
              These only switch on if you press Accept on the cookie banner.
            </p>
            <ul className={`${bodyClass} list-disc pl-5`}>
              <li className="mt-2">
                <strong>Meta Pixel</strong> (Meta Platforms). Tells us how many
                people visit from Facebook and Instagram, and lets us show our
                ads to people who have visited this site before.
              </li>
              <li className="mt-2">
                <strong>LinkedIn Insight Tag</strong> (LinkedIn). Shows us
                general facts about visitors, such as industry and company
                size, and lets us show our LinkedIn ads to past visitors. We
                never see who you are.
              </li>
            </ul>
            <p className={bodyClass}>
              Meta and LinkedIn handle this data under their own privacy
              policies.
            </p>

            <h2 className={headingClass}>Changing your choice</h2>
            <p className={bodyClass}>
              You can change your choice at any time with the button below or
              the &quot;Cookie settings&quot; link at the bottom of every page.
              Clearing your browser data also resets it.
            </p>
            <div className="mt-4">
              <CookieSettingsButton className="btn-primary inline-flex items-center border-0" />
            </div>

            <h2 className={headingClass}>Questions</h2>
            <p className={bodyClass}>
              Email us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
