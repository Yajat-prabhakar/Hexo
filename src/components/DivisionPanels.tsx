"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { DIVISION_PANELS, HOME_CONTENT } from "@/data/home";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function DivisionPanels() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="divisions-heading"
      className="bg-alabaster pb-14 pt-6 sm:pb-24 sm:pt-10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-dark sm:text-xs">
              {HOME_CONTENT.panelsEyebrow}
            </p>
            <h2
              id="divisions-heading"
              className="mt-1.5 font-heading text-[26px] font-semibold leading-tight tracking-tight text-navy sm:mt-2 sm:text-[34px]"
            >
              {HOME_CONTENT.panelsHeading}
            </h2>
          </div>
          <p className="text-xs font-medium text-muted sm:text-sm">{HOME_CONTENT.panelsNote}</p>
        </div>

        {/* Strictly 3 large primary links — Biomorphic rounded organic cards */}
        <ul
          aria-label="HEDEXCO practice areas"
          className="mt-6 grid gap-5 sm:mt-9 sm:gap-7 lg:grid-cols-3"
          role="list"
        >
          {DIVISION_PANELS.map((panel, index) => (
            <motion.li
              key={panel.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.48, delay: index * 0.08, ease: EASE_OUT }}
              className="flex"
            >
              <Link
                href={panel.href}
                style={{ backgroundColor: panel.cardTint }}
                className="group flex w-full flex-col overflow-hidden rounded-[22px] border border-border bio-shadow transition-[border-color,box-shadow,transform] duration-300 hover:border-teal/55 hover:bio-shadow-hover sm:rounded-[28px] motion-safe:sm:hover:-translate-y-1.5"
              >
                {/* Bespoke studio photography header with organic wave crest */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy">
                  <Image
                    src={panel.imageSrc}
                    alt={panel.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-navy/25"
                  />

                  {/* Top-left glass eyebrow pill */}
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-full border border-cyan-soft/45 bg-navy/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#cff6fa] backdrop-blur-xs sm:left-5 sm:top-5 sm:px-3 sm:py-1.5 sm:tracking-[0.14em]">
                    {panel.eyebrow}
                  </span>

                  {/* Organic wave mask transitioning photo seamlessly into card body */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 420 54"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-px left-0 h-8 w-full sm:h-11"
                  >
                    <path
                      d="M0 32C110 0 270 56 420 18V54H0V32Z"
                      fill={panel.cardTint}
                    />
                  </svg>
                </div>

                {/* Card content stack */}
                <div className="flex flex-1 flex-col justify-between px-5 pb-5 pt-2.5 sm:px-7 sm:pb-7 sm:pt-3">
                  <div>
                    <h3 className="font-heading text-[20px] font-semibold leading-snug tracking-tight text-navy sm:text-2xl">
                      {panel.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted sm:mt-3 sm:text-sm">
                      {panel.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                      {panel.tags.map((tag) => (
                        <span key={tag} className="hedexco-pill">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tactile pill CTA bar */}
                  <div className="mt-5 flex items-center justify-between rounded-full bg-navy px-4 py-2.5 text-[13px] font-bold text-white transition-colors duration-200 group-hover:bg-teal-dark sm:mt-7 sm:px-5 sm:py-3">
                    <span>{panel.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-cyan transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
