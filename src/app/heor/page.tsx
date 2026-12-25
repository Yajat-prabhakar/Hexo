import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, BarChart3, Check, Database, FileSpreadsheet, Info, Landmark, Layers, MessageSquareText, ShieldCheck } from "lucide-react";
import { HEOR_CONTENT } from "@/data/heor";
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
  title: HEOR_CONTENT.seo.title,
  description: HEOR_CONTENT.seo.description,
};

const SERVICE_ICONS = {
  "health-economics": BarChart3,
  "outcomes-research": FileSpreadsheet,
  "real-world-evidence": Database,
  "value-based-healthcare": MessageSquareText,
} as const;

const PILLAR_ICONS = [ShieldCheck, Layers, Landmark] as const;

export default function HeorPage() {
  return (
    <main id="main-content" className="flex-1">
      {/* Biomorphic Oceanic Hero with bespoke HEOR studio visual */}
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
                  {HEOR_CONTENT.hero.eyebrow}
                </p>
              </HeroItem>
              <HeroItem>
                <h1 className="mt-3 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl">
                  {HEOR_CONTENT.hero.heading}
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-5 text-base leading-relaxed text-[#d9e8ed] sm:text-lg">
                  {HEOR_CONTENT.hero.lead}
                </p>
              </HeroItem>
              <HeroItem>
                <div className="mt-7 flex flex-wrap gap-2">
                  {HEOR_CONTENT.hero.pills.map((pill) => (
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
                    src="/images/practice-heor.png"
                    alt="Health economics and outcomes research analytics studio"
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
              eyebrow={HEOR_CONTENT.overview.eyebrow}
              heading={HEOR_CONTENT.overview.heading}
            />
            <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left: Editorial overview narrative + crisp key facts + confirmation callout */}
              <div className="flex flex-col justify-between gap-6 lg:col-span-7">
                <div className="space-y-5">
                  <p className="max-w-[62ch] border-l-[3px] border-teal/70 pl-5 text-[17.5px] leading-[1.72] text-navy">
                    {HEOR_CONTENT.overview.paragraphs[0]}
                  </p>
                  {HEOR_CONTENT.overview.paragraphs.slice(1).map((para) => (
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
                        Practice
                      </dt>
                      <dd className="mt-1 font-heading text-[15px] font-semibold text-navy">
                        HEOR &amp; Value Advisory
                      </dd>
                    </div>
                    <div className="sm:px-4">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">
                        Evidence
                      </dt>
                      <dd className="mt-1 font-heading text-[15px] font-semibold text-navy">
                        Trial to Real-World
                      </dd>
                    </div>
                    <div className="sm:px-4 last:sm:pr-2">
                      <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-teal-dark">
                        Audience
                      </dt>
                      <dd className="mt-1 font-heading text-[15px] font-semibold text-navy">
                        Payers &amp; Health Systems
                      </dd>
                    </div>
                  </dl>

                  <div className="flex items-start gap-3 rounded-r-xl border border-border/70 border-l-[3px] border-l-teal/65 bg-seafoam/75 px-4 py-3.5 text-xs leading-relaxed text-[#425869]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                    <span>{HEOR_CONTENT.overview.confirmationNote}</span>
                  </div>
                </div>
              </div>

              {/* Right: Cohesive single-panel pillars list matching lower card accents */}
              <div className="flex flex-col lg:col-span-5">
                <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border border-t-[3px] border-t-teal/80 bg-white bio-shadow">
                  <div className="flex items-center justify-between border-b border-border/80 bg-seafoam/55 px-6 py-3.5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">
                      Advisory Pillars
                    </span>
                    <span className="text-[11px] font-semibold text-muted">
                      01 — 0{HEOR_CONTENT.overview.pillars.length}
                    </span>
                  </div>
                  <ul className="flex flex-1 flex-col divide-y divide-border/75" role="list">
                    {HEOR_CONTENT.overview.pillars.map((pillar, idx) => {
                      const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                      return (
                        <li
                          key={pillar.title}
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
                                {pillar.title}
                              </h3>
                              <span
                                aria-hidden="true"
                                className="shrink-0 font-heading text-xs font-semibold text-teal-dark/55"
                              >
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                            </div>
                            <p className="mt-1.5 text-[14px] leading-relaxed text-[#3f5567]">
                              {pillar.detail}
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

      {/* Services */}
      <section className="bg-seafoam/70 py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={HEOR_CONTENT.services.eyebrow}
              heading={HEOR_CONTENT.services.heading}
              description={HEOR_CONTENT.services.intro}
            />
          </ScrollReveal>

          <StaggerGrid className="mt-11 grid gap-6 md:grid-cols-2">
            {HEOR_CONTENT.services.items.map((service, idx) => {
              const Icon =
                SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? BarChart3;
              return (
                <StaggerItem key={service.id}>
                  <article className="hedexco-card-hover flex h-full flex-col rounded-2xl border border-border border-t-[3px] border-t-teal/80 bg-white p-7 bio-shadow hover:border-teal/50 hover:border-t-teal">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-pill-bg text-teal-dark ring-1 ring-teal/15"
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span
                        aria-hidden="true"
                        className="font-heading text-sm font-semibold text-teal-dark/55"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-[21px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#3a4f61]">
                      {service.summary}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-border/80 pt-5" role="list">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-[14px] leading-relaxed text-[#2c3f50]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pill-bg text-teal-dark"
                          >
                            <Check className="h-3 w-3 stroke-[2.75]" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Approach */}
      <section className="on-dark bg-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={HEOR_CONTENT.approach.eyebrow}
              heading={HEOR_CONTENT.approach.heading}
              description={HEOR_CONTENT.approach.intro}
              dark
            />
          </ScrollReveal>

          <StaggerGrid className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HEOR_CONTENT.approach.steps.map((item) => (
              <StaggerItem key={item.step}>
                <article className="flex h-full flex-col rounded-2xl border border-white/12 border-t-2 border-t-cyan-soft/55 bg-white/[0.04] p-6 transition-colors hover:border-cyan-soft/40 hover:bg-white/[0.07]">
                  <span className="inline-flex w-fit items-center rounded-full bg-cyan/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-soft">
                    Step {item.step}
                  </span>
                  <h3 className="mt-4 font-heading text-[18px] font-semibold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.68] text-[#d6e7ee]">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Value Delivered */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={HEOR_CONTENT.valueDelivered.eyebrow}
              heading={HEOR_CONTENT.valueDelivered.heading}
              description={HEOR_CONTENT.valueDelivered.intro}
            />
          </ScrollReveal>

          <StaggerGrid className="mt-11 grid gap-6 md:grid-cols-3">
            {HEOR_CONTENT.valueDelivered.items.map((item, idx) => (
              <StaggerItem key={item.title}>
                <article className="hedexco-card-hover flex h-full flex-col rounded-2xl border border-border border-t-[3px] border-t-teal/80 bg-white p-7 bio-shadow hover:border-teal/50 hover:border-t-teal">
                  <div className="flex items-center justify-between gap-3">
                    <span className="hedexco-pill">{item.audience}</span>
                    <span
                      aria-hidden="true"
                      className="font-heading text-sm font-semibold text-teal-dark/55"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#3a4f61]">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <ScrollReveal className="mt-9 rounded-r-2xl border border-border border-l-[3px] border-l-teal bg-seafoam/80 p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">
              Pending Client Confirmation
            </p>
            <ul className="mt-2.5 space-y-2 text-[13px] leading-relaxed text-[#3f5567]" role="list">
              {HEOR_CONTENT.valueDelivered.clientNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal"
                  />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* Enquiry CTA & Validated Form */}
      <EnquiryBanner
        eyebrow={HEOR_CONTENT.cta.eyebrow}
        heading={HEOR_CONTENT.cta.heading}
        description={HEOR_CONTENT.cta.description}
        buttonLabel={HEOR_CONTENT.cta.buttonLabel}
      />
      <ContactSection
        defaultInterest="Health Economics & Outcomes Research (HEOR)"
        sourcePage="/heor"
        heading="HEOR Consulting Enquiry"
        intro="Share your evidence strategy, economic evaluation, or real-world evidence objectives to connect with HEDEXCO™'s advisory team."
      />
    </main>
  );
}
