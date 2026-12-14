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
  logo: string;
  logoAlt: string;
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

export const LIFELINE_GROUP_LOGO =
  '/assets/aistudio/Green_Black_Professional_Minimal_Motion_Studio_Brand_Logo__13__9adb72d0.png';

export const HERO_IMAGE_PATH =
  '/src/assets/images/hero_pharma_corridor_1797231531943.jpg';

export const HERITAGE_METRICS = [
  { value: '2001', label: 'Founded in Dhaka' },
  { value: '5', label: 'Specialist Sister Concerns' },
  { value: '120+', label: 'Manufacturing & Clinical Partners' },
  { value: '64', label: 'Districts Reached Across Bangladesh' },
];

export const HERITAGE_MILESTONES = [
  {
    year: '2001',
    title: 'Necon Impex Limited Founded in Dhaka',
    detail:
      'Established as our foundational pharmaceutical packaging and industrial sourcing partner serving formulation plants in Tongi and Gazipur.',
  },
  {
    year: '2009',
    title: 'Nutrihealth Ltd. Launched for Animal Nutrition',
    detail:
      'Expanded into scientific feed additives, amino acids, and mineral premixes supporting commercial poultry, dairy, and aquaculture mills.',
  },
  {
    year: '2014',
    title: 'Lifeline Diagnostic & Cold-Chain Operations',
    detail:
      'Commissioned clinical diagnostic testing, reagent supply, and temperature-monitored healthcare logistics in Dhaka.',
  },
  {
    year: '2019–2026',
    title: 'Meena IVF & Integrated Group Stewardship',
    detail:
      'Added specialized fertility care alongside Symport’s international trade operations, uniting five sister concerns under one quality standard.',
  },
];

