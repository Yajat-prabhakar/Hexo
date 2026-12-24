"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DIVISION_PANELS } from "@/data/home";
import { ThemeBackground } from "@/components/ThemeBackgrounds";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function DivisionPanels() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <ul
      aria-label="HEDEXCO practice areas"
      className="grid gap-5 lg:grid-cols-3 lg:gap-6"
      role="list"
    >
      {DIVISION_PANELS.map((panel, index) => (
        <motion.li
          key={panel.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 + index * 0.08, ease: EASE_OUT }}
          className="flex"
        >
          <Link
            href={panel.href}
            className="on-dark group relative flex min-h-[390px] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-navy p-7 text-white shadow-[0_20px_50px_-18px_rgba(3,12,24,0.75)] transition-[border-color,box-shadow,transform] duration-300 hover:border-cyan/80 hover:shadow-[0_28px_60px_-14px_rgba(3,12,24,0.9)] motion-safe:hover:-translate-y-1 sm:min-h-[450px] sm:p-8"
          >
            {/* Industry-themed background in the HEDEXCO palette */}
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
              <ThemeBackground
                theme={panel.id}
                className="h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.06]"
              />
              {/* Scrim preserving graphic clarity at the top while ensuring WCAG AA+ legibility on copy */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#051427]/96 via-[#071b33]/74 to-[#071b33]/25 transition-opacity duration-300 group-hover:opacity-92" />
            </div>

            {/* Top row: industry theme badge & sequence index */}
            <div className="relative z-10 flex items-center justify-between gap-3">
              <span className="inline-flex items-center rounded-full border border-cyan-soft/45 bg-navy/70 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-soft backdrop-blur-xs">
                {panel.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="font-heading text-sm font-bold tracking-widest text-white/65"
              >
                {panel.index}
              </span>
            </div>

            {/* Content stack aligned to top, with CTA pinned to bottom */}
            <div className="relative z-10 mt-14 flex flex-1 flex-col">
              <h2 className="font-heading text-2xl font-bold leading-snug tracking-tight text-white sm:text-[26px]">
                {panel.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#d9eaf1] sm:text-[15px]">
                {panel.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {panel.tags.map((tag) => (
                  <span key={tag} className="hedexco-pill-dark">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-auto pt-6">
                <div className="flex items-center justify-between border-t border-white/15 pt-5 text-sm font-bold text-white">
                  <span className="transition-colors group-hover:text-cyan-soft">
                    {panel.ctaLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-all duration-300 group-hover:border-cyan group-hover:bg-teal group-hover:text-white motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
