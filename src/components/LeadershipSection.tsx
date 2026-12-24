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
    <div id="leadership" className="mt-16 pt-4">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-dark">
          LEADERSHIP &amp; ADVISORY BOARD
        </p>
        <h3 className="mt-2 font-heading text-3xl font-semibold tracking-tight text-navy sm:text-[34px]">
          Multidisciplinary leadership team
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Select any leader to view their biography, key expertise, and advisory focus.
        </p>
      </div>

      {/* Centered portrait grid:
          - Desktop (lg): 3 per row -> Row 1 (3), Row 2 (3), Row 3 (1 centered, identical size)
          - Tablet (sm/md): 2 per row -> centered leftover 7th card
          - Mobile: 1 per row */}
      <ul
        role="list"
        className="mt-12 flex flex-wrap justify-center gap-7"
      >
        {LEADERSHIP_PROFILES.map((leader, index) => (
          <motion.li
            key={leader.id}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.44, delay: (index % 3) * 0.07, ease: EASE_OUT }}
            className="flex w-full sm:w-[calc(50%-14px)] lg:w-[calc(33.333%-18.67px)]"
          >
            <button
              type="button"
              onClick={() => setSelectedLeader(leader)}
              aria-haspopup="dialog"
              className="group flex w-full flex-col overflow-hidden rounded-[28px] border border-border bg-white text-left bio-shadow transition-[transform,box-shadow,border-color] duration-300 hover:border-teal/60 hover:bio-shadow-hover motion-safe:hover:-translate-y-1.5"
            >
              {/* Large portrait media header over branded navy-to-teal gradient with subtle pattern */}
              <div className="relative aspect-[4/4.25] w-full overflow-hidden bg-gradient-to-br from-navy via-[#0a3c52] to-teal">
                {/* Subtle biomorphic/molecular pattern */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 425"
                  preserveAspectRatio="xMidYMid slice"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-40 transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.05]"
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
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.05]"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.05]">
                    <div
                      aria-hidden="true"
                      className="flex h-36 w-36 items-center justify-center rounded-[32px] border border-cyan-soft/45 bg-white/10 shadow-[0_18px_42px_rgba(4,20,38,0.34)] backdrop-blur-md"
                    >
                      <span className="font-heading text-5xl font-semibold tracking-tight text-white">
                        {leader.initials}
                      </span>
                    </div>
                  </div>
                )}

                {/* Smooth biomorphic wave crest into the white card body */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 420 44"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-px left-0 h-9 w-full"
                >
                  <path
                    d="M0 24C115 0 275 44 420 14V44H0V24Z"
                    fill="#ffffff"
                  />
                </svg>
              </div>

              {/* Card footer: Name, Designation, and subtle Profile cue */}
              <div className="flex flex-1 flex-col justify-between px-7 pb-7 pt-3">
                <div>
                  <h4 className="font-heading text-xl font-semibold leading-snug text-navy transition-colors group-hover:text-teal-dark sm:text-[22px]">
                    {leader.name}
                  </h4>
                  <p className="mt-1.5 text-sm font-medium text-muted">
                    {leader.designation}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs font-bold uppercase tracking-[0.12em] text-teal-dark">
                  <span>View Profile</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-seafoam text-navy transition-colors group-hover:bg-navy group-hover:text-cyan"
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
