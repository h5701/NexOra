"use client";

import { useEffect, useState } from "react";
import LabsProjectCard from "@/components/labs/LabsProjectCard";
import type { LabsProject } from "@/lib/content/site-copy";

export default function LabsProjectsGrid({
  projects,
}: {
  projects: LabsProject[];
}) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [canHover, setCanHover] = useState(() =>
    typeof window === "undefined"
      ? true
      : window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const handleChange = (event: MediaQueryListEvent) => setCanHover(event.matches);
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  return (
    <div
      className="flex flex-col gap-5 sm:flex-row"
      onMouseLeave={() => canHover && setActiveSlug(null)}
    >
      {projects.map((project) => (
        <LabsProjectCard
          key={project.slug}
          project={project}
          canHover={canHover}
          isActive={activeSlug === project.slug}
          isDimmed={activeSlug !== null && activeSlug !== project.slug}
          onHoverStart={() => canHover && setActiveSlug(project.slug)}
          onFocusIn={() => setActiveSlug(project.slug)}
          onBlurOut={() => setActiveSlug(null)}
          onTap={() => {
            if (canHover) return;
            setActiveSlug((current) =>
              current === project.slug ? null : project.slug
            );
          }}
        />
      ))}
    </div>
  );
}
