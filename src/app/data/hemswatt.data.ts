export type LanguageMode = 'en' | 'bilingual';

export interface CompanyField {
  label: string;
  value: string;
  copyable?: string;
  href?: string;
}

export interface ActiveIngredient {
  id: string;
  name: string;
  roleClass: string;
  hindiSummary: string;
  englishSummary: string;
  clinicalDetail: string;
  accentColor: string;
}

export interface IndicationItem {
  id: string;
  title: string;
  hindiTitle: string;
  description: string;
}

export interface SegmentDivision {
  id: 'allopathic' | 'nutraceutical';
  name: string;
  badge: string;
  headline: string;
  description: string;
  focusAreas: string[];
  marketScope: string;
  featuredProduct?: string;
}

export interface QualityPillar {
  code: string;
  title: string;
  description: string;
}

export const COMPANY_PROFILE = {
  brandName: 'HemsWatt Life Science',
  shortName: 'HemsWatt',
  subBrand: 'LIFE SCIENCE',
  establishment: '2026',
  businessType: 'Proprietorship',
  proprietor: 'Hemant Singh Raja',
  tagline: 'Healing Begins with HemsWatt',
  headOffice: 'Bhopal, Madhya Pradesh, India',
  address: 'FH02, Near BMHRC Hospital, Bhopal – 462038',
  phoneDisplay: '+91 6232741110',
  phoneHref: 'tel:+916232741110',
  email: 'hemswatt13@gmail.com',
  emailHref: 'mailto:hemswatt13@gmail.com',
  targetMarket: 'India & International',
  businessSegments: 'Allopathic & Nutraceutical',
} as const;

export const COMPANY_FACT_ROWS: CompanyField[] = [
  { label: 'Brand Name', value: COMPANY_PROFILE.brandName },
  { label: 'Establishment', value: COMPANY_PROFILE.establishment },
  { label: 'Business Type', value: COMPANY_PROFILE.businessType },
  { label: 'Proprietor', value: COMPANY_PROFILE.proprietor },
  { label: 'Tagline', value: COMPANY_PROFILE.tagline },
  { label: 'Head Office', value: COMPANY_PROFILE.headOffice },
  {
    label: 'Address',
    value: COMPANY_PROFILE.address,
    copyable: COMPANY_PROFILE.address,
  },
  {
    label: 'Phone',
    value: COMPANY_PROFILE.phoneDisplay,
    copyable: COMPANY_PROFILE.phoneDisplay,
    href: COMPANY_PROFILE.phoneHref,
  },
  {
    label: 'Email',
    value: COMPANY_PROFILE.email,
    copyable: COMPANY_PROFILE.email,
    href: COMPANY_PROFILE.emailHref,
  },
];

export const QUALITY_PILLARS: QualityPillar[] = [
  {
    code: '01',
    title: 'Therapeutic Precision',
    description:
      'Synergistic Allopathic formulations engineered for predictable clinical response and patient adherence.',
  },
  {
    code: '02',
    title: 'Packaging & Stability',
    description:
      'Moisture-barrier laminated tubes and crisp mono-carton labeling with clear Rx composition disclosure.',
  },
  {
    code: '03',
    title: 'Ethical Medical Detailing',
    description:
      'Transparent clinical communication built for dermatologists, physicians, and retail pharmacy partners.',
  },
  {
    code: '04',
    title: 'India & Export Readiness',
    description:
      'Coordinated from Bhopal to serve domestic healthcare distribution and international market demand.',
  },
];