export const COMPANY_DIVISIONS: CompanyDivision[] = [
  {
    id: 'necon-impex',
    name: 'Necon Impex Limited',
    vertical: 'pharmaceutical-packaging',
    verticalLabel: 'Pharmaceutical Packaging',
    established: 2001,
    headquarters: 'Gulshan & Tongi Logistics Hub, Dhaka',
    logo: '/assets/aistudio/necon_c3837ac8.png',
    logoAlt: 'Necon Impex Limited official logo',
    image: '/src/assets/images/division_pharmapack_1797231533886.jpg',
    imageAlt:
      'Rows of sterile amber and clear borosilicate glass vials and blister foils on a stainless steel inspection line',
    summary:
      'Primary sterile packaging, Type-I borosilicate vials, bromobutyl stoppers, and barrier blister foils for leading Bangladeshi pharmaceutical manufacturers.',
    narrative:
      'Necon Impex Limited partners directly with formulation QA teams and procurement heads to eliminate packaging defects and import lead-time volatility. Every batch is backed by Certificate of Analysis traceability from European and East Asian principals.',
    capabilities: [
      'Type-I clear & amber tubular borosilicate vials (2ml–100ml)',
      'Cold-form Alu-Alu & tropicalized PVC/PVDC blister foils',
      'Bromobutyl lyophilization stoppers & flip-off aluminum seals',
      'Cleanroom-packed ophthalmic droppers & metered nasal pumps',
    ],
    complianceStandards: [
      'ISO 15378 Primary Packaging',
      'USP <660> / EP 3.2.1 Glass',
      'DGDA Documentation Support',
    ],
    metrics: [
      { label: 'Annual Vial Volume', value: '185M+ Units' },
      { label: 'On-Time Plant Delivery', value: '99.2% (2025)' },
    ],
    leadContact: 'necon@lifelinegroup-bd.com',
  },
  {
    id: 'symport',
    name: 'Symport',
    vertical: 'pharmaceutical-packaging',
    verticalLabel: 'Pharmaceutical Packaging',
    established: 2006,
    headquarters: 'Gulshan Commercial Desk, Dhaka',
    logo: '/assets/aistudio/symport_8927a698.png',
    logoAlt: 'Symport official logo',
    image: '/src/assets/images/division_pharmapack_1797231533886.jpg',
    imageAlt:
      'Precision pharmaceutical packaging machinery and sterile container inspection',
    summary:
      'Cross-border pharmaceutical packaging, raw-material sourcing, and international customs clearance connecting global suppliers with domestic plants.',
    narrative:
      'Symport manages global principal representation, bonded import logistics, and specialized secondary packaging lines so Bangladeshi manufacturers maintain continuous plant uptime without port bottlenecks.',
    capabilities: [
      'Turnkey import sourcing for barrier laminates & specialty excipients',
      'Letter of Credit & customs HS compliance management',
      'Multi-principal vendor consolidation across Europe and East Asia',
      'Buffer inventory planning for high-demand sterile lines',
    ],
    complianceStandards: [
      'ISO 9001 Trade Operations',
      'Bonded Customs Clearance',
      'Principal CoA Audit Trail',
    ],
    metrics: [
      { label: 'Global Principals', value: '24+ Suppliers' },
      { label: 'Clearance Reliability', value: '98.7% On-Time' },
    ],
    leadContact: 'symport@lifelinegroup-bd.com',
  },
  {
    id: 'nutrihealth',
    name: 'Nutrihealth Ltd.',
    vertical: 'animal-feed-supply',
    verticalLabel: 'Animal Feed Supply',
    established: 2009,
    headquarters: 'Savar Feed Formulation & Premix Hub',
    logo: '/assets/aistudio/nutrihealth_222c4e39.png',
    logoAlt: 'Nutrihealth Ltd. official logo',
    image: '/src/assets/images/division_agrovet_1797231534244.jpg',
    imageAlt:
      'Animal nutrition laboratory specialist weighing golden mineral premix and grain samples in calibrated glass jars',
    summary:
      'Science-backed amino acids, chelated trace minerals, toxin binders, and biosecurity formulations supporting commercial poultry, dairy, and aquaculture mills.',
    narrative:
      'Nutrihealth Ltd. combines vetted global feed-additive sourcing with on-farm veterinary nutritionist advisory across Bogura, Gazipur, Chattogram, and Cumilla to protect herd health and feed conversion efficiency.',
    capabilities: [
      'Feed-grade L-Lysine, DL-Methionine, and stabilized vitamin premixes',
      'Broad-spectrum mycotoxin binders and organic acidifiers',
      'Aquaculture probiotic blends for shrimp and carp hatcheries',
      'Custom ration balancing & laboratory moisture/protein assay support',
    ],
    complianceStandards: [
      'FAMI-QS Sourced Ingredients',
      'DLS Registered Additives',
      'Batch Assay Traceability',
    ],
    metrics: [
      { label: 'Feed Mill Clients', value: '68 Feed Mills' },
      { label: 'Premix Capacity', value: '14,000 MT / Year' },
    ],
    leadContact: 'nutrihealth@lifelinegroup-bd.com',
  },
  {
    id: 'lifeline-diagnostic',
    name: 'Lifeline Diagnostic',
    vertical: 'healthcare',
    verticalLabel: 'Healthcare & Diagnostics',
    established: 2014,
    headquarters: 'Tejgaon Clinical & Cold-Chain Hub, Dhaka',
    logo: '/assets/aistudio/lifeline-diagnostic_854c6029.png',
    logoAlt: 'Lifeline Diagnostic — Committed to Care official logo',
    image: '/src/assets/images/division_healthcare_1797231533204.jpg',
    imageAlt:
      'Temperature-monitored medical cold-chain storage cabinetry and diagnostic reagent kits in a clean distribution hub',
    summary:
      'Committed to Care: clinical diagnostic laboratories, automated pathology reagents, and 2°C–8°C cold-chain medical supplies across Bangladesh.',
    narrative:
      'Lifeline Diagnostic pairs high-accuracy pathology and imaging services with nationwide reagent supply, maintaining strict thermal custody and rapid turnaround for partner clinics and families.',
    capabilities: [
      'Automated hematology, biochemistry, and immunoassay diagnostic suites',
      '2°C–8°C validated cold-chain reagent distribution with logger audits',
      'Preventive health screening & corporate clinical checkup panels',
      'Hospital consumables & biomedical calibration support',
    ],
    complianceStandards: [
      'WHO GDP Cold-Chain Protocol',
      'ISO 15189 Lab Alignment',
      '64-District Thermal Custody',
    ],
    metrics: [
      { label: 'Partner Facilities', value: '410+ Clinics' },
      { label: 'Cold-Chain Excursions', value: '< 0.1% Annualized' },
    ],
    leadContact: 'diagnostic@lifelinegroup-bd.com',
  },
  {
    id: 'meena-ivf',
    name: 'Meena IVF',
    vertical: 'healthcare',
    verticalLabel: 'Healthcare & Diagnostics',
    established: 2019,
    headquarters: 'Dhaka Specialist Fertility Centre',
    logo: '/assets/aistudio/meena-ivf_d6d7d902.png',
    logoAlt: 'Meena IVF official logo',
    image: '/src/assets/images/division_healthcare_1797231533204.jpg',
    imageAlt:
      'Clean clinical laboratory and temperature-controlled reproductive healthcare suite',
    summary:
      'Dedicated assisted reproductive technology, embryology laboratory care, and compassionate fertility treatment for families across Bangladesh.',
    narrative:
      'Meena IVF brings international embryology protocols, cleanroom air filtration, and multidisciplinary reproductive specialists together in Dhaka so families receive transparent, ethical care close to home.',
    capabilities: [
      'Comprehensive fertility evaluation, IUI, IVF, and ICSI procedures',
      'Time-lapse embryology monitoring & cryopreservation banking',
      'Dedicated reproductive endocrinology & genetic counseling',
      'Strict cleanroom VOC-controlled embryology laboratory standards',
    ],
    complianceStandards: [
      'ASRM / ESHRE Clinical Protocols',
      'HEPA-Filtered Embryology Suite',
      'Patient Confidentiality Charter',
    ],
    metrics: [
      { label: 'Specialist Clinicians', value: '18 Consultants' },
      { label: 'Lab Air Standard', value: 'ISO Class 5 Suite' },
    ],
    leadContact: 'care@meenaivf-bd.com',
  },
];

