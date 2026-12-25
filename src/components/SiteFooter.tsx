import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_INFO, SITE_META } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-navy-deep text-[#cbd9e2]">
      <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14">
        <div className="grid gap-8 border-b border-white/10 pb-8 sm:gap-10 sm:pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-heading text-lg font-extrabold tracking-tight text-white">
              {SITE_META.brand}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#b9cdd9]">
              {SITE_META.tagline}
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#9cb4c3]">
              {SITE_META.medicalDisclaimer}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-soft">
              Practice Areas
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm" role="list">
              <li>
                <Link
                  href="/heor"
                  className="inline-flex min-h-[32px] items-center text-[#d4e2ea] transition-colors hover:text-white"
                >
                  Health Economics &amp; Outcomes Research
                </Link>
              </li>
              <li>
                <Link
                  href="/diagnostics"
                  className="inline-flex min-h-[32px] items-center text-[#d4e2ea] transition-colors hover:text-white"
                >
                  Oncology Diagnostics (India)
                </Link>
              </li>
              <li>
                <Link
                  href="/exporters"
                  className="inline-flex min-h-[32px] items-center text-[#d4e2ea] transition-colors hover:text-white"
                >
                  Exporters to USA (Liaisoning &amp; BD)
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="inline-flex min-h-[32px] items-center text-[#d4e2ea] transition-colors hover:text-white"
                >
                  About &amp; Leadership
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-soft">
              Contact
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#d4e2ea]" role="list">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-soft" aria-hidden="true" />
                <span>
                  {CONTACT_INFO.addressLines.map((line, i) => (
                    <span key={line}>
                      {line}
                      {i < CONTACT_INFO.addressLines.length - 1 && <br />}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-soft" aria-hidden="true" />
                <span className="flex flex-wrap gap-x-2 gap-y-1">
                  {CONTACT_INFO.phones.map((phone, i) => (
                    <span key={phone.href}>
                      <a
                        href={phone.href}
                        className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-soft"
                      >
                        {phone.display}
                      </a>
                      {i === 0 && <span aria-hidden="true"> / </span>}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-cyan-soft" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-cyan-soft"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1.5 text-xs text-[#95aebd] sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
          <p>{SITE_META.copyright}</p>
          <p>Greater Noida, India • Life Sciences, Diagnostics &amp; US Trade Advisory</p>
        </div>
      </div>
    </footer>
  );
}
