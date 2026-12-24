import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Info } from "lucide-react";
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
            <div className="mt-8 grid gap-10 lg:grid-cols-12">
              <div className="space-y-4 text-base leading-relaxed text-body lg:col-span-7">
                {HEOR_CONTENT.overview.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
                <p className="flex items-start gap-2.5 rounded-xl border border-border bg-light p-4 text-xs leading-relaxed text-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                  <span>{HEOR_CONTENT.overview.confirmationNote}</span>
                </p>
              </div>
              <div className="lg:col-span-5">
                <ul className="space-y-4" role="list">
                  {HEOR_CONTENT.overview.pillars.map((pillar) => (
                    <li
                      key={pillar.title}
                      className="rounded-xl border border-border bg-light p-5"
                    >
                      <h3 className="font-heading text-base font-bold text-navy">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {pillar.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-light py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={HEOR_CONTENT.services.eyebrow}
              heading={HEOR_CONTENT.services.heading}
              description={HEOR_CONTENT.services.intro}
            />
          </ScrollReveal>

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-2">
            {HEOR_CONTENT.services.items.map((service) => (
              <StaggerItem key={service.id}>
                <article className="hedexco-card-hover flex h-full flex-col rounded-2xl border border-border bg-white p-7 shadow-2xs hover:border-teal/50 hover:shadow-md">
                  <h3 className="font-heading text-xl font-bold leading-snug text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.summary}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-border pt-5" role="list">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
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

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HEOR_CONTENT.approach.steps.map((item) => (
              <StaggerItem key={item.step}>
                <article className="flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-6">
                  <span className="font-heading text-sm font-extrabold tracking-widest text-cyan-soft">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold leading-snug text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#cfe2ea]">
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

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {HEOR_CONTENT.valueDelivered.items.map((item) => (
              <StaggerItem key={item.title}>
                <article className="hedexco-card-hover flex h-full flex-col rounded-2xl border border-border bg-light p-7 hover:border-teal/50">
                  <span className="hedexco-pill self-start">{item.audience}</span>
                  <h3 className="mt-4 font-heading text-lg font-bold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <ScrollReveal className="mt-8 rounded-xl border border-border bg-light p-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-navy">
              Pending Client Confirmation
            </p>
            <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted" role="list">
              {HEOR_CONTENT.valueDelivered.clientNotes.map((note) => (
                <li key={note}>• {note}</li>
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
