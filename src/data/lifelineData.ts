export type DivisionVertical =
  | 'pharmaceutical-packaging'
  | 'animal-feed-supply'
  | 'healthcare';

export interface CompanyDivision {
  id: string;
  name: string;
  vertical: DivisionVertical;
  verticalLabel: string;
  established: number;
  headquarters: string;
  image: string;
  imageAlt: string;
  summary: string;
  narrative: string;
  capabilities: string[];
  complianceStandards: string[];
  metrics: { label: string; value: string }[];
  leadContact: string;
}

export interface PartnerPrincipal {
  id: string;
  name: string;
  region: string;
  sector: string;
  since: number;
  focus: string;
}

export interface CareerRole {
  id: string;
  title: string;
  division: string;
  vertical: DivisionVertical | 'corporate';
  location: string;
  type: 'Full-time' | 'Contract';
  experience: string;
  summary: string;
  requirements: string[];
}

export type InquiryStatus = 'New' | 'In Review' | 'Assigned';

export interface InquiryRecord {
  id: string;
  name: string;
  organization: string;
  email: string;
  division: string;
  message: string;
  submittedAt: string;
  status: InquiryStatus;
}

export interface CareerApplicationRecord {
  id: string;
  roleId: string;
  roleTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  note: string;
  submittedAt: string;
}

export type DispatchStatus = 'Cleared' | 'In Transit' | 'QA Hold';

export interface DispatchBatchRecord {
  batchCode: string;
  division: string;
  consignment: string;
  destination: string;
  temperatureBand: string;
  status: DispatchStatus;
}

export interface SopNotice {
  id: string;
  title: string;
  department: string;
  updated: string;
  summary: string;
}

export const HERO_IMAGE_PATH = '/src/assets/images/hero_pharma_corridor_1797231531943.jpg';

export const HERITAGE_METRICS = [
  { value: '2001', label: 'Founded in Dhaka' },
  { value: '3', label: 'Specialist Operating Divisions' },
  { value: '120+', label: 'Manufacturing & Clinical Partners' },
  { value: '64', label: 'Districts Reached Across Bangladesh' },
];

export const HERITAGE_MILESTONES = [
  {
    year: '2001',
    title: 'Established in Dhaka',
    detail:
      'Founded as a dedicated pharmaceutical packaging importer serving emerging sterile formulation plants in Tongi and Gazipur.',
  },
  {
    year: '2009',
    title: 'Expansion into Animal Nutrition',
    detail:
      'Launched specialist feed additive and mineral premix distribution to support Bangladesh’s commercial poultry and dairy producers.',
  },
  {
    year: '2017',
    title: 'Cold-Chain & Diagnostics Network',
    detail:
      'Commissioned temperature-monitored warehousing in Tejgaon to supply diagnostic reagents and hospital consumables nationwide.',
  },
  {
    year: '2026',
    title: 'Integrated Health Supply Partner',
    detail:
      'Three specialist businesses operating under unified quality assurance, serving manufacturers, farms, and families every day.',
  },
];

