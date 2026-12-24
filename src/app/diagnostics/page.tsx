import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, FileCheck2, Info, Microscope, ShieldAlert } from "lucide-react";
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
            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="space-y-4 text-base leading-relaxed text-body lg:col-span-7">
                {DIAGNOSTICS_CONTENT.overview.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                <p className="flex items-start gap-2.5 rounded-xl border border-border bg-light p-4 text-xs leading-relaxed text-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                  <span>{DIAGNOSTICS_CONTENT.overview.regulatoryNote}</span>
                </p>
              </div>
              <div className="lg:col-span-5">
                <ul className="space-y-4" role="list">
                  {DIAGNOSTICS_CONTENT.overview.highlights.map((item) => (
                    <li
                      key={item.title}
                      className="rounded-xl border border-border bg-light p-5"
                    >
                      <h3 className="font-heading text-base font-bold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {item.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Oncology Product Categories */}
      <section className="bg-light py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={DIAGNOSTICS_CONTENT.categories.eyebrow}
              heading={DIAGNOSTICS_CONTENT.categories.heading}
              description={DIAGNOSTICS_CONTENT.categories.intro}
            />
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2">
            {DIAGNOSTICS_CONTENT.categories.items.map((cat) => (
              <StaggerItem key={cat.id}>
                <article className="hedexco-card-hover flex h-full flex-col justify-between rounded-2xl border border-border bg-white p-7 shadow-2xs hover:border-teal/50 hover:shadow-md">
                  <div>
                    <span className="hedexco-pill">{cat.badge}</span>
                    <h3 className="mt-4 font-heading text-xl font-bold leading-snug text-navy">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">
                      {cat.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-border pt-5" role="list">
                      {cat.focusPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 rounded-lg bg-light px-3.5 py-2.5 text-xs text-muted">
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

          <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2">
            {DIAGNOSTICS_CONTENT.resources.items.map((res) => {
              const Icon =
                RESOURCE_ICONS[res.id as keyof typeof RESOURCE_ICONS] ?? BookOpen;
              return (
                <StaggerItem key={res.id}>
                  <article className="hedexco-card-hover flex h-full flex-col justify-between rounded-2xl border border-border bg-light p-6 hover:border-teal/50">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">
                          {res.category}
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-navy ring-1 ring-border"
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                      </div>
                      <h3 className="mt-3 font-heading text-lg font-bold text-navy">
                        {res.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {res.description}
                      </p>
                    </div>
                    <p className="mt-5 border-t border-border pt-3.5 text-xs font-semibold text-navy">
                      Status: <span className="font-normal text-muted">{res.status}</span>
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <ScrollReveal className="mt-8 flex items-start gap-3 rounded-xl border border-teal/30 bg-[#eef8f9] p-5 text-sm text-navy">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-teal-dark" aria-hidden="true" />
            <p className="leading-relaxed">
              <strong>Regulatory &amp; Intended-Use Governance:</strong>{" "}
              {DIAGNOSTICS_CONTENT.resources.disclaimerBanner}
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
