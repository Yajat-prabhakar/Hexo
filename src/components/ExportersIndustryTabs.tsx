"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Cpu, FlaskConical, Radio, Sparkles } from "lucide-react";
import type { ExporterIndustry } from "@/data/exporters";

interface ExportersIndustryTabsProps {
  industries: readonly ExporterIndustry[];
}

const ICONS = {
  "electrical-machinery": Cpu,
  "telecom-instruments": Radio,
  "pharma-chemicals-medtech": FlaskConical,
  "handicrafts-apparel-textiles": Sparkles,
} as const;

export function ExportersIndustryTabs({ industries }: ExportersIndustryTabsProps) {
  const uid = useId();
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Sync selection when browser Find-in-Page matches hidden="until-found" panel content
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    panelRefs.current.forEach((panel, index) => {
      if (!panel) return;
      const onBeforeMatch = () => {
        setSelectedIndex(index);
      };
      panel.addEventListener("beforematch", onBeforeMatch);
      cleanups.push(() => panel.removeEventListener("beforematch", onBeforeMatch));
    });

    return () => cleanups.forEach((fn) => fn());
  }, [industries.length]);

  const selectTab = (index: number, shouldFocus = false) => {
    const normalized = (index + industries.length) % industries.length;
    setSelectedIndex(normalized);
    const targetTab = tabRefs.current[normalized];
    if (targetTab) {
      if (shouldFocus) targetTab.focus();
      targetTab.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowRight":
        event.preventDefault();
        selectTab(index + 1, true);
        break;
      case "ArrowLeft":
        event.preventDefault();
        selectTab(index - 1, true);
        break;
      case "Home":
        event.preventDefault();
        selectTab(0, true);
        break;
      case "End":
        event.preventDefault();
        selectTab(industries.length - 1, true);
        break;
      default:
        break;
    }
  };

  return (
    <div className="mt-7 sm:mt-10">
      {/* Subtle swipe hint on mobile since sector names scroll horizontally */}
      <p className="mb-2 text-[11px] font-medium text-muted md:hidden">
        Swipe sideways to explore all sectors →
      </p>
      {/* Single-row scrollable tablist with scroll-driven edge fade */}
      <div className="border-b border-border">
        <div
          role="tablist"
          aria-label="Key industries we serve"
          className="hedexco-tablist-scroller gap-1"
        >
          {industries.map((industry, index) => {
            const isSelected = index === selectedIndex;
            const Icon =
              ICONS[industry.id as keyof typeof ICONS] ?? Cpu;
            const tabId = `${uid}-tab-${industry.id}`;

            return (
              <button
                key={industry.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(index, false)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`hedexco-tab inline-flex items-center gap-1.5 rounded-t-lg px-3 py-3.5 text-[13px] transition-colors xl:px-3.5 ${
                  isSelected
                    ? "bg-light/70 font-semibold text-navy"
                    : "font-medium text-muted hover:bg-light/40 hover:text-navy"
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isSelected ? "text-teal-dark" : "text-muted"
                  }`}
                  aria-hidden="true"
                />
                <span>{industry.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab panels stacked cleanly in one grid cell; styling lives on inner child wrapper so hidden="until-found" leaves zero empty padding strips */}
      <div className="mt-6 grid">
        {industries.map((industry, index) => {
          const isSelected = index === selectedIndex;
          const tabId = `${uid}-tab-${industry.id}`;
          const Icon =
            ICONS[industry.id as keyof typeof ICONS] ?? Cpu;

          return (
            <div
              key={industry.id}
              ref={(el) => {
                panelRefs.current[index] = el;
              }}
              role="tabpanel"
              aria-labelledby={tabId}
              tabIndex={isSelected ? 0 : undefined}
              hidden={
                isSelected ? undefined : ("until-found" as unknown as boolean)
              }
              className="col-start-1 row-start-1"
            >
              <motion.div
                key={isSelected ? `active-${industry.id}` : `idle-${industry.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-border border-t-[3px] border-t-teal/80 bg-white p-5 bio-shadow sm:p-8"
              >
                <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-6">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pill-bg text-teal-dark ring-1 ring-teal/15 sm:h-11 sm:w-11">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3.5 font-heading text-xl font-semibold leading-snug tracking-[-0.01em] text-navy sm:mt-4 sm:text-2xl">
                      {industry.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] font-semibold text-teal-dark sm:text-sm">
                      {industry.tagline}
                    </p>
                    <p className="mt-3 text-[14.5px] leading-[1.68] text-[#3a4f61] sm:mt-4 sm:text-[15px] sm:leading-[1.72]">
                      {industry.overview}
                    </p>

                    {/* Representative Export Product Segments */}
                    <div className="mt-5 sm:mt-6">
                      <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                        Representative Export Product Segments
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3 sm:gap-2">
                        {industry.productSegments.map((segment) => (
                          <span key={segment} className="hedexco-pill">
                            {segment}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-4 sm:gap-5 lg:col-span-6">
                    <div className="rounded-2xl border border-border/80 bg-seafoam/70 p-4 sm:p-6">
                      <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-dark">
                        US LIAISONING &amp; BUSINESS DEVELOPMENT SCOPE
                      </p>
                      <ul className="mt-4 space-y-3.5" role="list">
                        {industry.liaisonFocus.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-3 text-[14px] leading-relaxed text-[#2c3f50]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-teal-dark ring-1 ring-teal/20"
                            >
                              <Check className="h-3 w-3 stroke-[2.75]" />
                            </span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="rounded-r-xl border-l-2 border-teal/55 bg-alabaster px-4 py-3.5 text-xs leading-relaxed text-muted">
                      <strong className="font-semibold text-navy">Compliance &amp; readiness note:</strong>{" "}
                      {industry.commercialReadiness}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