export const COMPANY_DIVISIONS: CompanyDivision[] = [
  {
    id: 'lifeline-pharmapack',
    name: 'Lifeline PharmaPack Ltd.',
    vertical: 'pharmaceutical-packaging',
    verticalLabel: 'Pharmaceutical Packaging',
    established: 2001,
    headquarters: 'Gulshan & Tongi Logistics Hub, Dhaka',
    image: '/src/assets/images/division_pharmapack_1797231533886.jpg',
    imageAlt:
      'Rows of sterile amber and clear borosilicate glass vials and blister foils on a stainless steel inspection line',
    summary:
      'Primary sterile packaging, Type-I borosilicate vials, Alu-Alu barrier foils, and tamper-evident closures for leading Bangladeshi pharmaceutical manufacturers.',
    narrative:
      'Lifeline PharmaPack partners directly with formulation QA teams and procurement heads to eliminate packaging defects and import lead-time volatility. Every batch is backed by Certificate of Analysis traceability from European and East Asian principals.',
    capabilities: [
      'Type-I clear & amber tubular borosilicate vials (2ml–100ml)',
      'Cold-form Alu-Alu & tropicalized PVC/PVDC blister foils',
      'Bromobutyl lyophilization stoppers & flip-off aluminum seals',
      'Cleanroom-packed ophthalmic droppers & metered nasal pumps',
    ],
    complianceStandards: ['ISO 15378 Primary Packaging', 'USP <660> / EP 3.2.1 Glass', 'DGDA Documentation Support'],
    metrics: [
      { label: 'Annual Vial Volume', value: '185M+ Units' },
      { label: 'On-Time Plant Delivery', value: '99.2% (2025)' },
    ],
    leadContact: 'pharmapack@lifelinegroup-bd.com',
  },
  {
    id: 'lifeline-agrovet',
    name: 'Lifeline AgroVet Nutrition',
    vertical: 'animal-feed-supply',
    verticalLabel: 'Animal Feed Supply',
    established: 2009,
    headquarters: 'Savar Feed Formulation & Premix Hub',
    image: '/src/assets/images/division_agrovet_1797231534244.jpg',
    imageAlt:
      'Animal nutrition laboratory specialist weighing golden mineral premix and grain samples in calibrated glass jars',
    summary:
      'Science-backed amino acids, chelated trace minerals, toxin binders, and biosecurity formulations supporting poultry, dairy, and aquaculture mills.',
    narrative:
      'Healthy livestock and resilient food supply chains depend on consistent micronutrient quality. Lifeline AgroVet Nutrition combines global feed-additive sourcing with on-farm veterinary nutritionist advisory across Bogura, Gazipur, Chattogram, and Cumilla.',
    capabilities: [
      'Feed-grade L-Lysine, DL-Methionine, and stabilized vitamin premixes',
      'Broad-spectrum mycotoxin binders and organic acidifiers',
      'Aquaculture probiotic blends for shrimp and carp hatcheries',
      'Custom ration balancing & laboratory moisture/protein assay support',
    ],
    complianceStandards: ['FAMI-QS Sourced Ingredients', 'DLS Registered Additives', 'Batch Assay Traceability'],
    metrics: [
      { label: 'Feed Mill Clients', value: '68 Feed Mills' },
      { label: 'Premix Capacity', value: '14,000 MT / Year' },
    ],
    leadContact: 'agrovet@lifelinegroup-bd.com',
  },
  {
    id: 'lifeline-healthcare',
    name: 'Lifeline Healthcare & Diagnostics',
    vertical: 'healthcare',
    verticalLabel: 'Healthcare & Diagnostics',
    established: 2017,
    headquarters: 'Tejgaon Cold-Chain Depot, Dhaka',
    image: '/src/assets/images/division_healthcare_1797231533204.jpg',
    imageAlt:
      'Temperature-monitored medical cold-chain storage cabinetry and diagnostic reagent kits in a clean distribution hub',
    summary:
      'Cold-chain clinical diagnostic reagents, sterile hospital consumables, and family wellness essentials distributed across all 64 districts.',
    narrative:
      'From tertiary diagnostic centers in Dhaka to district hospitals and community pharmacies, Lifeline Healthcare maintains unbroken 2°C–8°C thermal custody and rapid replenishment for essential clinical supplies.',
    capabilities: [
      'Automated hematology, biochemistry, and immunoassay reagent kits',
      '2°C–8°C validated cold-chain distribution with data-logger audits',
      'Sterile surgical dressings, infusion sets, and IV cannulae',
      'Preventive family care & maternal nutrition supplements',
    ],
    complianceStandards: ['WHO GDP Cold-Chain Protocol', 'ISO 13485 Partner Lines', '64-District Thermal Custody'],
    metrics: [
      { label: 'Hospital & Lab Accounts', value: '410+ Facilities' },
      { label: 'Cold-Chain Excursions', value: '< 0.1% Annualized' },
    ],
    leadContact: 'healthcare@lifelinegroup-bd.com',
  },
];

