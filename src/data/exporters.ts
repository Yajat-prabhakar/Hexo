export interface ExporterIndustry {
  id: string;
  shortLabel: string;
  title: string;
  tagline: string;
  overview: string;
  productSegments: string[];
  liaisonFocus: string[];
  commercialReadiness: string;
}

export interface ExporterService {
  id: string;
  title: string;
  description: string;
  capabilities: string[];
}

export interface ExporterProcessStep {
  step: string;
  title: string;
  description: string;
}

export const EXPORTERS_CONTENT = {
  seo: {
    title: "Liaisoning & Business Development for Exporters to USA | HEDEXCO™",
    description:
      "We offer liaisoning, business development, and marketing services for exporters to USA across Electrical/Electronics/Machinery, Telecom Instruments, Pharmaceuticals/Chemicals/MedTech, and Handicrafts/Furniture/Apparel/Textiles.",
  },
  hero: {
    eyebrow: "GLOBAL TRADE • EXPORTERS TO USA",
    heading:
      "We offer liaisoning, business development, and marketing services for exporters to USA",
    lead: "Dedicated US market liaisoning, qualified buyer outreach, and B2B commercial positioning for export-ready manufacturers, engineering enterprises, life-sciences suppliers, and lifestyle export houses.",
    pills: [
      "US Market Liaisoning",
      "Business Development",
      "B2B Export Marketing",
      "Buyer & Channel Access",
    ],
  },
  overview: {
    eyebrow: "OVERVIEW",
    heading: "Connecting export-ready suppliers with US procurement & distribution channels",
    paragraphs: [
      "Building durable export revenue in the United States requires more than manufacturing scale—it requires credible local communication, disciplined buyer qualification, sector-specific technical or merchandising positioning, and persistent commercial follow-through.",
      "HEDEXCO™ partners with exporters to bridge that gap, combining structured US buyer outreach, ongoing account liaisoning, and market-adapted B2B marketing across four high-potential export sectors.",
    ],
    clientConfirmationNote:
      "US-based representation offices, trade-show participation calendars, and engagement fee models: [CLIENT TO CONFIRM].",
  },
  industries: {
    eyebrow: "SECTOR FOCUS",
    heading: "Key industries we serve",
    intro:
      "Select an industry to view the export product segments, US buyer channels, and commercial liaisoning scope we support.",
    items: [
      {
        id: "electrical-machinery",
        shortLabel: "Electrical/Electronics/Machinery",
        title: "Electrical / Electronics / Machinery",
        tagline:
          "Precision electronics manufacturing (EMS/PCBA), electrical assemblies, industrial machinery, and energy engineering equipment.",
        overview:
          "US OEMs, industrial distributors, and EPC procurement teams evaluate overseas suppliers on engineering precision, supply-chain continuity, documentation rigor, and total cost of ownership. We help electronics manufacturers and machinery exporters engage US technical buyers and build long-term OEM or distribution partnerships.",
        productSegments: [
          "EMS, High-Density PCBA & SMT/PTH Assemblies",
          "Box-Build System Integration & Wire Harnesses",
          "Microelectronics, Power Modules & Mission-Critical Subsystems",
          "Industrial Compressors, Pumps & Precision Machinery",
          "Clean Energy, Thermal, Heating/Cooling & Process Equipment",
          "Automotive, Mobility & Industrial Automation Hardware",
        ],
        liaisonFocus: [
          "Targeted outreach to US OEMs, Tier-1 integrators, industrial distributors, and independent sales reps",
          "Specification-first capability decks highlighting manufacturing quality, lead-time discipline, and lifecycle value",
          "Structured RFQ follow-up, engineering-review scheduling, and commercial buyer liaisoning",
          "Pre-qualification coordination around technical documentation and supplier onboarding portals",
        ],
        commercialReadiness:
          "Product-specific US certifications (such as UL, FCC, ASME, IPC, or sector quality accreditations) remain the exporter's responsibility; third-party compliance coordination [CLIENT TO CONFIRM].",
      },
      {
        id: "telecom-instruments",
        shortLabel: "Telecom Instruments",
        title: "Telecom Instruments",
        tagline:
          "Optical networking, 4G/5G access hardware, fiber connectivity, precision synchronization, and mission-critical telecom instrumentation.",
        overview:
          "Telecommunications hardware and instrumentation buyers—including regional carriers, broadband operators, utilities, data-center builders, and system integrators—demand consultative engagement and clear technical interoperability. We support telecom OEMs and ODM manufacturers with structured US market entry and channel liaisoning.",
        productSegments: [
          "Optical Transport (DWDM/OTN) & Carrier Ethernet Switching",
          "Fiber Broadband Access (GPON/XGS-PON) & High-Density Fiber Cables",
          "4G/5G Wireless, Open-RAN Radio Units, Wi-Fi & FWA CPE",
          "GNSS/PTP Synchronization, Timing Clocks & Teleprotection Gear",
          "Ruggedized Utility, Rail & Industrial Network Switches",
          "Design-Led Telecom ODM Boards, RF Modules & Embedded Hardware",
        ],
        liaisonFocus: [
          "Mapping US value-added resellers (VARs), system integrators, regional ISPs, and utility procurement teams",
          "Consultative technical outreach framing reliability, standards alignment, and total deployment economics",
          "Coordinating proof-of-concept discussions, lab evaluations, and commercial RFP/RFQ follow-through",
          "Synthesizing US buyer feedback to sharpen product positioning and channel pricing models",
        ],
        commercialReadiness:
          "Applicable US FCC, NEBS, carrier interoperability testing, and security attestations depend on specific equipment class [CLIENT TO CONFIRM].",
      },
      {
        id: "pharma-chemicals-medtech",
        shortLabel: "Pharmaceuticals/Chemicals/MedTech",
        title: "Pharmaceuticals / Chemicals / MedTech",
        tagline:
          "Pharmaceutical formulations & APIs, custom fine & specialty chemicals, in-vitro diagnostics, and medical devices.",
        overview:
          "Backed by HEDEXCO™'s scientific and clinical advisory leadership, we assist regulatory-ready pharmaceutical, specialty chemical, and MedTech exporters with disciplined US B2B partnering, distributor sourcing, and institutional outreach within strict regulatory boundaries.",
        productSegments: [
          "Finished Dosage Formulations, Complex Generics & Sterile Injectables",
          "Active Pharmaceutical Ingredients (APIs) & Regulated Intermediates",
          "Custom Fine Chemicals (CDMO/CMO), Specialty & Fluorochemicals",
          "In-Vitro Diagnostics (IVD) Analyzers, Reagents & Test Systems",
          "Medical Imaging, Radiology & Radiation Protection Equipment",
          "Vascular, Orthopedic, Surgical & Specialty Medical Devices",
        ],
        liaisonFocus: [
          "Structured outreach to US healthcare distributors, institutional buyers, and strategic B2B licensing/supply partners",
          "Scientifically accurate commercial messaging aligned strictly with approved technical documentation",
          "Partnering introductions for contract manufacturing (CDMO), private-label supply, or regional distribution",
          "Coordinating commercial due-diligence exchanges and sustained post-introduction account liaisoning",
        ],
        commercialReadiness:
          "All applicable US FDA clearances/registrations (ANDA, DMF, 510(k), PMA), cGMP compliance, and EPA/TSCA documentation must be verified by the exporter prior to commercial promotion [CLIENT TO CONFIRM].",
      },
      {
        id: "handicrafts-apparel-textiles",
        shortLabel: "Handicrafts/Furniture/Apparel/Textiles",
        title: "Handicrafts / Furniture / Apparel / Textiles",
        tagline:
          "Artisanal home décor, handcrafted furniture, woven & knit apparel, home textiles, and private-label lifestyle collections.",
        overview:
          "US department stores, specialty retailers, hospitality groups, wholesale importers, and direct-to-consumer brands look for reliable sourcing continuity, cohesive merchandising, transparent factory communication, and dependable fulfillment. We help lifestyle exporters and sourcing houses build lasting US buyer accounts.",
        productSegments: [
          "Handicrafts, Metalware, Tableware, Lighting & Home Décor",
          "Solid-Wood, Accent & Hospitality Furniture Collections",
          "Apparel & Garments (Wovens & Knits across Menswear, Womenswear & Kidswear)",
          "Home Textiles (Bed Linen, Bath Linen, Kitchen Textiles & Floor Coverings)",
          "Seasonal Décor, Candles, Giftware & Artisanal Accents",
          "Lifestyle Accessories, Travel Goods & Private-Label Collections",
        ],
        liaisonFocus: [
          "Targeted outreach to US retail buyers, wholesale importers, buying offices, hospitality groups, and catalog/e-commerce brands",
          "US-ready lookbooks, merchandising positioning, and structured B2B line-sheet presentations",
          "Sample development follow-up, buyer feedback loops, MOQ/lead-time liaisoning, and seasonal line reviews",
          "Ongoing commercial account support to nurture repeat programs and assortment expansion",
        ],
        commercialReadiness:
          "US retail compliance—including CPSIA, Prop 65, fiber/care labeling, packaging standards, social audits, and AQL inspection coordination—depends on buyer requirements [CLIENT TO CONFIRM].",
      },
    ] as ExporterIndustry[],
  },
  services: {
    eyebrow: "SERVICES",
    heading: "Integrated US liaisoning, business development & marketing",
    intro:
      "Modular commercial services built to give export organizations a dependable, responsive presence in the US market.",
    items: [
      {
        id: "liaisoning",
        title: "US Market Liaisoning & Commercial Representation",
        description:
          "Serving as a dedicated communication and coordination bridge between your export leadership and US buyers or channel partners.",
        capabilities: [
          "Prompt US-timezone buyer communication, inquiry management, and follow-up",
          "Commercial meeting coordination, agenda preparation, and post-call tracking",
          "Sample, technical-dossier, and commercial-milestone liaisoning",
        ],
      },
      {
        id: "business-development",
        title: "Business Development & Buyer Qualification",
        description:
          "Disciplined prospecting to identify, qualify, and engage US importers, OEMs, distributors, VARs, and retail buying teams.",
        capabilities: [
          "Sector-specific US buyer landscape mapping and target-account prioritization",
          "Structured B2B outreach and commercial decision-maker introductions",
          "Distributor, representative, and strategic partner evaluation support",
        ],
      },
      {
        id: "marketing",
        title: "B2B Marketing & US Market Positioning",
        description:
          "Shaping your commercial narrative and product presentation to match the expectations of US procurement and merchandising teams.",
        capabilities: [
          "US buyer-ready company profiles, capability decks, and digital collateral",
          "Clear value-proposition framing tailored to sector buying criteria",
          "Outreach alignment around key US trade cycles and buyer seasons [CLIENT TO CONFIRM]",
        ],
      },
    ] as ExporterService[],
  },
  howWeWork: {
    eyebrow: "HOW WE WORK",
    heading: "A structured path from export readiness to US buyer traction",
    intro:
      "Clear milestones keep commercial expectations transparent and accountable across every phase of engagement.",
    steps: [
      {
        step: "01",
        title: "Export Readiness & Portfolio Review",
        description:
          "Review product categories, manufacturing capacity, compliance status, and commercial terms against US buyer expectations.",
      },
      {
        step: "02",
        title: "Target Buyer & Channel Mapping",
        description:
          "Define priority US customer segments—OEM, distributor, institutional, or retail—and build a qualified outreach shortlist.",
      },
      {
        step: "03",
        title: "Positioning & Active Outreach",
        description:
          "Refine US-facing B2B marketing collateral and run disciplined outreach, commercial briefings, and buyer qualification.",
      },
      {
        step: "04",
        title: "Ongoing Liaisoning & Continuity",
        description:
          "Coordinate quotes, samples, technical evaluations, and buyer follow-through to help convert discussions into sustained orders.",
      },
    ] as ExporterProcessStep[],
  },
  cta: {
    eyebrow: "EXPAND TO THE US MARKET",
    heading: "Discuss your US export objectives",
    description:
      "Share your industry, product categories, and target US buyer profile with HEDEXCO™ to explore a structured liaisoning and business development engagement.",
    buttonLabel: "Submit an Exporter Enquiry",
  },
} as const;
