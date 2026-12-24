import { ABOUT_CONTENT } from "@/data/site";
import { ScrollReveal } from "@/components/MotionPrimitives";
import { LeadershipSection } from "@/components/LeadershipSection";

export function AboutSection() {
  return (
    <section id="about" className="bg-seafoam py-20 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-6">
        {/* Prototype 02 rounded white About card */}
        <ScrollReveal>
          <div className="rounded-[32px] border border-border bg-white p-8 bio-shadow sm:p-11">
            <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-dark">
                  {ABOUT_CONTENT.eyebrow}
                </p>
                <h2 className="mt-2.5 font-heading text-3xl font-semibold leading-tight tracking-tight text-navy sm:text-[34px]">
                  Where clinical rigor meets human-centered execution
                </h2>
                <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-body">
                  {ABOUT_CONTENT.paragraphs.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-3.5" role="list">
                  {ABOUT_CONTENT.pillars.map((pillar) => (
                    <li
                      key={pillar.label}
                      className="rounded-[20px] bg-[#f4fafa] px-5 py-4"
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