export const PARTNER_PRINCIPALS: PartnerPrincipal[] = [
  {
    id: 'partner-schott-eu',
    name: 'RheinGlas Tubular Pharma GmbH',
    region: 'Germany · Europe',
    sector: 'Type-I Borosilicate Tubing & Sterile Vials',
    since: 2004,
    focus: 'Long-term exclusive agency for injectable glass containers across Bangladesh.',
  },
  {
    id: 'partner-nordic-foil',
    name: 'Kestrel Barrier Foils AG',
    region: 'Switzerland · Europe',
    sector: 'High-Barrier Alu-Alu & Blister Laminates',
    since: 2011,
    focus: 'Moisture-sensitive solid dosage barrier packaging for export-grade plants.',
  },
  {
    id: 'partner-kobe-amino',
    name: 'Seto BioNutrition Corp.',
    region: 'Osaka · Japan',
    sector: 'Fermentation Amino Acids & Probiotics',
    since: 2013,
    focus: 'High-purity poultry and aquaculture micronutrient premix inputs.',
  },
  {
    id: 'partner-diag-seoul',
    name: 'Hanbit Clinical Systems',
    region: 'Seoul · South Korea',
    sector: 'Clinical Chemistry & Rapid Diagnostics',
    since: 2019,
    focus: 'Closed-system reagent supply and technical biomedical service training.',
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'role-qa-pharma',
    title: 'Quality Assurance Specialist — Primary Packaging',
    division: 'Lifeline PharmaPack Ltd.',
    vertical: 'pharmaceutical-packaging',
    location: 'Tongi, Gazipur',
    type: 'Full-time',
    experience: '3–5 Years',
    summary:
      'Oversee incoming CoA verification, AQL visual inspection, and client pharmaceutical audit coordination for glass vials and elastomeric closures.',
    requirements: [
      'B.Pharm or M.Sc. in Applied Chemistry / Industrial Pharmacy',
      'Hands-on familiarity with ISO 15378 and USP <660> testing protocols',
      'Strong technical documentation skills in English and Bangla',
    ],
  },
  {
    id: 'role-vet-nutrition',
    title: 'Regional Technical Advisor — Poultry & Aqua Feed',
    division: 'Lifeline AgroVet Nutrition',
    vertical: 'animal-feed-supply',
    location: 'Bogura & Rajshahi Zone',
    type: 'Full-time',
    experience: '2–4 Years',
    summary:
      'Support commercial feed mill formulators with amino acid matrix trials, mycotoxin screening, and field performance reviews.',
    requirements: [
      'DVM or B.Sc. in Animal Husbandry / Fisheries',
      'Prior experience in commercial feed formulation or technical sales',
      'Willingness to travel across northern feed mill clusters',
    ],
  },
  {
    id: 'role-coldchain-ops',
    title: 'Cold-Chain Logistics Coordinator',
    division: 'Lifeline Healthcare & Diagnostics',
    vertical: 'healthcare',
    location: 'Tejgaon, Dhaka',
    type: 'Full-time',
    experience: '3+ Years',
    summary:
      'Manage daily 2°C–8°C diagnostic reagent dispatches, thermal logger validation, and regional courier handoffs to 64 districts.',
    requirements: [
      'Bachelor’s degree in Supply Chain, Pharmacy, or Operations Management',
      'Experience with WHO GDP temperature-controlled warehousing',
      'Proficiency in inventory batch-tracking and FEFO allocation',
    ],
  },
  {
    id: 'role-finance-dhaka',
    title: 'Senior Commercial & LC Officer',
    division: 'Lifeline Group Corporate',
    vertical: 'corporate',
    location: 'Gulshan-2, Dhaka',
    type: 'Full-time',
    experience: '4–6 Years',
    summary:
      'Coordinate import Letters of Credit, customs HS classification, and supplier settlements for European and Asian principals.',
    requirements: [
      'BBA / MBA in Finance or International Trade',
      'Demonstrated track record handling pharmaceutical or industrial LCs in Bangladesh',
      'High precision with bank compliance and port clearance documentation',
    ],
  },
];

