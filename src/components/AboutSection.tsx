import { ABOUT_CONTENT, LEADERSHIP } from "@/data/site";
import { SectionHeading } from "@/components/SectionHeading";
import { ScrollReveal, StaggerGrid, StaggerItem } from "@/components/MotionPrimitives";

export function AboutSection() {
  return (
    <section id="about" className="bg-light py-20 sm:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-6">
        <ScrollReveal>
          <SectionHeading
            eyebrow={ABOUT_CONTENT.eyebrow}
            heading={ABOUT_CONTENT.heading}
          />
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-body lg:col-span-7">
              {ABOUT_CONTENT.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="lg:col-span-5">
              <ul className="space-y-3" role="list">
                {ABOUT_CONTENT.pillars.map((pillar) => (
                  <li
                    key={pillar.label}
                    className="rounded-xl border border-border bg-white p-4 shadow-2xs"
                  >
                    <p className="font-heading text-sm font-bold text-navy">
                      {pillar.label}
                    </p>
                    <p className="mt-1 text-sm text-muted">{pillar.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <div id="leadership" className="mt-16 border-t border-border pt-14">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-dark">
              LEADERSHIP &amp; ADVISORY BOARD
            </p>
            <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
              Multidisciplinary leadership team
            </h3>
          </ScrollReveal>

          <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LEADERSHIP.map((leader) => (
              <StaggerItem key={leader.name}>
                <article className="hedexco-card-hover flex h-full flex-col justify-between rounded-xl border border-border bg-white p-5 shadow-2xs hover:border-teal/50 hover:shadow-md">
                  <div className="flex items-center gap-3.5">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-navy to-teal text-xs font-bold tracking-wider text-white"
                    >
                      {leader.initials}
                    </span>
                    <div>
                      <h4 className="font-heading text-base font-bold leading-snug text-navy">
                        {leader.name}
                      </h4>
                      <p className="mt-0.5 text-sm font-medium text-muted">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
