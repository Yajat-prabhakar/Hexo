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
          className="flex max-h-[88dvh] flex-col overflow-hidden rounded-[22px] border border-border bg-white shadow-[0_32px_80px_-16px_rgba(7,27,51,0.45)] sm:max-h-[90dvh] sm:rounded-[28px]"
        >
          {/* Top branded portrait hero — pinned so any scroll stays cleanly inside the white body */}
          <div className="on-dark relative shrink-0 overflow-hidden bg-gradient-to-br from-navy via-[#0a3c52] to-teal px-5 pb-7 pt-6 sm:px-8 sm:pb-10 sm:pt-8">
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
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-navy/65 text-white backdrop-blur-xs transition-colors hover:border-cyan hover:bg-navy sm:right-4 sm:top-4 sm:h-11 sm:w-11"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Portrait image or crisp branded monogram placeholder */}
            <div className="relative z-10 flex flex-col items-center text-center">
              {leader.photoUrl ? (
                <div className="relative h-24 w-24 overflow-hidden rounded-[20px] border-2 border-cyan-soft/50 bg-navy shadow-xl sm:h-32 sm:w-32 sm:rounded-[22px]">
                  <Image
                    src={leader.photoUrl}
                    alt={leader.photoAlt}
                    fill
                    sizes="(max-width: 640px) 96px, 128px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="flex h-20 w-20 items-center justify-center rounded-[20px] border border-cyan-soft/45 bg-white/10 shadow-[0_18px_40px_rgba(4,20,38,0.35)] backdrop-blur-md sm:h-28 sm:w-28 sm:rounded-[24px]"
                >
                  <span className="font-heading text-2xl font-semibold tracking-tight text-white sm:text-4xl">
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
              className="pointer-events-none absolute -bottom-px left-0 h-5 w-full sm:h-7"
            >
              <path
                d="M0 24C165 0 375 46 640 14V44H0V24Z"
                fill="#ffffff"
              />
            </svg>
          </div>

          {/* Scrollable modal details (subtle thin scrollbar only when viewport is too short) */}
          <div className="hedexco-modal-scroll min-h-0 flex-1 overflow-y-auto px-5 pb-6 pt-1 sm:px-9 sm:pb-8">
            <div className="text-center">
              <h1
                id={titleId}
                className="font-heading text-[22px] font-semibold leading-tight text-navy sm:text-[28px]"
              >
                {leader.name}
              </h1>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-teal-dark sm:text-sm">
                {leader.designation}
              </p>
            </div>

            <div className="mt-4 border-t border-border pt-4">
              <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted sm:text-xs">
                Biography
              </h2>
              <p className="mt-2 text-[14px] leading-relaxed text-body sm:text-[15px]">
                {leader.bio}
              </p>
            </div>

            <div className="mt-4 sm:mt-5">
              <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted sm:text-xs">
                Key Expertise
              </h2>
              <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
                {leader.expertise.map((item) => (
                  <span key={item} className="hedexco-pill">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
              {leader.linkedinUrl ? (
                <a
                  href={leader.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-dark sm:w-auto"
                >
                  <span>View Verified LinkedIn Profile</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <p className="flex items-start gap-2 text-xs text-muted sm:items-center">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-teal-dark sm:mt-0" aria-hidden="true" />
                  <span>Official portrait &amp; LinkedIn profile link: [CLIENT TO CONFIRM]</span>
                </p>
              )}

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-border bg-alabaster px-5 py-2 text-sm font-semibold text-navy transition-colors hover:bg-seafoam sm:w-auto"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </dialog>
  );
}
