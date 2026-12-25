import { ABOUT_CONTENT } from "@/data/site";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { LeadershipSection } from "@/components/LeadershipSection";

export function AboutSection() {
  return (
    <section id="about" className="bg-seafoam py-14 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Prototype 02 rounded white About card */}
        <ScrollReveal>
          <div className="rounded-[24px] border border-border bg-white p-5 bio-shadow sm:rounded-[32px] sm:p-11">
            <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-dark sm:text-xs">
                  {ABOUT_CONTENT.eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-[26px] font-semibold leading-tight tracking-tight text-navy sm:mt-2.5 sm:text-[34px]">
                  Where clinical rigor meets human-centered execution
                </h2>
                <div className="mt-4 space-y-3.5 text-[14.5px] leading-relaxed text-body sm:mt-5 sm:space-y-4 sm:text-[15px]">
                  {ABOUT_CONTENT.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-3 sm:space-y-3.5" role="list">
                  {ABOUT_CONTENT.pillars.map((pillar) => (
                    <li
                      key={pillar.label}
                      className="rounded-[16px] bg-[#f4fafa] px-4 py-3.5 sm:rounded-[20px] sm:px-5 sm:py-4"
                    >
                      <p className="text-sm font-bold text-navy">{pillar.label}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted sm:text-[13px]">
                        {pillar.detail}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Redesigned large portrait Leadership & Advisory Board + accessible Bio Modal */}
        <LeadershipSection />
      </div>
    </section>
  );
}
