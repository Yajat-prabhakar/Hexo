import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Compass, Handshake, Info, Megaphone } from "lucide-react";
import { EXPORTERS_CONTENT } from "@/data/exporters";
import {
  HeroEntrance,
  HeroItem,
  ScrollReveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/MotionPrimitives";
import { SectionHeading } from "@/components/SectionHeading";
import { ExportersIndustryTabs } from "@/components/ExportersIndustryTabs";
import { EnquiryBanner } from "@/components/EnquiryBanner";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: EXPORTERS_CONTENT.seo.title,
  description: EXPORTERS_CONTENT.seo.description,
};

const SERVICE_ICONS = {
  liaisoning: Handshake,
  "business-development": Compass,
  marketing: Megaphone,
} as const;

export default function ExportersPage() {
  return (
    <main id="main-content" className="flex-1">
      {/* Biomorphic Oceanic Hero with bespoke Global Trade visual */}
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
                  {EXPORTERS_CONTENT.hero.eyebrow}
                </p>
              </HeroItem>
              <HeroItem>
                <h1 className="mt-3 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-[44px]">
                  {EXPORTERS_CONTENT.hero.heading}
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-5 text-base leading-relaxed text-[#d9e8ed] sm:text-lg">
                  {EXPORTERS_CONTENT.hero.lead}
                </p>
              </HeroItem>
              <HeroItem>
                <div className="mt-7 flex flex-wrap gap-2">
                  {EXPORTERS_CONTENT.hero.pills.map((pill) => (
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
                    src="/images/practice-exporters.png"
                    alt="International trade logistics corridor and precision industrial architecture at twilight"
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
              eyebrow={EXPORTERS_CONTENT.overview.eyebrow}
              heading={EXPORTERS_CONTENT.overview.heading}
            />
            <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="space-y-4 lg:col-span-8">
                {EXPORTERS_CONTENT.overview.paragraphs.map((para, idx) => (
                  <p
                    key={para}
                    className={
                      idx === 0
                        ? "max-w-[66ch] text-[17px] leading-[1.72] text-navy/90"
                        : "max-w-[66ch] text-[15.5px] leading-[1.72] text-[#3a4f61]"
                    }
                  >
                    {para}
                  </p>
                ))}
              </div>
              <div className="lg:col-span-4">
                <div className="rounded-r-2xl border border-border border-l-[3px] border-l-teal bg-seafoam/80 p-5">
                  <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-dark">
                    <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Engagement Scope Note</span>
                  </p>
                  <p className="mt-2.5 text-[13px] leading-relaxed text-[#3f5567]">
                    {EXPORTERS_CONTENT.overview.clientConfirmationNote}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Key Industries We Serve (Accessible Interactive Tabs) */}
      <section className="bg-seafoam/70 py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={EXPORTERS_CONTENT.industries.eyebrow}
              heading={EXPORTERS_CONTENT.industries.heading}
              description={EXPORTERS_CONTENT.industries.intro}
            />
            <ExportersIndustryTabs industries={EXPORTERS_CONTENT.industries.items} />
          </ScrollReveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={EXPORTERS_CONTENT.services.eyebrow}
              heading={EXPORTERS_CONTENT.services.heading}
              description={EXPORTERS_CONTENT.services.intro}
            />
          </ScrollReveal>

          <StaggerGrid className="mt-11 grid gap-6 md:grid-cols-3">
            {EXPORTERS_CONTENT.services.items.map((service, idx) => {
              const Icon =
                SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Compass;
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
                    <h3 className="mt-4 font-heading text-[20px] font-semibold leading-[1.3] tracking-[-0.01em] text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.68] text-[#3a4f61]">
                      {service.description}
                    </p>
                    <ul className="mt-6 space-y-3 border-t border-border/80 pt-5" role="list">
                      {service.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-3 text-[14px] leading-relaxed text-[#2c3f50]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pill-bg text-teal-dark"
                          >
                            <Check className="h-3 w-3 stroke-[2.75]" />
                          </span>
                          <span>{cap}</span>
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

      {/* How We Work */}
      <section className="on-dark bg-navy py-20 text-white sm:py-24">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={EXPORTERS_CONTENT.howWeWork.eyebrow}
              heading={EXPORTERS_CONTENT.howWeWork.heading}
              description={EXPORTERS_CONTENT.howWeWork.intro}
              dark
            />
          </ScrollReveal>

          <StaggerGrid className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPORTERS_CONTENT.howWeWork.steps.map((item) => (
              <StaggerItem key={item.step}>
                <article className="flex h-full flex-col rounded-2xl border border-white/12 border-t-2 border-t-cyan-soft/55 bg-white/[0.04] p-6 transition-colors hover:border-cyan-soft/40 hover:bg-white/[0.07]">
                  <span className="inline-flex w-fit items-center rounded-full bg-cyan/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-soft">
                    Phase {item.step}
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

      {/* Enquiry CTA & Validated Form */}
      <EnquiryBanner
        eyebrow={EXPORTERS_CONTENT.cta.eyebrow}
        heading={EXPORTERS_CONTENT.cta.heading}
        description={EXPORTERS_CONTENT.cta.description}
        buttonLabel={EXPORTERS_CONTENT.cta.buttonLabel}
      />
      <ContactSection
        defaultInterest="Liaisoning & Business Development for Exporters to USA"
        sourcePage="/exporters"
        heading="US Market Exporter Enquiry"
        intro="Tell us about your export product category, target US buyer segment, and liaisoning goals."
      />
    </main>
  );
}
