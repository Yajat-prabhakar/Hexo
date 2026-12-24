import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main-content" className="flex flex-1 items-center justify-center bg-light px-5 py-24">
      <div className="max-w-lg rounded-2xl border border-border bg-white p-8 text-center shadow-xs sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-teal-dark">
          404 • PAGE NOT FOUND
        </p>
        <h1 className="mt-3 font-heading text-3xl font-bold text-navy">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The page you requested may have moved. Return to HEDEXCO™&apos;s home page to explore our three practices.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-teal-dark px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Return to Home</span>
        </Link>
      </div>
    </main>
  );
}
