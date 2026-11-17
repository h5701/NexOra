"use client";

import type { FocusEvent } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import CardTopLine from "@/components/ui/CardTopLine";
import type { LabsProject } from "@/lib/content/site-copy";

const EASE = [0.22, 1, 0.36, 1] as const;

type LabsProjectCardProps = {
  project: LabsProject;
  canHover: boolean;
  isActive: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onFocusIn: () => void;
  onBlurOut: () => void;
  onTap: () => void;
};

export default function LabsProjectCard({
  project,
  canHover,
  isActive,
  isDimmed,
  onHoverStart,
  onFocusIn,
  onBlurOut,
  onTap,
}: LabsProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const linkProps = project.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  const flexGrow = prefersReducedMotion || !canHover ? 1 : isActive ? 1.65 : isDimmed ? 0.72 : 1;
  const dur = (seconds: number) => (prefersReducedMotion ? 0 : seconds);

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      onBlurOut();
    }
  };

  return (
    <motion.div
      role="group"
      aria-label={project.name}
      tabIndex={0}
      className="group relative min-h-[340px] cursor-pointer overflow-hidden rounded-[20px] border border-[var(--d-border-bright)] bg-[var(--color-void)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] md:min-h-[420px]"
      animate={{ flexGrow }}
      transition={{ duration: dur(0.55), ease: EASE }}
      onMouseEnter={onHoverStart}
      onFocus={onFocusIn}
      onBlur={handleBlur}
      onClick={onTap}
    >
      <CardTopLine gradient="linear-gradient(90deg, var(--color-purple) 0%, var(--color-cyan) 100%)" />

      {/* Ambient brand glow — always present, a touch brighter once active. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-16 h-64 w-64 rounded-full blur-3xl"
        style={{ background: "var(--color-purple-glow)" }}
        initial={false}
        animate={{ opacity: isActive ? 0.9 : 0.45 }}
        transition={{ duration: dur(0.6), ease: EASE }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-12 h-64 w-64 rounded-full blur-3xl"
        style={{ background: "var(--color-cyan-glow)" }}
        initial={false}
        animate={{ opacity: isActive ? 0.7 : 0.3 }}
        transition={{ duration: dur(0.6), ease: EASE }}
      />

      {/* Project screenshot — a dim, desaturated ghost at rest; comes fully into*/}
      {/* focus and colour as the card becomes the active one. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        initial={false}
        animate={{
          opacity: isActive ? 1 : 0.22,
          scale: isActive ? 1 : 1.04,
          filter: isActive
            ? "grayscale(0) brightness(1) saturate(1)"
            : "grayscale(0.85) brightness(0.55) saturate(1.1)",
        }}
        transition={{ duration: dur(0.6), ease: EASE }}
      >
        <Image
          src={project.image.src}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover"
        />
      </motion.div>

      {/* Readability wash — settles into a stronger vignette once active. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        initial={false}
        animate={{
          background: isActive
            ? "linear-gradient(0deg, rgba(6,8,30,0.94) 0%, rgba(6,8,30,0.58) 46%, rgba(6,8,30,0.16) 100%)"
            : "linear-gradient(0deg, rgba(6,8,30,0.96) 0%, rgba(6,8,30,0.88) 55%, rgba(6,8,30,0.62) 100%)",
        }}
        transition={{ duration: dur(0.6), ease: EASE }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 mix-blend-overlay"
        style={{
          background:
            "linear-gradient(135deg, var(--color-purple-glow), transparent 60%)",
        }}
      />

      {/* Fine grid texture — restrained, futuristic backdrop detail. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-end p-6 md:p-7">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[rgba(255,255,255,0.22)] px-[10px] py-1 text-xs font-medium tracking-[0.07em] text-white/80 uppercase">
          <span
            className="h-[6px] w-[6px] shrink-0 rounded-full bg-[var(--color-cyan)]"
            aria-hidden="true"
          />
          {project.tag}
        </span>

        <motion.h3
          layout="position"
          className={`mt-4 font-[family-name:var(--font-display)] font-bold tracking-[-0.02em] text-white transition-[font-size] duration-300 ${
            isActive ? "text-2xl md:text-[1.75rem]" : "text-xl"
          }`}
        >
          {project.name}
        </motion.h3>

        {!isActive && (
          <p className="mt-2 max-w-[30ch] text-xs font-medium tracking-[0.08em] text-white/45 uppercase">
            {project.category}
          </p>
        )}

        <AnimatePresence initial={false}>
          {isActive && (
            <motion.div
              key="reveal"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: dur(0.35), ease: EASE }}
            >
              <p className="mt-2 max-w-[34ch] text-xs font-medium tracking-[0.08em] text-white/60 uppercase">
                {project.category}
              </p>
              <p className="mt-3 max-w-[38ch] text-sm font-light leading-body text-white/80">
                {project.description}
              </p>

              {project.comingSoon ? (
                <span className="mt-5 inline-flex w-fit items-center text-sm font-medium tracking-[0.04em] text-white/70 uppercase">
                  Coming soon
                </span>
              ) : (
                <a
                  href={project.href}
                  {...linkProps}
                  className="group/cta mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-white no-underline"
                >
                  Explore Project
                  <span
                    className="transition-transform duration-150 group-hover/cta:translate-x-1 group-hover/cta:-translate-y-0.5"
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Idle affordance — hints the card is interactive; yields to the CTA on reveal. */}
      <motion.span
        aria-hidden="true"
        className="absolute right-6 top-6 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(255,255,255,0.22)] text-sm text-white/70"
        initial={false}
        animate={{ opacity: isActive ? 0 : 1, scale: isActive ? 0.8 : 1 }}
        transition={{ duration: dur(0.3), ease: EASE }}
      >
        ↗
      </motion.span>
    </motion.div>
  );
}
