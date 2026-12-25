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
    <section className="on-dark hedexco-hero py-12 sm:py-20">
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
        <ScrollReveal className="flex flex-col items-start justify-between gap-6 rounded-[24px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-xs sm:gap-8 sm:rounded-[32px] sm:p-11 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-cyan-soft sm:text-xs">
              {eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-[23px] font-semibold leading-tight text-white sm:mt-2.5 sm:text-3xl">
              {heading}
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#d4e5ed] sm:mt-3 sm:text-base">
              {description}
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-teal-dark px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-teal sm:w-auto sm:px-7 sm:py-3.5"
          >
            <span>{buttonLabel}</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