export const CLOXODERM_4X = {
  name: 'CloxoDerm™ 4X Cream',
  shortName: 'CloxoDerm™ 4X',
  packSize: '15 g',
  scheduleBadge: 'Rx Prescription Topical',
  therapeuticClass: 'Topical Antibacterial • Antiprotozoal • Antifungal • Anti-Inflammatory',
  campaignHeadlineEn: 'Complete Care for Skin Infections',
  campaignHeadlineHi: 'Skin Infection ka sahi solution?',
  formulaSubtitle: '4 Powerful Ingredients • Ek Effective Formula',
  closingTagline: 'Saaf Skin, Confident You!',
  trustBadgeTitle: 'Doctor Recommended',
  trustBadgeSubtitle: 'For Better & Faster Relief',
  compositionLine:
    'Ciprofloxacin, Metronidazole, Terbinafine Hydrochloride & Clobetasol Propionate Cream',
  ingredients: [
    {
      id: 'ciprofloxacin',
      name: 'Ciprofloxacin',
      roleClass: 'Broad-Spectrum Antibacterial',
      hindiSummary: 'Bacteria se ladta hai',
      englishSummary: 'Fights bacterial skin pathogens',
      clinicalDetail:
        'Fluoroquinolone antibacterial agent targeting bacterial DNA gyrase to control secondary bacterial skin infections.',
      accentColor: '#0f52ba',
    },
    {
      id: 'metronidazole',
      name: 'Metronidazole',
      roleClass: 'Antiprotozoal & Anaerobic Antimicrobial',
      hindiSummary: 'Infection ko roakta hai',
      englishSummary: 'Halts infection progression',
      clinicalDetail:
        'Targets anaerobic pathogens and arrests localized dermal infection spread to support cleaner tissue recovery.',
      accentColor: '#0284c7',
    },
    {
      id: 'terbinafine',
      name: 'Terbinafine Hydrochloride',
      roleClass: 'Targeted Antifungal',
      hindiSummary: 'Fungal infection ko dur karta hai',
      englishSummary: 'Eliminates stubborn fungal infections',
      clinicalDetail:
        'Allylamine antifungal that disrupts fungal cell membrane ergosterol synthesis, clearing dermatophytes behind ringworm and mycoses.',
      accentColor: '#0b877d',
    },
    {
      id: 'clobetasol',
      name: 'Clobetasol Propionate',
      roleClass: 'Topical Anti-Inflammatory',
      hindiSummary: 'Sujan aur redness kam karta hai',
      englishSummary: 'Reduces swelling, redness & itching',
      clinicalDetail:
        'High-potency topical corticosteroid providing rapid symptomatic relief from inflammation, erythema, and pruritus in mixed dermatoses.',
      accentColor: '#1d4ed8',
    },
  ] satisfies ActiveIngredient[],
  indications: [
    {
      id: 'ringworm',
      title: 'Daad (Ringworm)',
      hindiTitle: 'Daad (Ringworm)',
      description: 'Targeted dermatophyte clearance for circular itchy skin lesions.',
    },
    {
      id: 'khujli',
      title: 'Pruritus & Itching',
      hindiTitle: 'Khujli',
      description: 'Calms persistent itching, irritation, and inflamed skin flare-ups.',
    },
    {
      id: 'fungal',
      title: 'Fungal Skin Infection',
      hindiTitle: 'Fungal Infection',
      description: 'Broad antifungal coverage across superficial cutaneous mycoses.',
    },
    {
      id: 'mixed',
      title: 'Mixed Skin Infection',
      hindiTitle: 'Mixed Skin Infection',
      description: 'Quad-action coverage when bacterial, fungal, and inflammatory symptoms overlap.',
    },
  ] satisfies IndicationItem[],
} as const;

export const BUSINESS_DIVISIONS: SegmentDivision[] = [
  {
    id: 'allopathic',
    name: 'Allopathic Division',
    badge: 'Rx Clinical Therapeutics',
    headline: 'Evidence-Led Prescription Formulations',
    description:
      'Focused on dependable therapeutic formulations crafted for practicing clinicians, hospital pharmacies, and regional stockists across India and international corridors.',
    focusAreas: [
      'Dermatology & Topical Anti-Infectives (CloxoDerm™ 4X Cream)',
      'Quality-assured dosage forms with strict batch traceability',
      'Doctor-centric detailing and transparent clinical literature',
      'PAN-India & International distribution partnerships',
    ],
    marketScope: 'India & International',
    featuredProduct: 'CloxoDerm™ 4X Cream (15 g)',
  },
  {
    id: 'nutraceutical',
    name: 'Nutraceutical Division',
    badge: 'Preventive & Restorative Wellness',
    headline: 'Science-Backed Nutritional & Daily Health Support',
    description:
      'Developing modern preventive healthcare and nutritional supplementation aligned with evolving clinical nutrition and lifestyle wellness standards.',
    focusAreas: [
      'Preventive daily nutrition & immunity formulations',
      'Skin, metabolic, and restorative wellness supplementation',
      'Clean-label ingredient sourcing & stability focus',
      'Built for domestic retail and international wellness demand',
    ],
    marketScope: 'India & International',
  },
];

export interface UpcomingProductSlot {
  id: string;
  slotCode: string;
  division: string;
  dosageForm: string;
  statusLabel: string;
}

export const UPCOMING_PRODUCTS: UpcomingProductSlot[] = [
  {
    id: 'pipeline-01',
    slotCode: 'Pipeline 01',
    division: 'Allopathic Dermatology',
    dosageForm: 'Topical Care Formulation',
    statusLabel: 'Upcoming Release',
  },
  {
    id: 'pipeline-02',
    slotCode: 'Pipeline 02',
    division: 'Allopathic Therapeutics',
    dosageForm: 'Oral Clinical Formulation',
    statusLabel: 'Under Review',
  },
  {
    id: 'pipeline-03',
    slotCode: 'Pipeline 03',
    division: 'Nutraceutical Wellness',
    dosageForm: 'Daily Preventive Support',
    statusLabel: 'In Development',
  },
];

export type MailTransportMode = 'mailto' | 'web3forms' | 'formspree' | 'api';

export const MAIL_ENQUIRY_CONFIG: {
  mode: MailTransportMode;
  recipientEmail: string;
  endpointUrl: string;
  accessKey: string;
} = {
  // Switch mode to 'web3forms', 'formspree', or 'api' and set endpointUrl / accessKey to send live emails without opening a mail app.
  mode: 'mailto',
  recipientEmail: 'hemswatt13@gmail.com',
  endpointUrl: '',
  accessKey: '',
};
