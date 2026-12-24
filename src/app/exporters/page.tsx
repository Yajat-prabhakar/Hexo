import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Info } from "lucide-react";
import { EXPORTERS_CONTENT } from "@/data/exporters";
import { ThemeBackground } from "@/components/ThemeBackgrounds";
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

export default function ExportersPage() {
  return (
    <main id="main-content" className="flex-1">
      {/* Themed Gradient Hero */}
      <section className="on-dark relative overflow-hidden bg-navy py-16 sm:py-20 lg:py-24">
        <div aria-hidden="true" className="absolute inset-0">
          <ThemeBackground
            theme="exporters"
            className="h-full w-full object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071b33]/95 via-[#071b33]/82 to-[#071b33]/55" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-6">
          <HeroEntrance className="max-w-3xl">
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
              <h1 className="mt-3 font-heading text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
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
        </div>
      </section>

      {/* Overview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow={EXPORTERS_CONTENT.overview.eyebrow}
              heading={EXPORTERS_CONTENT.overview.heading}
            />
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <div className="space-y-4 text-base leading-relaxed text-body lg:col-span-8">
                {EXPORTERS_CONTENT.overview.paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
              <div className="lg:col-span-4">
                <p className="flex h-full items-start gap-2.5 rounded-xl border border-border bg-light p-5 text-xs leading-relaxed text-muted">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                  <span>{EXPORTERS_CONTENT.overview.clientConfirmationNote}</span>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Key Industries We Serve (Accessible Interactive Tabs) */}
      <section className="bg-light py-20 sm:py-24">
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

          <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
            {EXPORTERS_CONTENT.services.items.map((service) => (
              <StaggerItem key={service.id}>
                <article className="hedexco-card-hover flex h-full flex-col rounded-2xl border border-border bg-light p-7 hover:border-teal/50">
                  <h3 className="font-heading text-xl font-bold leading-snug text-navy">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-6 space-y-2.5 border-t border-border pt-5" role="list">
                    {service.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-body"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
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

          <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPORTERS_CONTENT.howWeWork.steps.map((item) => (
              <StaggerItem key={item.step}>
                <article className="flex h-full flex-col rounded-2xl border border-white/12 bg-white/[0.04] p-6">
                  <span className="font-heading text-sm font-extrabold tracking-widest text-cyan-soft">
                    PHASE {item.step}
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