export const INITIAL_INQUIRIES: InquiryRecord[] = [
  {
    id: 'INQ-2604',
    name: 'Tariqul Islam',
    organization: 'Beacon Sterile Formulations Ltd.',
    email: 't.islam@beaconsterile.example',
    division: 'Pharmaceutical Packaging',
    message:
      'Requesting technical datasheet and 10ml amber Type-I vial lead-time quotation for Q2 injectable campaign.',
    submittedAt: '2026-12-13 09:40',
    status: 'In Review',
  },
  {
    id: 'INQ-2603',
    name: 'Dr. Farhana Rahman',
    organization: 'Padma Feed & Hatcheries',
    email: 'farhana@padmafeed.example',
    division: 'Animal Feed Supply',
    message:
      'Interested in seasonal mycotoxin binder trial samples and technical nutritionist visit at our Gazipur mill.',
    submittedAt: '2026-12-12 16:15',
    status: 'Assigned',
  },
];

export const INITIAL_DISPATCH_BATCHES: DispatchBatchRecord[] = [
  {
    batchCode: 'LLP-8842-V',
    division: 'Lifeline PharmaPack Ltd.',
    consignment: '20ml Type-I Clear Vials (140,000 units)',
    destination: 'Gazipur Plant IV',
    temperatureBand: 'Ambient (18°C–25°C)',
    status: 'Cleared',
  },
  {
    batchCode: 'LLA-3109-M',
    division: 'Lifeline AgroVet Nutrition',
    consignment: 'Chelated Poultry Mineral Premix (12.5 MT)',
    destination: 'Bogura Feed Mill Hub',
    temperatureBand: 'Dry Controlled (< 28°C)',
    status: 'In Transit',
  },
  {
    batchCode: 'LLH-5021-C',
    division: 'Lifeline Healthcare & Diagnostics',
    consignment: 'Automated Hematology Reagent Kits (85 cases)',
    destination: 'Chattogram Medical Zone',
    temperatureBand: 'Cold-Chain (2°C–8°C)',
    status: 'Cleared',
  },
  {
    batchCode: 'LLP-8849-B',
    division: 'Lifeline PharmaPack Ltd.',
    consignment: '20mm Bromobutyl Stoppers (250,000 units)',
    destination: 'Tejgaon QC Lab',
    temperatureBand: 'Cleanroom Hold',
    status: 'QA Hold',
  },
];

export const STAFF_SOP_NOTICES: SopNotice[] = [
  {
    id: 'SOP-014',
    title: 'GDP Cold-Chain Winter Transit Verification',
    department: 'Healthcare Logistics',
    updated: 'Dec 10, 2026',
    summary:
      'All overnight Chattogram and Sylhet diagnostic shipments require calibrated USB thermal loggers sealed prior to dispatch.',
  },
  {
    id: 'SOP-022',
    title: 'Incoming Type-I Vial AQL Sampling Checklist',
    department: 'PharmaPack QA',
    updated: 'Dec 04, 2026',
    summary:
      'Updated cosmetic neck-finish inspection thresholds aligned with 2026 principal CoA templates.',
  },
  {
    id: 'SOP-031',
    title: 'Quarterly Principal LC Documentation Cutoff',
    department: 'Dhaka Commercial Office',
    updated: 'Nov 28, 2026',
    summary:
      'Submit proforma invoices and HS verification sheets by the 20th of each month for uninterrupted customs scheduling.',
  },
];
