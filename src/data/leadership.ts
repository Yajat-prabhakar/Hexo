export interface LeaderSource {
  label: string;
  url: string;
  status: "verified-hedexco" | "unconfirmed-candidate";
  note?: string;
}

export interface LeaderProfile {
  id: string;
  name: string;
  designation: string;
  initials: string;
  /** Keep null until client supplies approved portrait photography. Never scrape LinkedIn/search photos. */
  photoUrl: string | null;
  photoAlt: string;
  /** 60–100 word bio grounded strictly in verified public facts; unverified details marked [CLIENT TO CONFIRM]. */
  bio: string;
  expertise: string[];
  /** Populate only when a LinkedIn profile is explicitly confirmed to belong to this HEDEXCO leader. */
  linkedinUrl: string | null;
  verificationStatus: "verified-hedexco" | "client-to-confirm";
  sources: LeaderSource[];
}

export const LEADERSHIP_PROFILES: LeaderProfile[] = [
  {
    id: "abhishek-goil",
    name: "Abhishek Goil",
    designation: "CEO",
    initials: "AG",
    photoUrl: null,
    photoAlt: "Portrait of Abhishek Goil, CEO of HEDEXCO™",
    bio: "Abhishek Goil leads HEDEXCO™ as Chief Executive Officer, overseeing the firm's initiatives across Health Economics & Outcomes Research (HEOR), exclusive India distribution of Eurobio Scientific GmbH oncology diagnostics, and US market liaisoning for exporters. Affiliated with HEDEXCO's Department of Healthcare Innovations & Technology in Greater Noida, he has co-authored peer-reviewed research examining artificial intelligence in precision oncology, cardiovascular event prediction, and the evolving health-economic dynamics of India's healthcare and biotechnology sectors. Prior career history and academic degrees: [CLIENT TO CONFIRM].",
    expertise: [
      "Healthcare Innovation & Strategy",
      "Precision Oncology & Diagnostics",
      "Health Economics & Outcomes Research",
      "India–US Commercial Liaisoning",
    ],
    linkedinUrl: null,
    verificationStatus: "verified-hedexco",
    sources: [
      {
        label: "INDJCST (Vol. 5, Issue 3) — Artificial Intelligence in Precision Oncology",
        url: "https://doi.org/10.59256/indjcst.20260503017",
        status: "verified-hedexco",
        note: "Lists affiliation: Department of Healthcare Innovations & Technology, Hedexco, India.",
      },
      {
        label: "ResearchGate — Evolving Dynamics of India's Healthcare and Biotechnology Sectors",
        url: "https://www.researchgate.net/",
        status: "verified-hedexco",
        note: "Co-authored publication covering health economics, outcomes, and Indian biotech care delivery.",
      },
      {
        label: "IJMRT / Zenodo — A Study on Google's AI in Prediction of Cardiovascular Events",
        url: "https://zenodo.org/",
        status: "verified-hedexco",
        note: "Co-authored healthcare AI publication affiliated with Hedexco (Greater Noida).",
      },
    ],
  },
  {
    id: "dr-varun-sharma",
    name: "Dr. Varun Sharma",
    designation: "Chief Scientific Advisor",
    initials: "VS",
    photoUrl: null,
    photoAlt: "Portrait of Dr. Varun Sharma, Chief Scientific Advisor at HEDEXCO™",
    bio: "Dr. Varun Sharma serves as Chief Scientific Advisor to HEDEXCO™, guiding scientific rigor across the organization's molecular oncology diagnostics and Health Economics & Outcomes Research initiatives. Detailed academic qualifications, institutional affiliations, peer-reviewed publication highlights, and prior scientific leadership history are pending direct verification because multiple public profiles share this name in Indian genomics and healthcare. Full verified biography, credentials, and LinkedIn profile: [CLIENT TO CONFIRM].",
    expertise: [
      "Scientific Advisory & Evidence Governance",
      "Molecular & Genomic Diagnostics [CLIENT TO CONFIRM]",
      "Research Strategy [CLIENT TO CONFIRM]",
    ],
    linkedinUrl: null,
    verificationStatus: "client-to-confirm",
    sources: [
      {
        label: "Public disambiguation check — multiple unlinked Varun Sharma profiles in genomics/healthcare",
        url: "https://varungenome.com/",
        status: "unconfirmed-candidate",
        note: "No public cross-link to HEDEXCO™ found; do not merge without client confirmation.",
      },
    ],
  },
  {
    id: "dr-raghavendra-reddy",
    name: "Dr. Raghavendra Reddy",
    designation: "Chief Clinical Advisor",
    initials: "RR",
    photoUrl: null,
    photoAlt: "Portrait of Dr. Raghavendra Reddy, Chief Clinical Advisor at HEDEXCO™",
    bio: "Dr. Raghavendra Reddy serves as Chief Clinical Advisor at HEDEXCO™, providing clinical perspective across precision oncology diagnostics and patient-relevant outcomes research. Because no public clinical profile currently establishes a verified link to HEDEXCO™ and the name is common across Indian medical practice, specific medical degrees, clinical specialty, hospital appointments, and prior clinical advisory experience have not been assumed. Full verified biography, clinical credentials, and LinkedIn profile: [CLIENT TO CONFIRM].",
    expertise: [
      "Clinical Advisory & Care Pathways",
      "Oncology Clinical Context [CLIENT TO CONFIRM]",
      "Patient-Relevant Outcomes [CLIENT TO CONFIRM]",
    ],
    linkedinUrl: null,
    verificationStatus: "client-to-confirm",
    sources: [],
  },
  {
    id: "dr-amit-talele",
    name: "Dr. Amit Talele",
    designation: "Chief Business Advisor",
    initials: "AT",
    photoUrl: null,
    photoAlt: "Portrait of Dr. Amit Talele, Chief Business Advisor at HEDEXCO™",
    bio: "Dr. Amit Talele serves as Chief Business Advisor at HEDEXCO™, supporting commercial strategy, healthcare partnerships, and market expansion across the firm's advisory and distribution verticals. While a public healthcare-management consulting profile under the same name exists in India, no public source presently confirms a direct affiliation with HEDEXCO™. To ensure accuracy, specific prior consulting employers, academic qualifications, and verified executive background are held pending confirmation: [CLIENT TO CONFIRM].",
    expertise: [
      "Healthcare Business Strategy",
      "Commercial Partnerships & Market Access",
      "Advisory Credentials [CLIENT TO CONFIRM]",
    ],
    linkedinUrl: null,
    verificationStatus: "client-to-confirm",
    sources: [
      {
        label: "Navigate Healthcare — Candidate profile for Dr. Amit Talele",
        url: "https://navigate-healthcare.com/",
        status: "unconfirmed-candidate",
        note: "Candidate match in healthcare management consulting; requires client confirmation of identity before publishing details.",
      },
    ],
  },
  {
    id: "priya-batra",
    name: "Priya Batra",
    designation: "Director, Operations",
    initials: "PB",
    photoUrl: null,
    photoAlt: "Portrait of Priya Batra, Director, Operations at HEDEXCO™",
    bio: "Priya Batra serves as Director, Operations at HEDEXCO™, overseeing operational coordination, delivery execution, and organizational workflows across the firm's healthcare and cross-border business practices. Because no publicly indexed biography or LinkedIn profile directly links to HEDEXCO™ and multiple professionals in India share this name, specific academic background, prior operational leadership roles, and domain certifications have not been assumed. Full verified biography and LinkedIn profile: [CLIENT TO CONFIRM].",
    expertise: [
      "Operations Management & Execution",
      "Cross-Functional Coordination",
      "Operational Background [CLIENT TO CONFIRM]",
    ],
    linkedinUrl: null,
    verificationStatus: "client-to-confirm",
    sources: [],
  },
  {
    id: "richa-khetwani",
    name: "Richa Khetwani",
    designation: "Director, Finance",
    initials: "RK",
    photoUrl: null,
    photoAlt: "Portrait of Richa Khetwani, Director, Finance at HEDEXCO™",
    bio: "Richa Khetwani serves as Director, Finance at HEDEXCO™, overseeing financial governance, commercial stewardship, and fiscal planning across the organization's consulting, diagnostics distribution, and export-advisory operations. While her leadership role at HEDEXCO™ is confirmed, no publicly indexed biographical profile or verified LinkedIn URL is currently available to confirm academic qualifications, accounting credentials, or prior corporate roles. Full verified biography, credentials, and LinkedIn profile: [CLIENT TO CONFIRM].",
    expertise: [
      "Financial Governance & Planning",
      "Commercial & Fiscal Operations",
      "Financial Qualifications [CLIENT TO CONFIRM]",
    ],
    linkedinUrl: null,
    verificationStatus: "client-to-confirm",
    sources: [],
  },
  {
    id: "shriram-vedapuri",
    name: "Shriram Vedapuri",
    designation: "Chief Marketing Advisor",
    initials: "SV",
    photoUrl: null,
    photoAlt: "Portrait of Shriram Vedapuri, Chief Marketing Advisor at HEDEXCO™",
    bio: "Shriram Vedapuri serves as Chief Marketing Advisor at HEDEXCO™, advising on market positioning, stakeholder engagement, and commercial outreach across life sciences and international trade initiatives. Public records show an experienced Indian clinical research and biopharmaceutical executive under this name, but no public source currently confirms a direct link to HEDEXCO™. Specific career employers, regulatory/marketing credentials, and verified LinkedIn profile are therefore held pending confirmation: [CLIENT TO CONFIRM].",
    expertise: [
      "Strategic Marketing & Positioning",
      "Life Sciences Commercial Outreach",
      "Verified Career Background [CLIENT TO CONFIRM]",
    ],
    linkedinUrl: null,
    verificationStatus: "client-to-confirm",
    sources: [
      {
        label: "Aodh Lifesciences / ICRI — Candidate profile for Shriram Vedapuri",
        url: "https://aodhlifesciences.in/",
        status: "unconfirmed-candidate",
        note: "Candidate match in Indian clinical research & life sciences; requires client confirmation of identity before publishing details.",
      },
    ],
  },
];
