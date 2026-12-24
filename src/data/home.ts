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
  imageSrc: string;
  imageAlt: string;
  cardTint: string;
}

export const HOME_CONTENT = {
  eyebrow: "HEDEXCO™  •  BIOLOGICAL INSIGHT & GLOBAL COMMERCE",
  heading: "Harmonizing Clinical Evidence, Genomics & Global Trade.",
  subtitle:
    "From molecular oncology diagnostics in India and health-outcomes consulting to cross-border US market liaisoning—three specialized practices guided by human precision and organic clarity.",
  heroImageSrc: "/images/biomorphic-hero.png",
  heroImageAlt:
    "Abstract translucent biomorphic glass sculpture representing genomics, life sciences, and interconnected global trade",
  panelsEyebrow: "OUR THREE PRACTICES",
  panelsHeading: "Choose a specialized practice area",
  panelsNote: "Three dedicated gateways — zero clutter.",
} as const;

export const DIVISION_PANELS: DivisionPanel[] = [
  {
    id: "heor",
    index: "01",
    eyebrow: "DATA & EVIDENCE",
    title: "Health Economics & Outcomes Research",
    description:
      "Evidence-focused consulting in health economics, real-world evidence, economic evaluation, and value-based healthcare decision-making.",
    href: "/heor",
    ctaLabel: "Enter HEOR",
    tags: ["Health Economics", "Real-World Evidence"],
    imageSrc: "/images/practice-heor.png",
    imageAlt: "Healthcare research analytics workspace displaying teal statistical curves",
    cardTint: "#ffffff",
  },
  {
    id: "diagnostics",
    index: "02",
    eyebrow: "GENOMICS & ONCOLOGY",
    title: "Diagnostics",
    description:
      "Exclusive distributor in India for the oncology diagnostic products of Eurobio Scientific GmbH, backed by approved clinical documentation.",
    href: "/diagnostics",
    ctaLabel: "Enter Diagnostics",
    tags: ["Eurobio Scientific GmbH", "Oncology India"],
    imageSrc: "/images/practice-diagnostics.png",
    imageAlt: "Clinical scientist performing precision molecular oncology assay pipetting",
    cardTint: "#eff7f7",
  },
  {
    id: "exporters",
    index: "03",
    eyebrow: "GLOBAL TRADE • USA",
    title: "Liaisoning & Business Development for Exporters to USA",
    description:
      "Commercial representation, buyer sourcing, and B2B marketing for exporters across electronics, telecom, pharma/MedTech, and craft/textiles.",
    href: "/exporters",
    ctaLabel: "Enter US Exporters",
    tags: ["US Liaisoning", "4 Core Sectors"],
    imageSrc: "/images/practice-exporters.png",
    imageAlt: "Modern international shipping port and precision engineering trade corridor at twilight",
    cardTint: "#ffffff",
  },
];
