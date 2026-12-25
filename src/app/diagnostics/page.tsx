import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, Building2, Check, FileCheck2, Info, Microscope, ShieldAlert } from "lucide-react";
import { DIAGNOSTICS_CONTENT } from "@/data/diagnostics";
import {
  HeroEntrance,
  HeroItem,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { SectionHeading } from "@/components/SectionHeading";
import { EnquiryBanner } from "@/components/EnquiryBanner";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: DIAGNOSTICS_CONTENT.seo.title,
  description: DIAGNOSTICS_CONTENT.seo.description,
};

const RESOURCE_ICONS = {
  publications: BookOpen,
  "technical-docs": FileCheck2,
  "lab-workflow": Microscope,
  education: Info,
} as const;

const HIGHLIGHT_ICONS = [Building2, Microscope, FileCheck2] as const;

export default function DiagnosticsPage() {
  return (
    <main id="main-content" className="flex-1">
      {/* Biomorphic Oceanic Hero with bespoke Molecular Oncology lab photography */}
      <section className="on-dark hedexco-hero relative overflow-hidden pb-24 pt-14 sm:pb-28 sm:pt-16 lg:pb-32 lg:pt-20">
        <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <HeroEntrance className="lg:col-span-7">
              <HeroItem>
                <Link
                  href="/"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#b9dce4] transition-colors hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>All Practices</span>
                </Link>
              </HeroItem>
              <HeroItem>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-cyan-soft">
                  {DIAGNOSTICS_CONTENT.hero.eyebrow}
                </p>
              </HeroItem>
              <HeroItem>
                <h1 className="mt-3 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-[44px]">
                  {DIAGNOSTICS_CONTENT.hero.heading}
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-5 text-base leading-relaxed text-[#d9e8ed] sm:text-lg">
                  {DIAGNOSTICS_CONTENT.hero.lead}
                </p>
              </HeroItem>
              <HeroItem>
                <div className="mt-7 flex flex-wrap gap-2">
                  {DIAGNOSTICS_CONTENT.hero.pills.map((pill) => (
                    <span key={pill} className="hedexco-pill-dark">
                      {pill}
                    </span>
                  ))}
                </div>
              </HeroItem>
            </HeroEntrance>

            <HeroEntrance className="lg:col-span-5">
              <HeroItem>
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[32px] border border-cyan-soft/35 bg-navy shadow-[0_28px_60px_-14px_rgba(3,12,24,0.5)]">
                  <Image
                    src="/images/practice-diagnostics.png"
                    alt="Molecular oncology diagnostics laboratory precision assay preparation"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </HeroItem>
            </HeroEntrance>
          </div>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 1440 88"
          preserveAspectRatio="none"
          className="pointer-events-none absolute -bottom-px left-0 h-14 w-full sm:h-16"
        >
          <path d="M0 48C320 6 580 88 920 38C1180 0 1320 44 1440 24V88H0V48Z" fill="#ffffff" />
        </svg>
      </section>

      {/* Overview */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={DIAGNOSTICS_CONTENT.overview.eyebrow}
              heading={DIAGNOSTICS_CONTENT.overview.heading}
            />
            <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left: Editorial overview narrative + crisp key facts + regulatory callout */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                <div className="space-y-5">
                  <p className="max-w-[62ch] border-l-[3px] border-teal/70 pl-5 text-[17.5px] leading-[1.72] text-navy">
                    {DIAGNOSTICS_CONTENT.overview.paragraphs[0]}
                  </p>
                  {DIAGNOSTICS_CONTENT.overview.paragraphs.slice(1).map((para) => (
                    <p
                      key={para}
                      className="max-w-[62ch] pl-[23px] text-[15.5px] leading-[1.72] text-[#3a4f61]"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="space-y-4">
                  <dl className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-alabaster/80 p-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-border">
                    <div className="sm:px-4 first:sm:pl-2">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">
                        Partner
                      </dt>
                      <dd className="mt-1 font-heading text-[15px] font-semibold text-navy">
                        Eurobio Scientific GmbH
                      </dd>
                    </div>
                    <div className="sm:px-4">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">
                        Territory
                      </dt>
                      <dd className="mt-1 font-heading text-[15px] font-semibold text-navy">
                        Exclusive • India
                      </dd>
                    </div>
                    <div className="sm:px-4 last:sm:pr-2">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">
                        Focus
                      </dt>
                      <dd className="mt-1 font-heading text-[15px] font-semibold text-navy">
                        Molecular Oncology
                      </dd>
                    </div>
                  </dl>

                  <div className="flex items-start gap-3 rounded-r-xl border border-border/70 border-l-[3px] border-l-teal/65 bg-seafoam/75 px-4 py-3.5 text-xs leading-relaxed text-[#425869]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                    <span>{DIAGNOSTICS_CONTENT.overview.regulatoryNote}</span>
                  </div>
                </div>
              </div>

              {/* Right: Cohesive single-panel pillars list matching lower card accents */}
              <div className="flex flex-col lg:col-span-5">
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border border-t-[3px] border-t-teal/80 bg-white bio-shadow">
                  <div className="flex items-center justify-between border-b border-border/80 bg-seafoam/55 px-6 py-3.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">
                      Distribution Pillars
                    </span>
                    <span className="text-[11px] font-semibold text-muted">
                      01 — 0{DIAGNOSTICS_CONTENT.overview.highlights.length}
                    </span>
                  </div>
                  <ul className="flex flex-1 flex-col divide-y divide-border/75" role="list">
                    {DIAGNOSTICS_CONTENT.overview.highlights.map((item, idx) => {
                      const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                      return (
                        <li
                          key={item.title}
                          className="flex flex-1 items-start gap-4 px-6 py-5 transition-colors hover:bg-seafoam/35"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pill-bg text-teal-dark ring-1 ring-teal/15"
                          >
                            <Icon className="h-[18px] w-[18px]" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <h3 className="font-heading text-[16.5px] font-semibold leading-snug text-navy">
                                {item.title}
                              </h3>
                              <span
                                aria-hidden="true"
                                className="shrink-0 font-heading text-xs font-semibold text-teal-dark/55"
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                            </div>
                            <p className="mt-1.5 text-[14px] leading-relaxed text-[#3f5567]">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Oncology Product Categories */}
      <section className="bg-seafoam/70 py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={DIAGNOSTICS_CONTENT.categories.eyebrow}
              heading={DIAGNOSTICS_CONTENT.categories.heading}
              description={DIAGNOSTICS_CONTENT.categories.intro}
            />
          </ScrollReveal>

          <StaggerGrid className="mt-11 grid gap-6 md:grid-cols-2">
            {DIAGNOSTICS_CONTENT.categories.items.map((cat, idx) => (
              <StaggerItem key={cat.id}>
                <article className="hedexco-card-hover flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border border-t-[3px] border-t-teal/80 bg-white p-7 bio-shadow hover:border-teal/50 hover:border-t-teal">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="hedexco-pill">{cat.badge}</span>
                      <span
                        aria-hidden="true"
                        className="font-heading text-sm font-semibold text-teal-dark/55"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#3a4f61]">
                      {cat.summary}
                    </p>
                    <ul className="mt-5 space-y-3 border-t border-border/80 pt-5" role="list">
                      {cat.focusPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-[14px] leading-relaxed text-[#2c3f50]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pill-bg text-teal-dark"
                          >
                            <Check className="h-3 w-3 stroke-[2.75]" />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 rounded-r-lg border-l-2 border-teal/50 bg-alabaster px-3.5 py-2.5 text-xs leading-relaxed text-muted">
                    {cat.clientConfirmation}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Supporting Resources */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={DIAGNOSTICS_CONTENT.resources.eyebrow}
              heading={DIAGNOSTICS_CONTENT.resources.heading}
              description={DIAGNOSTICS_CONTENT.resources.intro}
            />
          </ScrollReveal>

          <StaggerGrid className="mt-11 grid gap-6 sm:grid-cols-2">
            {DIAGNOSTICS_CONTENT.resources.items.map((res) => {
              const Icon =
                RESOURCE_ICONS[res.id as keyof typeof RESOURCE_ICONS] ?? BookOpen;
              return (
                <StaggerItem key={res.id}>
                  <article className="hedexco-card-hover flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-7 bio-shadow hover:border-teal/45">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="inline-flex items-center rounded-full bg-seafoam px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">
                          {res.category}
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pill-bg text-teal-dark ring-1 ring-teal/15"
                        >
                          <Icon className="h-[18px] w-[18px]" />
                        </span>
                      </div>
                      <h3 className="mt-4 font-heading text-[19px] font-semibold leading-[1.32] tracking-[-0.01em] text-navy">
                        {res.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#3a4f61]">
                        {res.description}
                      </p>
                    </div>
                    <p className="mt-6 flex items-center gap-2 border-t border-border/80 pt-4 text-xs font-semibold text-navy">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                      />
                      <span>Status:</span>
                      <span className="font-medium text-muted">{res.status}</span>
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <ScrollReveal className="mt-9 flex items-start gap-3.5 rounded-r-2xl border border-border border-l-[3px] border-l-teal bg-seafoam/80 p-5 text-[14px] text-navy">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong className="font-semibold">Regulatory &amp; Intended-Use Governance:</strong>{" "}
              <span className="text-[#2e4355]">{DIAGNOSTICS_CONTENT.resources.disclaimerBanner}</span>
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Enquiry CTA & Validated Form */}
      <EnquiryBanner
        eyebrow={DIAGNOSTICS_CONTENT.cta.eyebrow}
        heading={DIAGNOSTICS_CONTENT.cta.heading}
        description={DIAGNOSTICS_CONTENT.cta.description}
        buttonLabel={DIAGNOSTICS_CONTENT.cta.buttonLabel}
      />
      <ContactSection
        defaultInterest="Oncology Diagnostics (Eurobio Scientific GmbH – India)"
        sourcePage="/diagnostics"
        heading="Oncology Diagnostics Enquiry"
        intro="Contact HEDEXCO™ regarding Eurobio Scientific GmbH oncology diagnostic distribution, laboratory onboarding, or approved technical documentation in India."
      />
    </main>
  );
}
