"use client";

import { useState } from "react";
import Image from "next/image";
import { PROJECTS, STUDIO_INFO, type ProjectCategory } from "@/data/mimar";

type FilterValue = "all" | ProjectCategory;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Projects" },
  { value: "residential", label: "Residential & Villas" },
  { value: "commercial", label: "Commercial & Studios" },
];

export function PortfolioGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const visibleProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section id="portfolio" className="border-t border-[#e4dfd6] py-7">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#85603b]">
            Sample Layout Preview
          </div>
          <h2 className="font-serif text-[28px] font-semibold leading-tight text-[#141413] sm:text-4xl">
            Portfolio Showcase Format
          </h2>
          <p className="mt-1 max-w-xl text-sm text-[#5c5953]">
            Sample layout cards showing how your real Bengaluru projects from
            Instagram can load instantaneously on mobile.
          </p>
        </div>
        <a
          href={STUDIO_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center rounded-full border border-[#e4dfd6] bg-white px-4 py-2 text-xs font-bold text-[#141413] transition-colors hover:border-[#141413]"
        >
          View Real Work on Instagram →
        </a>
      </div>

      <div
        className="mb-4 flex gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Filter projects"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter.value)}
              className={`cursor-pointer whitespace-nowrap rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                isActive
                  ? "border-[#141413] bg-[#141413] text-white"
                  : "border-[#e4dfd6] bg-white text-[#5c5953] hover:border-[#141413]"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="overflow-hidden rounded-[14px] border border-[#e4dfd6] bg-white transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="relative aspect-[16/10] w-full bg-[#e9e4db]">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 640px) 100vw, 480px"
                loading="lazy"
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <div className="mb-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#85603b]">
                {project.tag}
              </div>
              <h3 className="font-serif text-[22px] font-semibold leading-snug text-[#141413]">
                {project.title}
              </h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[#5c5953]">
                {project.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
