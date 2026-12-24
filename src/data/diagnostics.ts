export interface DiagnosticCategory {
  id: string;
  badge: string;
  title: string;
  summary: string;
  focusPoints: string[];
  clientConfirmation: string;
}

export interface SupportingResource {
  id: string;
  category: string;
  title: string;
  description: string;
  status: string;
}

export const DIAGNOSTICS_CONTENT = {
  seo: {
    title: "Oncology Diagnostics | Exclusive India Distributor for Eurobio Scientific GmbH | HEDEXCO™",
    description:
      "HEDEXCO™ is the exclusive distributor in India for the oncology diagnostic products of Eurobio Scientific GmbH, supporting molecular oncology and laboratory workflows.",
  },
  hero: {
    eyebrow: "ONCOLOGY DIAGNOSTICS • INDIA",
    heading:
      "Exclusive distributor in India for the Oncology diagnostic products of Eurobio Scientific GmbH",
    lead: "Enabling molecular pathology laboratories, cancer centers, and clinicians across India to access specialized oncology diagnostic solutions backed by approved technical documentation and dedicated local distribution support.",
    pills: [
      "Exclusive India Distribution",
      "Eurobio Scientific GmbH",
      "Molecular Oncology",
      "Precision Diagnostics",
    ],
  },
  overview: {
    eyebrow: "OVERVIEW",
    heading: "Bringing specialized molecular oncology diagnostics to India",
    paragraphs: [
      "HEDEXCO™ serves as the exclusive distributor in India for the oncology diagnostic products of Eurobio Scientific GmbH. Our diagnostics practice focuses on connecting high-specialty molecular oncology testing solutions with accredited laboratories, pathology teams, and oncology institutions across the country.",
      "Every diagnostic engagement is guided by scientific integrity and strict adherence to approved intended-use documentation. Product-specific technical specifications, specimen requirements, and clinical claims are communicated exclusively through applicable manufacturer-approved literature.",
    ],
    highlights: [
      {
        title: "Single-Point India Distribution",
        detail: "Direct coordination between Eurobio Scientific GmbH and Indian institutional, reference, and hospital laboratories.",
      },
      {
        title: "Decentralized Lab Readiness",
        detail: "Support for integrating molecular oncology workflows within local pathology infrastructure [CLIENT TO CONFIRM].",
      },
      {
        title: "Documentation-First Governance",
        detail: "Individual test specifications, intended use, and regulatory registrations are provided strictly per approved product inserts.",
      },
    ],
    regulatoryNote:
      "Applicable Indian regulatory registration numbers (CDSCO / import licenses), cold-chain logistics coverage, and authorized laboratory onboarding terms: [CLIENT TO CONFIRM].",
  },
  categories: {
    eyebrow: "ONCOLOGY PRODUCT CATEGORIES",
    heading: "Molecular oncology diagnostic portfolio areas",
    intro:
      "Structured around Eurobio Scientific GmbH's oncology diagnostic focus areas. Individual product SKUs, assay configurations, and approved intended-use details will be published upon final documentation sign-off.",
    items: [
      {
        id: "breast-oncology",
        badge: "SOLID TUMOR PROGNOSTICS",
        title: "Breast Cancer Molecular Prognostic Testing",
        summary:
          "Gene-expression diagnostic solutions designed to complement conventional clinicopathological evaluation in early-stage breast cancer care pathways.",
        focusPoints: [
          "Molecular risk-stratification workflows integrating tumor biology with clinical parameters",
          "Designed for decentralized molecular pathology laboratory deployment [CLIENT TO CONFIRM]",
          "Intended-use scope and validated patient population per approved manufacturer documentation",
        ],
        clientConfirmation:
          "Approved product names, kit configurations, and India availability timeline: [CLIENT TO CONFIRM].",
      },
      {
        id: "prostate-oncology",
        badge: "GENOMIC RISK ASSESSMENT",
        title: "Prostate Cancer Genomic Diagnostics",
        summary:
          "Molecular testing solutions evaluating tumor biological aggressiveness to support individualized clinical decision-making in localized prostate cancer.",
        focusPoints: [
          "Molecular gene-expression assessment paired with standard clinical risk scoring",
          "Supports multidisciplinary oncology discussions around management pathways",
          "Analytical performance and specimen criteria governed by approved IFU",
        ],
        clientConfirmation:
          "Approved assay portfolio, turnaround workflow, and lab eligibility requirements: [CLIENT TO CONFIRM].",
      },
      {
        id: "molecular-pathology",
        badge: "SPECIALTY MOLECULAR ONCOLOGY",
        title: "Solid Tumor & Onco-Hematology Molecular Assays",
        summary:
          "Targeted molecular diagnostic assays supporting mutation screening, biomarker profiling, and specialized oncology laboratory testing.",
        focusPoints: [
          "Assays supporting molecular pathology across solid tumors and hematologic malignancies",
          "Compatible instrumentation and laboratory workflow parameters [CLIENT TO CONFIRM]",
          "Quality assurance, reagent supply, and technical coordination across India",
        ],
        clientConfirmation:
          "Complete authorized India product catalog and instrument compatibility matrix: [CLIENT TO CONFIRM].",
      },
      {
        id: "precision-pipeline",
        badge: "FUTURE PRECISION MEDICINE HORIZON",
        title: "Expanded Precision Medicine Focus Areas",
        summary:
          "Alongside our primary focus on Eurobio Scientific GmbH oncology diagnostics, HEDEXCO™ maintains long-term scientific interest in genomic diagnostics across broader clinical disciplines.",
        focusPoints: [
          "Oncology as the primary active distribution vertical",
          "Evaluated future genomic focus areas: Cardiology, Neurology, Psychiatry, and Gastroenterology",
          "Any future portfolio additions published only after regulatory and documentation approval",
        ],
        clientConfirmation:
          "Timeline and scope for non-oncology diagnostic categories: [CLIENT TO CONFIRM].",
      },
    ] as DiagnosticCategory[],
  },
  resources: {
    eyebrow: "SUPPORTING RESOURCES",
    heading: "Clinical, technical & laboratory documentation",
    intro:
      "This resource hub is structured to host manufacturer-approved scientific literature, technical guides, and laboratory workflow references.",
    items: [
      {
        id: "publications",
        category: "SCIENTIFIC EVIDENCE",
        title: "Peer-Reviewed Publications & Clinical Literature",
        description:
          "Curated bibliography of manufacturer-approved peer-reviewed studies and oncology conference presentations relevant to distributed diagnostic categories.",
        status: "Approved reference list [CLIENT TO CONFIRM]",
      },
      {
        id: "technical-docs",
        category: "TECHNICAL & REGULATORY",
        title: "Instructions for Use (IFU) & Intended-Use Documentation",
        description:
          "Official product inserts, regulatory classification records, and intended-use statements provided directly to qualified healthcare professionals and laboratories.",
        status: "Available upon verification [CLIENT TO CONFIRM]",
      },
      {
        id: "lab-workflow",
        category: "LABORATORY OPERATIONS",
        title: "Specimen Handling & Assay Workflow Guides",
        description:
          "Pre-analytical tissue handling guidance, instrument requirements, and quality-control protocols for molecular pathology laboratories.",
        status: "Approved laboratory onboarding pack [CLIENT TO CONFIRM]",
      },
      {
        id: "education",
        category: "MEDICAL EDUCATION",
        title: "Clinician & Pathologist Educational Briefings",
        description:
          "Structured educational materials and scientific exchange sessions supporting oncology molecular tumor boards and laboratory teams.",
        status: "Program calendar [CLIENT TO CONFIRM]",
      },
    ] as SupportingResource[],
    disclaimerBanner:
      "Product-specific claims and individual tests are published only after supporting documentation and intended-use information are formally approved for India.",
  },
  cta: {
    eyebrow: "PARTNER WITH US",
    heading: "Request approved oncology diagnostic documentation",
    description:
      "Connect with HEDEXCO™ for laboratory onboarding, authorized India distribution enquiries, or manufacturer-approved technical materials for Eurobio Scientific GmbH oncology diagnostics.",
    buttonLabel: "Enquire About Oncology Diagnostics",
  },
} as const;
