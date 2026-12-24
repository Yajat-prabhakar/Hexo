export interface HeorService {
  id: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface HeorStep {
  step: string;
  title: string;
  description: string;
}

export interface HeorValueItem {
  audience: string;
  title: string;
  description: string;
}

export const HEOR_CONTENT = {
  seo: {
    title: "Consulting services in Health Economics & Outcomes Research | HEDEXCO™",
    description:
      "HEDEXCO™ provides consulting services in Health Economics & Outcomes Research, comparative effectiveness, real-world evidence, economic evaluation, and value-based healthcare.",
  },
  hero: {
    eyebrow: "HEALTH ECONOMICS & OUTCOMES RESEARCH",
    heading: "Consulting services in Health Economics & Outcomes Research",
    lead: "Objective, methodologically transparent health economics and outcomes research helping life sciences organizations, payers, and healthcare systems evaluate comparative clinical benefit, real-world effectiveness, and long-term healthcare value.",
    pills: [
      "Health Economics",
      "Outcomes Research",
      "Real-World Evidence",
      "Economic Evaluation",
      "Value-Based Healthcare",
    ],
  },
  overview: {
    eyebrow: "OVERVIEW",
    heading: "Connecting comparative clinical evidence with sustainable healthcare value",
    paragraphs: [
      "Healthcare decision-makers increasingly scrutinize not only whether an intervention is safe and efficacious in controlled trials, but how its clinical benefit, patient-centered outcomes, and economic impact compare against current standards of care in everyday practice.",
      "HEDEXCO™'s HEOR consulting practice combines rigorous comparative value assessment with practical clinical-to-commercial continuity. From early evidence strategy and systematic synthesis to economic modeling, real-world evidence advisory, and value communication, we help organizations build transparent, decision-grade evidence that stands up to payer and health-system scrutiny.",
    ],
    pillars: [
      {
        title: "Independent Methodological Rigor",
        detail: "Transparent clinical and economic value frameworks, reproducible model assumptions, and structured sensitivity analyses built for critical review.",
      },
      {
        title: "Clinical-to-Real-World Continuity",
        detail: "Integrating clinical trial endpoints, systematic literature evidence, and real-world care pathways into one cohesive value story.",
      },
      {
        title: "Payer & Health-System Perspective",
        detail: "Framing clinical utility, healthcare resource utilization, and budget affordability in the language of formulary and HTA decision-makers.",
      },
    ],
    confirmationNote:
      "Specific therapeutic-area case studies, external real-world data partnerships, and regional HTA submission geographies are pending client confirmation [CLIENT TO CONFIRM].",
  },
  services: {
    eyebrow: "SERVICES",
    heading: "Core HEOR consulting capabilities",
    intro:
      "End-to-end advisory and analytical services spanning comparative value assessment, economic evaluation, real-world evidence, and value-based healthcare communication.",
    items: [
      {
        id: "health-economics",
        title: "Health Economics & Economic Evaluation",
        summary:
          "Transparent economic modeling to assess comparative cost-effectiveness, budget impact, and long-term affordability across therapies and diagnostics.",
        deliverables: [
          "Cost-effectiveness, cost-utility, and comparative value modeling frameworks",
          "Budget impact models tailored to payer and institutional planning horizons",
          "Deterministic and probabilistic sensitivity and scenario analyses",
          "Healthcare resource utilization and total-cost-of-care evaluations",
        ],
      },
      {
        id: "outcomes-research",
        title: "Outcomes Research & Evidence Synthesis",
        summary:
          "Disciplined synthesis of clinical, humanistic, and economic literature to benchmark comparative clinical effectiveness and guide endpoint strategy.",
        deliverables: [
          "Systematic and targeted literature reviews with transparent protocols",
          "Clinical outcome assessment (COA) and patient-reported outcome (PRO) strategy",
          "Comparative effectiveness framing and indirect treatment comparison planning",
          "Lifecycle integrated evidence generation roadmaps",
        ],
      },
      {
        id: "real-world-evidence",
        title: "Real-World Evidence (RWE) & Payer Insights",
        summary:
          "Designing observational research and real-world evidence strategies that capture routine care pathways, adherence, and outcomes from a payer-relevant lens.",
        deliverables: [
          "Observational study concept sheets, endpoints, and protocol design",
          "Real-world data source feasibility and gap assessments [CLIENT TO CONFIRM]",
          "Treatment-pattern, persistence, and care-utilization analysis planning",
          "Post-launch RWE strategy supporting ongoing coverage and value validation",
        ],
      },
      {
        id: "value-based-healthcare",
        title: "Value-Based Healthcare & Evidence Communication",
        summary:
          "Translating complex clinical and economic findings into clear value dossiers, HTA-ready narratives, and commercial positioning materials.",
        deliverables: [
          "Global and regional value dossiers and executive evidence summaries",
          "Health technology assessment (HTA) readiness and objection-handling guides",
          "Value-based care alignment and stakeholder engagement frameworks",
          "Scientific publication planning and evidence communication support",
        ],
      },
    ] as HeorService[],
  },
  approach: {
    eyebrow: "OUR APPROACH",
    heading: "A disciplined four-stage evidence workflow",
    intro:
      "Every engagement aligns methodological transparency with the practical questions asked by clinicians, payers, and health technology assessors.",
    steps: [
      {
        step: "01",
        title: "Decision Context & Value Scoping",
        description:
          "Clarify the clinical pathway, relevant comparators, payer evidence expectations, and critical evidentiary gaps up front.",
      },
      {
        step: "02",
        title: "Protocol & Analytical Design",
        description:
          "Define transparent literature synthesis criteria, RWE study parameters, or economic evaluation structures anchored in established HEOR standards.",
      },
      {
        step: "03",
        title: "Synthesis, Modeling & Stress-Testing",
        description:
          "Execute quantitative analyses with structured quality checks, clinical plausibility verification, and comprehensive uncertainty testing.",
      },
      {
        step: "04",
        title: "Value Translation & Communication",
        description:
          "Deliver clear dossiers, scientific communications, and decision-support materials tailored for internal leadership and external review.",
      },
    ] as HeorStep[],
  },
  valueDelivered: {
    eyebrow: "VALUE DELIVERED",
    heading: "Supporting transparent, value-based healthcare decisions",
    intro:
      "We bridge clinical science and economic reality so evidence directly informs development, adoption, and coverage discussions.",
    items: [
      {
        audience: "Life Sciences & Diagnostics",
        title: "Lifecycle Evidence & Positioning Clarity",
        description:
          "Aligns clinical evidence generation, economic modeling, and commercial value narratives across pre-launch and post-launch milestones.",
      },
      {
        audience: "Payers & Health Systems",
        title: "Defensible Comparative & Budget Insight",
        description:
          "Presents transparent assumptions, comparative outcomes, and resource impacts so coverage dialogues center on verifiable healthcare value.",
      },
      {
        audience: "Clinical & Medical Stakeholders",
        title: "Patient-Centered Evidence Context",
        description:
          "Connects trial efficacy with real-world care pathways and patient-relevant outcomes to support informed clinical adoption.",
      },
    ] as HeorValueItem[],
    clientNotes: [
      "Client case studies, published manuscripts, and regional HTA coverage list: [CLIENT TO CONFIRM].",
      "Engagement models (project-based, advisory retainer, or embedded functional support): [CLIENT TO CONFIRM].",
    ],
  },
  cta: {
    eyebrow: "START A CONVERSATION",
    heading: "Discuss your HEOR & evidence priorities",
    description:
      "Connect with HEDEXCO™'s scientific and advisory team to scope health economics, outcomes research, or real-world evidence initiatives.",
    buttonLabel: "Submit an HEOR Enquiry",
  },
} as const;
