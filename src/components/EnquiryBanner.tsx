import { ArrowDownRight } from "lucide-react";
import { ScrollReveal } from "@/components/MotionPrimitives";

interface EnquiryBannerProps {
  eyebrow: string;
  heading: string;
  description: string;
  buttonLabel: string;
}

export function EnquiryBanner({
  eyebrow,
  heading,
  description,
  buttonLabel,
}: EnquiryBannerProps) {
  return (
    <section className="on-dark hedexco-hero py-16 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <ScrollReveal className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-white/15 bg-white/[0.04] p-8 backdrop-blur-xs sm:p-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-soft">
              {eyebrow}
            </p>
            <h2 className="mt-2.5 font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#d4e5ed]">
              {description}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-teal-dark px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-teal"
          >
            <span>{buttonLabel}</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
