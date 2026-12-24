import type { Metadata } from "next";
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
      {/* Above-the-fold corporate gateway: compact title leading straight into the ONLY 3 primary links */}
      <section className="on-dark hedexco-hero relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(circle at 82% 16%, rgba(38, 199, 217, 0.34) 0%, transparent 42%), radial-gradient(circle at 12% 88%, rgba(7, 138, 140, 0.28) 0%, transparent 40%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6">
          <HeroEntrance className="max-w-3xl">
            <HeroItem>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-soft">
                {HOME_CONTENT.eyebrow}
              </p>
            </HeroItem>
            <HeroItem>
              <h1 className="mt-2.5 font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[46px]">
                {HOME_CONTENT.heading}
              </h1>
            </HeroItem>
            <HeroItem>
              <p className="mt-3.5 max-w-2xl text-base leading-relaxed text-[#d6e7ee] sm:text-[17px]">
                {HOME_CONTENT.subtitle}
              </p>
            </HeroItem>
          </HeroEntrance>

          {/* The sole 3 primary links on the Home page, immediately visible above the fold */}
          <div className="mt-9 sm:mt-11">
            <DivisionPanels />
          </div>
        </div>
      </section>

      {/* Shared corporate profile, leadership, and validated enquiry form */}
      <AboutSection />
      <ContactSection sourcePage="/" />
    </main>
  );
}
