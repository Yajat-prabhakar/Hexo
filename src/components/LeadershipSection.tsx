"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LEADERSHIP_PROFILES, type LeaderProfile } from "@/data/leadership";
import { LeaderModal } from "@/components/LeaderModal";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LeadershipSection() {
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div id="leadership" className="mt-12 pt-2 sm:mt-16 sm:pt-4">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-teal-dark sm:text-xs">
          LEADERSHIP &amp; ADVISORY BOARD
        </p>
        <h3 className="mt-2 font-heading text-[26px] font-semibold leading-tight tracking-tight text-navy sm:text-[34px]">
          Multidisciplinary leadership team
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-muted sm:mt-3 sm:text-base">
          Select any leader to view their biography, key expertise, and advisory focus.
        </p>
      </div>

      {/* Responsive leader cards:
          - Mobile (< sm): compact horizontal list cards (~84px tall) so multiple leaders fit on one screen cleanly
          - Tablet (sm/md): 2-column centered portrait cards
          - Desktop (lg): 3-column centered portrait cards */}
      <ul
        role="list"
        className="mt-7 flex flex-wrap justify-center gap-3 sm:mt-12 sm:gap-7"
      >
        {LEADERSHIP_PROFILES.map((leader, index) => (
          <motion.li
            key={leader.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.4, delay: (index % 3) * 0.06, ease: EASE_OUT }}
            className="flex w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-18.67px)]"
          >
            <button
              type="button"
              onClick={() => setSelectedLeader(leader)}
              aria-haspopup="dialog"
              className="group flex w-full flex-row items-center gap-4 overflow-hidden rounded-2xl border border-border bg-white p-3.5 text-left bio-shadow transition-[transform,box-shadow,border-color] duration-300 hover:border-teal/60 hover:bio-shadow-hover sm:flex-col sm:items-stretch sm:gap-0 sm:rounded-[28px] sm:p-0 motion-safe:sm:hover:-translate-y-1.5"
            >
              {/* Mobile: compact square avatar; Tablet/Desktop: large portrait media header with wave crest */}
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-navy via-[#0a3c52] to-teal sm:h-auto sm:w-full sm:aspect-[4/4.25] sm:rounded-none">
                {/* Subtle biomorphic/molecular pattern (desktop/tablet portrait header) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 425"
                  preserveAspectRatio="xMidYMid slice"
                  className="pointer-events-none hidden h-full w-full opacity-40 transition-transform duration-500 ease-out sm:block sm:absolute sm:inset-0 motion-safe:group-hover:scale-[1.05]"
                >
                  <circle
                    cx="315"
                    cy="85"
                    r="115"
                    fill="none"
                    stroke="#64D6DC"
                    strokeOpacity="0.32"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="315"
                    cy="85"
                    r="72"
                    fill="none"
                    stroke="#26C7D9"
                    strokeOpacity="0.38"
                    strokeDasharray="4 6"
                    strokeWidth="1.2"
                  />
                  <circle cx="84" cy="310" r="88" fill="#26C7D9" fillOpacity="0.14" />
                  <path
                    d="M-10 340C95 275 215 385 415 300"
                    fill="none"
                    stroke="#64D6DC"
                    strokeOpacity="0.32"
                    strokeWidth="1.4"
                  />
                </svg>

                {/* Approved photo (when available) or refined portrait monogram initials */}
                {leader.photoUrl ? (
                  <Image
                    src={leader.photoUrl}
                    alt={leader.photoAlt}
                    fill
                    sizes="(max-width: 640px) 56px, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center sm:flex-col sm:p-6 transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.05]">
                    <div
                      aria-hidden="true"
                      className="flex h-full w-full items-center justify-center sm:h-36 sm:w-36 sm:rounded-[32px] sm:border sm:border-cyan-soft/45 sm:bg-white/10 sm:shadow-[0_18px_42px_rgba(4,20,38,0.34)] sm:backdrop-blur-md"
                    >
                      <span className="font-heading text-lg font-semibold tracking-tight text-white sm:text-5xl">
                        {leader.initials}
                      </span>
                    </div>
                  </div>
                )}

                {/* Smooth biomorphic wave crest into the white card body (tablet/desktop only) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 44"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-px left-0 hidden h-9 w-full sm:block"
                >
                  <path
                    d="M0 24C115 0 275 44 420 14V44H0V24Z"
                    fill="#ffffff"
                  />
                </svg>
              </div>

              {/* Card content: compact horizontal row on mobile, stacked footer on sm+ */}
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 sm:flex-col sm:items-stretch sm:justify-between sm:px-7 sm:pb-7 sm:pt-3">
                <div className="min-w-0">
                  <h4 className="font-heading text-[16.5px] font-semibold leading-snug text-navy transition-colors group-hover:text-teal-dark sm:text-[22px]">
                    {leader.name}
                  </h4>
                  <p className="mt-0.5 text-[13px] font-medium leading-snug text-muted sm:mt-1.5 sm:text-sm">
                    {leader.designation}
                  </p>
                </div>

                <div className="flex shrink-0 items-center justify-between sm:mt-6 sm:border-t sm:border-border sm:pt-4 text-xs font-bold uppercase tracking-[0.12em] text-teal-dark">
                  <span className="hidden sm:inline">View Profile</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-seafoam text-navy transition-colors group-hover:bg-navy group-hover:text-cyan sm:h-8 sm:w-8"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </button>
          </motion.li>
        ))}
      </ul>

      {/* Accessible native <dialog> profile modal */}
      <LeaderModal
        leader={selectedLeader}
        onClose={() => setSelectedLeader(null)}
      />
    </div>
  );
}
