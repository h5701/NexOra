import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import DarkPageHero, { GradientHeroTitle } from "@/components/ui/DarkPageHero";
import { CONTACT_EMAIL, PAGE_CONTAINER_CLASS } from "@/lib/constants";
import { SECTION_TINT_CLASS } from "@/lib/styles";

export const metadata: Metadata = {
  title: "Privacy policy — NexOra Digital Studio",
  description:
    "What personal data NexOra Digital Studio collects, why, who we share it with, and your rights.",
};

const headingClass = "mt-10 text-xl font-semibold text-[var(--color-text-primary)]";
const bodyClass = "mt-3 font-light leading-body text-[var(--color-text-secondary)]";
const listClass = `${bodyClass} list-disc pl-5`;

function Email() {
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="underline">
      {CONTACT_EMAIL}
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        <DarkPageHero
          pill={
            <div className="hero-pill">
              <span className="hero-pill-dot" aria-hidden="true" />
              Privacy policy
            </div>
          }
          title={<GradientHeroTitle text="Your data, in plain English" />}
          lead="What we collect, why we collect it, and what you can ask us to do with it. Last updated 15 December 2026."
        />
        <section className={`${SECTION_TINT_CLASS} py-16 md:py-24`}>
          <div className={`${PAGE_CONTAINER_CLASS} max-w-[760px]`}>
            <h2 className={headingClass} style={{ marginTop: 0 }}>
              Who we are
            </h2>
            <p className={bodyClass}>
              NexOra Digital Studio UK (&quot;NexOra&quot;, &quot;we&quot;) is a
              web, app and AI studio registered in Multan, Pakistan. Our team
              works from Lahore, Pakistan, and we look after clients from
              London, UK. We decide how your personal data is used, so we are
              the controller of it. For anything in this policy, email <Email />.
            </p>

            <h2 className={headingClass}>What we collect and why</h2>
            <ul className={listClass}>
              <li className="mt-2">
                <strong>When you contact us</strong> through the contact form
                or by email: your name, email, company (if you give it) and
                your message. We use it to reply and, if you want, to send you
                a quote. Lawful basis: our legitimate interest in answering
                you, or steps before a contract you ask for.
              </li>
              <li className="mt-2">
                <strong>When you book a call</strong> through Calendly: your
                name, email, the time you pick and anything you write in the
                booking form. We use it to hold the call. Lawful basis: steps
                before a contract you ask for.
              </li>
              <li className="mt-2">
                <strong>When you ask for our free website checklist</strong>{" "}
                through a Facebook or Instagram form: your name, email and the
                answers you give. We use it to send you the checklist and, only
                if you tick the box, one short follow-up email. Lawful basis:
                your consent, which you can take back at any time.
              </li>
              <li className="mt-2">
                <strong>When we contact businesses first</strong>: the business
                name, the public contact details of the business or its
                directors (from sources such as Companies House and the
                business&apos;s own website), and notes about its website. We
                use it to send one short message and at most one follow-up.
                Lawful basis: our legitimate interest in offering our services
                to businesses. You can object at any time and we will stop.
              </li>
              <li className="mt-2">
                <strong>When you are a client</strong>: contact details,
                project details and invoices. Lawful basis: our contract with
                you, and our legal duty to keep financial records.
              </li>
              <li className="mt-2">
                <strong>When you visit this website</strong>: if you press
                Accept on the cookie banner, Meta Pixel and LinkedIn Insight
                Tag collect information about your visit. See our{" "}
                <Link href="/cookies" className="underline">
                  cookie policy
                </Link>
                . Lawful basis: your consent.
              </li>
            </ul>
            <p className={bodyClass}>
              We never sell your data, and we do not use it to make automated
              decisions about you.
            </p>

            <h2 className={headingClass}>Who we share it with</h2>
            <p className={bodyClass}>
              Only with the services we use to run NexOra, and only what each
              one needs:
            </p>
            <ul className={listClass}>
              <li className="mt-2">IONOS (our email)</li>
              <li className="mt-2">Vercel (hosts this website)</li>
              <li className="mt-2">Resend (sends contact form messages to us)</li>
              <li className="mt-2">Calendly (call bookings)</li>
              <li className="mt-2">Meta and LinkedIn (ad forms and cookies, as above)</li>
            </ul>
            <p className={bodyClass}>
              We may also share data if the law requires it.
            </p>

            <h2 className={headingClass}>Where your data goes</h2>
            <p className={bodyClass}>
              Our team works in Pakistan, and some of the services above are
              based in the United States. This means your data may be handled
              outside the UK. When that happens, we rely on the safeguards the
              law allows, such as the UK Extension to the EU-US Data Privacy
              Framework or standard contract terms, and we only give our team
              access to what they need for your project.
            </p>

            <h2 className={headingClass}>How long we keep it</h2>
            <ul className={listClass}>
              <li className="mt-2">
                Enquiries and call bookings that don&apos;t become projects: up
                to 2 years.
              </li>
              <li className="mt-2">
                Businesses we contacted that didn&apos;t reply: up to 12
                months. If you ask us to stop, we keep only your email or
                business name on a do-not-contact list, so we never contact you
                again.
              </li>
              <li className="mt-2">Checklist requests: up to 12 months.</li>
              <li className="mt-2">
                Client records and invoices: 6 years after the project ends,
                for tax and accounting.
              </li>
            </ul>

            <h2 className={headingClass}>Your rights</h2>
            <p className={bodyClass}>
              You can ask us to show you the data we hold about you, correct
              it, delete it, limit how we use it, or send it to you in a
              common format. You can object to us using it, and you can stop
              any marketing at any time. If you gave consent, you can take it
              back. Email <Email /> and we will reply within one month.
            </p>
            <p className={bodyClass}>
              Something not right? Email us at <Email /> and we&apos;ll put it
              right. You also have the right to contact the UK Information
              Commissioner&apos;s Office (
              <a
                href="https://ico.org.uk/make-a-complaint/"
                className="underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                ico.org.uk
              </a>
              ).
            </p>

            <h2 className={headingClass}>Changes</h2>
            <p className={bodyClass}>
              If we change this policy, we will update the date at the top of
              this page.
            </p>
          </div>
        </section>
        <Footer />
      </main>
    </>
  );
}
