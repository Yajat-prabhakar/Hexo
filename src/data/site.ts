export interface NavItem {
  label: string;
  href: string;
  matchExact?: boolean;
}

export interface Leader {
  name: string;
  role: string;
  initials: string;
}

export interface ContactInfo {
  organization: string;
  addressLines: string[];
  phones: { display: string; href: string }[];
  email: string;
}

export const SITE_META = {
  brand: "HEDEXCO™",
  tagline: "Precision Medicine, Health Outcomes & US Market Access",
  baseUrl: "https://hedexco.net",
  medicalDisclaimer:
    "Information on this website is for general informational and educational purposes and is not a substitute for professional medical advice, diagnosis or treatment. Product-specific information should be used only with applicable approved documentation.",
  copyright: "© HEDEXCO™. All rights reserved.",
} as const;

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/", matchExact: true },
  { label: "HEOR", href: "/heor" },
  { label: "Diagnostics", href: "/diagnostics" },
  { label: "Exporters to USA", href: "/exporters" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const HOME_UTILITY_NAV: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_CONTENT = {
  eyebrow: "ABOUT HEDEXCO™",
  heading: "Scientific rigor paired with cross-border commercial execution",
  paragraphs: [
    "HEDEXCO™ operates at the intersection of healthcare evidence, oncology diagnostics, and international market access. Across our three specialized practices, we bring structured advisory discipline, regulatory respect, and practical execution.",
    "In life sciences and healthcare, we support evidence-driven decision-making through Health Economics & Outcomes Research (HEOR) and serve as the exclusive distributor in India for the oncology diagnostic products of Eurobio Scientific GmbH. Beyond healthcare, our dedicated US trade advisory practice assists exporters in building commercial presence, buyer relationships, and market traction in the United States.",
  ],
  pillars: [
    {
      label: "Evidence & Outcomes",
      detail: "Methodologically rigorous HEOR consulting aligned with payer, clinical, and health-system expectations.",
    },
    {
      label: "Oncology Diagnostics",
      detail: "Exclusive India distribution of Eurobio Scientific GmbH oncology diagnostic products, governed by approved documentation.",
    },
    {
      label: "US Market Liaisoning",
      detail: "Structured commercial representation, business development, and marketing support for exporters entering the US market.",
    },
  ],
  governanceNote:
    "Corporate registration, regional office footprint, and partner credentials beyond those stated on this site are marked [CLIENT TO CONFIRM] pending final client verification.",
} as const;

export const LEADERSHIP: Leader[] = [
  { name: "Abhishek Goil", role: "CEO", initials: "AG" },
  { name: "Dr. Varun Sharma", role: "Chief Scientific Advisor", initials: "VS" },
  { name: "Dr. Raghavendra Reddy", role: "Chief Clinical Advisor", initials: "RR" },
  { name: "Dr. Amit Talele", role: "Chief Business Advisor", initials: "AT" },
  { name: "Priya Batra", role: "Director, Operations", initials: "PB" },
  { name: "Richa Khetwani", role: "Director, Finance", initials: "RK" },
  { name: "Shriram Vedapuri", role: "Chief Marketing Advisor", initials: "SV" },
];

export const CONTACT_INFO: ContactInfo = {
  organization: "HEDEXCO™",
  addressLines: [
    "Suite P4/420, Oak Tower",
    "Paramount Golf Foreste",
    "Greater Noida, India – 201306",
  ],
  phones: [
    { display: "+91 887 997 4999", href: "tel:+918879974999" },
    { display: "+91 861 937 1356", href: "tel:+918619371356" },
  ],
  email: "abhishek@hedexco.net",
};

export const ENQUIRY_INTERESTS = [
  "Health Economics & Outcomes Research (HEOR)",
  "Oncology Diagnostics (Eurobio Scientific GmbH – India)",
  "Liaisoning & Business Development for Exporters to USA",
  "Partnership & Distribution",
  "General Enquiry",
] as const;

export type EnquiryInterest = (typeof ENQUIRY_INTERESTS)[number];
