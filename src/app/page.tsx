import type { Metadata } from "next";
import Image from "next/image";
import { HOME_CONTENT } from "@/data/home";
import { HeroEntrance, HeroItem } from "@/components/MotionPrimitives";
import { DivisionPanels } from "@/components/DivisionPanels";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "HEDEXCO™ | HEOR, Oncology Diagnostics & US Market Liaisoning",
  description:
    "Explore HEDEXCO™'s three specialized practices: Health Economics & Outcomes Research (HEOR), exclusive India distribution of Eurobio Scientific GmbH oncology diagnostics, and liaisoning & business development for exporters to USA.",
};

export default function HomePage() {
  return (
    <main id="main-content" className="flex-1">
      {/* Prototype 02 — Biomorphic Oceanic Hero (zero competing CTA buttons) */}
      <section className="on-dark hedexco-hero relative overflow-hidden pb-16 pt-9 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20">
        {/* Flowing multi-layer organic cellular wave backdrop */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 520"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full select-none"
        >
          <path
            d="M-40 370C220 270 420 460 730 385C1030 305 1210 185 1480 265V540H-40V370Z"
            fill="#26C7D9"
            fillOpacity="0.11"
          />
          <circle
            cx="1160"
            cy="115"
            r="195"
            fill="none"
            stroke="#64D6DC"
            strokeOpacity="0.16"
            strokeWidth="1.5"
          />
          <circle
            cx="1160"
            cy="115"
            r="130"
            fill="none"
            stroke="#26C7D9"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <circle cx="150" cy="135" r="110" fill="#26C7D9" fillOpacity="0.06" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="grid items-center gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-12">
            <HeroEntrance className="lg:col-span-7">
              <HeroItem>
                <span className="hedexco-pill-dark text-[10px] uppercase tracking-[0.14em] sm:text-[11px]">
                  {HOME_CONTENT.eyebrow}
                </span>
              </HeroItem>
              <HeroItem>
                <h1 className="mt-4 font-heading text-[30px] font-semibold leading-[1.15] tracking-tight text-white sm:mt-5 sm:text-5xl lg:text-[52px]">
                  {HOME_CONTENT.heading}
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-3.5 max-w-xl text-[15px] leading-relaxed text-[#d4e8ee] sm:mt-5 sm:text-[17px]">
                  {HOME_CONTENT.subtitle}
                </p>
              </HeroItem>
            </HeroEntrance>

            {/* Bespoke corporate architectural visual */}
            <HeroEntrance className="lg:col-span-5">
              <HeroItem>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[22px] border border-cyan-soft/35 bg-navy shadow-[0_28px_60px_-14px_rgba(3,12,24,0.55)] sm:aspect-[4/3] sm:rounded-[32px]">
                  <Image
                    src={HOME_CONTENT.heroImageSrc}
                    alt={HOME_CONTENT.heroImageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-navy/30 via-transparent to-teal/15"
                  />
                </div>
              </HeroItem>
            </HeroEntrance>
          </div>
        </div>

        {/* Smooth biomorphic wave transition into #f7faf9 alabaster */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-px left-0 h-10 w-full sm:h-20"
        >
          <path
            d="M0 54C280 8 530 98 860 44C1130 0 1295 48 1440 24V96H0V54Z"
            fill="#f7faf9"
          />
        </svg>
      </section>

      {/* Only 3 primary practice links, styled as Biomorphic wave-crested cards */}
      <DivisionPanels />

      {/* Shared About card + redesigned Leadership & Advisory Board portrait grid + Bio Modal */}
      <AboutSection />

      {/* Shared oceanic Contact card + structured server-validated enquiry form */}
      <ContactSection sourcePage="/" />
    </main>
  );
}
