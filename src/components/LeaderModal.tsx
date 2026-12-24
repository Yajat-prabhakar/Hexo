"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, Info, X } from "lucide-react";
import type { LeaderProfile } from "@/data/leadership";

interface LeaderModalProps {
  leader: LeaderProfile | null;
  onClose: () => void;
}

export function LeaderModal({ leader, onClose }: LeaderModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();

  // Open/close native <dialog> via showModal() for built-in top-layer, inert page, focus containment, Esc, and focus return
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (leader) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [leader]);

  // Sync native close (Esc / closedby="any") with React state, plus Safari light-dismiss pointer fallback
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("close", handleClose);
    const hasNativeClosedBy = "closedBy" in HTMLDialogElement.prototype;
    if (!hasNativeClosedBy) {
      dialog.addEventListener("pointerdown", handlePointerDown);
      dialog.addEventListener("pointerup", handlePointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (!hasNativeClosedBy) {
        dialog.removeEventListener("pointerdown", handlePointerDown);
        dialog.removeEventListener("pointerup", handlePointerUp);
      }
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="hedexco-modal"
    >
      {leader && (
        <motion.div
          key={leader.id}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-h-[90dvh] flex-col overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_32px_80px_-16px_rgba(7,27,51,0.45)]"
        >
          {/* Scrollable modal body for small screens */}
          <div className="overflow-y-auto">
            {/* Top branded portrait hero — mirrors the card structure at larger scale */}
            <div className="on-dark relative overflow-hidden bg-gradient-to-br from-navy via-[#0a3c52] to-teal px-6 pb-12 pt-10 sm:px-8 sm:pb-14 sm:pt-12">
              {/* Subtle biomorphic cellular background pattern */}
              <svg
                aria-hidden="true"
                viewBox="0 0 640 320"
                preserveAspectRatio="xMidYMid slice"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
              >
                <circle cx="520" cy="70" r="120" fill="none" stroke="#64D6DC" strokeOpacity="0.35" strokeWidth="1.2" />
                <circle cx="520" cy="70" r="76" fill="none" stroke="#26C7D9" strokeOpacity="0.4" strokeDasharray="5 6" strokeWidth="1.2" />
                <circle cx="110" cy="240" r="95" fill="#26C7D9" fillOpacity="0.12" />
                <path
                  d="M-20 265C140 200 280 305 460 240C560 205 620 225 660 215"
                  fill="none"
                  stroke="#64D6DC"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Accessible Close Button */}
              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label={`Close ${leader.name} profile`}
                className="absolute right-4 top-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-navy/65 text-white backdrop-blur-xs transition-colors hover:border-cyan hover:bg-navy"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Portrait image or crisp branded monogram placeholder */}
              <div className="relative z-10 flex flex-col items-center text-center">
                {leader.photoUrl ? (
                  <div className="relative h-44 w-44 overflow-hidden rounded-[24px] border-2 border-cyan-soft/50 bg-navy shadow-xl sm:h-48 sm:w-48">
                    <Image
                      src={leader.photoUrl}
                      alt={leader.photoAlt}
                      fill
                      sizes="192px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-36 w-36 items-center justify-center rounded-[28px] border border-cyan-soft/45 bg-white/10 shadow-[0_18px_40px_rgba(4,20,38,0.35)] backdrop-blur-md sm:h-40 sm:w-40"
                  >
                    <span className="font-heading text-5xl font-semibold tracking-tight text-white">
                      {leader.initials}
                    </span>
                  </div>
                )}
              </div>

              {/* Smooth organic wave crest into white modal body */}
              <svg
                aria-hidden="true"
                viewBox="0 0 640 44"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-px left-0 h-8 w-full"
              >
                <path
                  d="M0 24C165 0 375 46 640 14V44H0V24Z"
                  fill="#ffffff"
                />
              </svg>
            </div>

            {/* Modal details: Name, Designation, 60–100 word Bio, Key Expertise, LinkedIn (if confirmed) */}
            <div className="px-6 pb-8 pt-2 sm:px-9 sm:pb-9">
              <div className="text-center">
                <h1
                  id={titleId}
                  className="font-heading text-2xl font-semibold leading-tight text-navy sm:text-3xl"
                >
                  {leader.name}
                </h1>
                <p className="mt-1.5 text-sm font-semibold uppercase tracking-[0.12em] text-teal-dark">
                  {leader.designation}
                </p>
              </div>

              <div className="mt-6 border-t border-border pt-6">
                <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  Biography
                </h2>
                <p className="mt-2.5 text-[15px] leading-relaxed text-body">
                  {leader.bio}
                </p>
              </div>

              <div className="mt-6">
                <h2 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-muted">
                  Key Expertise
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {leader.expertise.map((item) => (
                    <span key={item} className="hedexco-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                {leader.linkedinUrl ? (
                  <a
                    href={leader.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-dark"
                  >
                    <span>View Verified LinkedIn Profile</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <p className="flex items-center gap-2 text-xs text-muted">
                    <Info className="h-4 w-4 shrink-0 text-teal-dark" aria-hidden="true" />
                    <span>Official portrait &amp; LinkedIn profile link: [CLIENT TO CONFIRM]</span>
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => dialogRef.current?.close()}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-border bg-alabaster px-5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-seafoam"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
