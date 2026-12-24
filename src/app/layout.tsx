import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_META } from "@/data/site";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_META.baseUrl),
  title: {
    default: "HEDEXCO™ | HEOR, Oncology Diagnostics & US Market Liaisoning",
    template: "%s | HEDEXCO™",
  },
  description:
    "HEDEXCO™ connects Health Economics & Outcomes Research (HEOR) consulting, exclusive India distribution of Eurobio Scientific GmbH oncology diagnostics, and US market liaisoning for exporters.",
  openGraph: {
    type: "website",
    siteName: SITE_META.brand,
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-alabaster text-body">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>
        <MotionProvider>
          <SiteHeader />
          <div className="flex-1 flex flex-col">{children}</div>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
