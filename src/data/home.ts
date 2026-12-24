export type PanelTheme = "heor" | "diagnostics" | "exporters";

export interface DivisionPanel {
  id: PanelTheme;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  tags: string[];
}

export const HOME_CONTENT = {
  eyebrow: "HEDEXCO™",
  heading: "Three Specialized Practices. One Focused Standard.",
  subtitle:
    "Select a division below to explore our work in Health Economics & Outcomes Research, Oncology Diagnostics in India, and US Market Liaisoning for Exporters.",
} as const;

export const DIVISION_PANELS: DivisionPanel[] = [
  {
    id: "heor",
    index: "01",
    eyebrow: "DATA & EVIDENCE",
    title: "Health Economics & Outcomes Research",
    description:
      "Consulting services in comparative clinical effectiveness, economic evaluation, real-world evidence, and value-based healthcare decision-making.",
    href: "/heor",
    ctaLabel: "Enter HEOR Practice",
    tags: ["Health Economics", "Real-World Evidence", "Economic Evaluation"],
  },
  {
    id: "diagnostics",
    index: "02",
    eyebrow: "GENOMICS & ONCOLOGY",
    title: "Diagnostics",
    description:
      "Exclusive distributor in India for the oncology diagnostic products of Eurobio Scientific GmbH, supporting molecular pathology and precision oncology.",
    href: "/diagnostics",
    ctaLabel: "Enter Diagnostics",
    tags: ["Eurobio Scientific GmbH", "Oncology", "Exclusive in India"],
  },
  {
    id: "exporters",
    index: "03",
    eyebrow: "GLOBAL TRADE • USA",
    title: "Liaisoning & Business Development for Exporters to USA",
    description:
      "Liaisoning, business development, and B2B marketing services helping exporters build qualified US buyer relationships across industrial, telecom, life sciences, and lifestyle sectors.",
    href: "/exporters",
    ctaLabel: "Enter US Exporter Services",
    tags: ["US Liaisoning", "Business Development", "Export Marketing"],
  },
];