export const PARTNER_PRINCIPALS: PartnerPrincipal[] = [
  {
    id: 'partner-schott-eu',
    name: 'RheinGlas Tubular Pharma GmbH',
    region: 'Germany · Europe',
    sector: 'Type-I Borosilicate Tubing & Sterile Vials',
    since: 2004,
    focus:
      'Long-term exclusive agency via Necon Impex Limited for injectable glass containers across Bangladesh.',
  },
  {
    id: 'partner-nordic-foil',
    name: 'Kestrel Barrier Foils AG',
    region: 'Switzerland · Europe',
    sector: 'High-Barrier Alu-Alu & Blister Laminates',
    since: 2011,
    focus:
      'Moisture-sensitive solid dosage barrier packaging represented with Symport for export-grade plants.',
  },
  {
    id: 'partner-kobe-amino',
    name: 'Seto BioNutrition Corp.',
    region: 'Osaka · Japan',
    sector: 'Fermentation Amino Acids & Probiotics',
    since: 2013,
    focus:
      'High-purity poultry and aquaculture micronutrient premix inputs distributed by Nutrihealth Ltd.',
  },
  {
    id: 'partner-diag-seoul',
    name: 'Hanbit Clinical Systems',
    region: 'Seoul · South Korea',
    sector: 'Clinical Chemistry & Rapid Diagnostics',
    since: 2019,
    focus:
      'Closed-system reagent supply and technical biomedical service training with Lifeline Diagnostic.',
  },
];

export const CAREER_ROLES: CareerRole[] = [
  {
    id: 'role-qa-necon',
    title: 'Quality Assurance Specialist — Primary Packaging',
    division: 'Necon Impex Limited',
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
    id: 'role-vet-nutrihealth',
    title: 'Regional Technical Advisor — Poultry & Aqua Feed',
    division: 'Nutrihealth Ltd.',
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
    id: 'role-coldchain-diag',
    title: 'Cold-Chain & Lab Operations Coordinator',
    division: 'Lifeline Diagnostic',
    vertical: 'healthcare',
    location: 'Tejgaon, Dhaka',
    type: 'Full-time',
    experience: '3+ Years',
    summary:
      'Manage daily 2°C–8°C diagnostic reagent dispatches, thermal logger validation, and regional clinic replenishment across 64 districts.',
    requirements: [
      'Bachelor’s degree in Supply Chain, Pharmacy, or Operations Management',
      'Experience with WHO GDP temperature-controlled warehousing',
      'Proficiency in inventory batch-tracking and FEFO allocation',
    ],
  },
  {
    id: 'role-trade-symport',
    title: 'Senior Commercial & LC Officer',
    division: 'Symport / Lifeline Group',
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
    division: 'Necon Impex Limited',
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
    division: 'Nutrihealth Ltd.',
    message:
      'Interested in seasonal mycotoxin binder trial samples and technical nutritionist visit at our Gazipur mill.',
    submittedAt: '2026-12-12 16:15',
    status: 'Assigned',
  },
];

export const INITIAL_DISPATCH_BATCHES: DispatchBatchRecord[] = [
  {
    batchCode: 'NCN-8842-V',
    division: 'Necon Impex Limited',
    consignment: '20ml Type-I Clear Vials (140,000 units)',
    destination: 'Gazipur Plant IV',
    temperatureBand: 'Ambient (18°C–25°C)',
    status: 'Cleared',
  },
  {
    batchCode: 'NTH-3109-M',
    division: 'Nutrihealth Ltd.',
    consignment: 'Chelated Poultry Mineral Premix (12.5 MT)',
    destination: 'Bogura Feed Mill Hub',
    temperatureBand: 'Dry Controlled (< 28°C)',
    status: 'In Transit',
  },
  {
    batchCode: 'LLD-5021-C',
    division: 'Lifeline Diagnostic',
    consignment: 'Automated Hematology Reagent Kits (85 cases)',
    destination: 'Chattogram Medical Zone',
    temperatureBand: 'Cold-Chain (2°C–8°C)',
    status: 'Cleared',
  },
  {
    batchCode: 'SMP-8849-B',
    division: 'Symport',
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
    department: 'Lifeline Diagnostic Logistics',
    updated: 'Dec 10, 2026',
    summary:
      'All overnight Chattogram and Sylhet diagnostic shipments require calibrated USB thermal loggers sealed prior to dispatch.',
  },
  {
    id: 'SOP-022',
    title: 'Incoming Type-I Vial AQL Sampling Checklist',
    department: 'Necon Impex QA',
    updated: 'Dec 04, 2026',
    summary:
      'Updated cosmetic neck-finish inspection thresholds aligned with 2026 principal CoA templates.',
  },
  {
    id: 'SOP-031',
    title: 'Quarterly Principal LC Documentation Cutoff',
    department: 'Symport Commercial Desk',
    updated: 'Nov 28, 2026',
    summary:
      'Submit proforma invoices and HS verification sheets by the 20th of each month for uninterrupted customs scheduling.',
  },
];
