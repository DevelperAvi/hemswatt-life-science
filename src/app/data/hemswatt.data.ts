export const SITE_URL = 'https://hemswatt.com';

export interface ActiveIngredient {
  id: string;
  name: string;
  strength?: string;
  roleClass: string;
  summary: string;
  clinicalDetail: string;
}

export interface IndicationItem {
  title: string;
  description: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Product {
  slug: string;
  name: string;
  /** Name without trademark symbols, for page titles and search engines. */
  plainName: string;
  category: string;
  intro: string;
  compositionLine: string;
  therapeuticClass: string;
  dosageForm: string;
  administrationRoute: string;
  packSize: string;
  /** Backdrop colour behind the pack. */
  accent: 'gold' | 'sky';
  /** Pack render with a transparent background, made by design/packs. */
  packImage: ProductImage;
  /** Main poster, also used by search engines and link previews. */
  image: ProductImage;
  morePosters: ProductImage[];
  ingredients: ActiveIngredient[];
  indications: IndicationItem[];
  rxNote: string;
  safety: string[];
  seoTitle: string;
  seoDescription: string;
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
  copyrightYear: '2026',
  businessType: 'Proprietorship',
  proprietor: 'Hemant Singh Raja',
  tagline: 'Healing Begins with HemsWatt',
  headOffice: 'Bhopal, Madhya Pradesh, India',
  address: 'FH02, Near BMHRC Hospital, Bhopal\u00a0–\u00a0462038',
  phoneDisplay: '+91 6232741110',
  phoneHref: 'tel:+916232741110',
  whatsappHref:
    'https://wa.me/916232741110?text=Hello%20HemsWatt%20Life%20Science%2C%20I%20have%20an%20enquiry.',
  email: 'hemswatt@hemswatt.com',
  emailHref: 'mailto:hemswatt@hemswatt.com',
  targetMarket: 'India & International',
  businessSegments: 'Allopathic & Nutraceutical',
} as const;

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

export const CLOXODERM_4X: Product = {
  slug: 'cloxoderm-4x-cream',
  name: 'CloxoDerm™ 4X Cream',
  plainName: 'CloxoDerm 4X Cream',
  category: 'Dermatology',
  intro:
    'CloxoDerm 4X is a prescription skin cream from HemsWatt Life Science that combines an antibacterial, an antiprotozoal, an antifungal and a corticosteroid in one 15 g tube.',
  compositionLine:
    'Ciprofloxacin, Metronidazole, Terbinafine Hydrochloride & Clobetasol Propionate Cream',
  therapeuticClass: 'Topical antibacterial, antiprotozoal, antifungal and corticosteroid',
  dosageForm: 'Cream',
  administrationRoute: 'Topical (skin)',
  packSize: '15 g tube',
  accent: 'sky',
  packImage: {
    src: 'images/cloxoderm-4x-pack.webp',
    alt: 'CloxoDerm 4X Cream tube and carton',
    width: 1650,
    height: 963,
  },
  image: {
    src: 'images/cloxoderm-4x-campaign.jpg',
    alt: 'CloxoDerm 4X Cream 15 g tube and carton by HemsWatt Life Science',
    width: 896,
    height: 1200,
  },
  morePosters: [],
  ingredients: [
    {
      id: 'ciprofloxacin',
      name: 'Ciprofloxacin',
      roleClass: 'Broad-Spectrum Antibacterial',
      summary: 'Bacteria se ladta hai',
      clinicalDetail:
        'Fluoroquinolone antibacterial agent targeting bacterial DNA gyrase to control secondary bacterial skin infections.',
    },
    {
      id: 'metronidazole',
      name: 'Metronidazole',
      roleClass: 'Antiprotozoal & Anaerobic Antimicrobial',
      summary: 'Infection ko roakta hai',
      clinicalDetail:
        'Targets anaerobic pathogens and arrests localized dermal infection spread to support cleaner tissue recovery.',
    },
    {
      id: 'terbinafine',
      name: 'Terbinafine Hydrochloride',
      roleClass: 'Targeted Antifungal',
      summary: 'Fungal infection ko dur karta hai',
      clinicalDetail:
        'Allylamine antifungal that disrupts fungal cell membrane ergosterol synthesis, clearing dermatophytes behind ringworm and mycoses.',
    },
    {
      id: 'clobetasol',
      name: 'Clobetasol Propionate',
      roleClass: 'Topical Anti-Inflammatory',
      summary: 'Sujan aur redness kam karta hai',
      clinicalDetail:
        'High-potency topical corticosteroid providing rapid symptomatic relief from inflammation, erythema, and pruritus in mixed dermatoses.',
    },
  ],
  indications: [
    {
      title: 'Daad (Ringworm)',
      description: 'Targeted dermatophyte clearance for circular itchy skin lesions.',
    },
    {
      title: 'Khujli',
      description: 'Calms persistent itching, irritation, and inflamed skin flare-ups.',
    },
    {
      title: 'Fungal Infection',
      description: 'Broad antifungal coverage across superficial cutaneous mycoses.',
    },
    {
      title: 'Mixed Skin Infection',
      description:
        'Quad-action coverage when bacterial, fungal, and inflammatory symptoms overlap.',
    },
  ],
  rxNote: 'External use only. Use as directed by a physician.',
  safety: [
    'Contains clobetasol, a very potent steroid. Use only for the area and number of days your doctor advises.',
    'Do not use on the face, groin or underarms, or on children, unless a doctor has told you to.',
    'Long or repeated use can thin the skin and can hide or worsen a fungal infection.',
    'Keep away from eyes and mouth. Stop and see a doctor if irritation or a rash develops.',
    'Tell your doctor if you are pregnant, breastfeeding or allergic to any ingredient.',
  ],
  seoTitle: 'CloxoDerm 4X Cream 15 g: Composition & Uses | HemsWatt',
  seoDescription:
    'CloxoDerm 4X Cream (Rx) by HemsWatt: ciprofloxacin, metronidazole, terbinafine and clobetasol. See composition, uses, safety information and pack size.',
};

export const ACIWATT_SP: Product = {
  slug: 'aciwatt-sp-tablets',
  name: 'AciWatt SP Tablets',
  plainName: 'AciWatt SP Tablets',
  category: 'Pain & Inflammation',
  intro:
    'AciWatt SP is a prescription film-coated tablet from HemsWatt Life Science that combines aceclofenac, paracetamol and serratiopeptidase for pain with inflammation.',
  compositionLine: 'Aceclofenac 100 mg, Paracetamol 325 mg & Serratiopeptidase 15 mg Tablets',
  therapeuticClass: 'Analgesic and anti-inflammatory (NSAID combination)',
  dosageForm: 'Film-coated tablet',
  administrationRoute: 'Oral',
  packSize: '10 x 10 tablets (Alu-Alu)',
  accent: 'gold',
  packImage: {
    src: 'images/aciwatt-sp-pack.webp',
    alt: 'AciWatt SP Tablets box and strip',
    width: 1613,
    height: 1275,
  },
  image: {
    src: 'images/aciwatt-sp-tablets.jpg',
    alt: 'AciWatt SP aceclofenac, paracetamol and serratiopeptidase tablets, 10 x 10 box and strip',
    width: 864,
    height: 1152,
  },
  morePosters: [
    {
      src: 'images/aciwatt-sp-campaign.jpg',
      alt: 'Presenter holding the AciWatt SP box and tablet strip',
      width: 1199,
      height: 1312,
    },
  ],
  ingredients: [
    {
      id: 'aceclofenac',
      name: 'Aceclofenac',
      strength: '100 mg',
      roleClass: 'NSAID',
      summary: 'Reduces pain and inflammation',
      clinicalDetail:
        'Non-steroidal anti-inflammatory drug that lowers prostaglandin production by inhibiting cyclo-oxygenase (COX) enzymes.',
    },
    {
      id: 'paracetamol',
      name: 'Paracetamol',
      strength: '325 mg',
      roleClass: 'Analgesic & Antipyretic',
      summary: 'Relieves pain and fever',
      clinicalDetail:
        'Acts mainly in the central nervous system to relieve pain and reduce fever, complementing the action of aceclofenac.',
    },
    {
      id: 'serratiopeptidase',
      name: 'Serratiopeptidase',
      strength: '15 mg',
      roleClass: 'Proteolytic Enzyme',
      summary: 'Included to help reduce swelling',
      clinicalDetail:
        'Protein-digesting enzyme included in the combination with the aim of reducing swelling that accompanies inflammation.',
    },
  ],
  indications: [
    { title: 'Post-Traumatic Pain', description: 'Pain and swelling after an injury.' },
    { title: 'Osteoarthritis', description: 'Joint pain and stiffness from joint wear.' },
    { title: 'Rheumatoid Arthritis', description: 'Pain and swelling of inflamed joints.' },
    {
      title: 'Post-Surgical Inflammation',
      description: 'Pain and swelling after a surgical procedure.',
    },
    { title: 'Dental Pain', description: 'Toothache and pain after dental treatment.' },
    { title: 'Back & Muscle Pain', description: 'Back pain and aching muscles.' },
    { title: 'Sprains & Strains', description: 'Painful, swollen joints or pulled muscles.' },
    { title: 'Sports Injuries', description: 'Pain and swelling from sports injuries.' },
  ],
  rxNote: 'Take only as prescribed by a registered medical practitioner.',
  safety: [
    'Not suitable for people with an active stomach ulcer or bleeding, severe heart failure, or severe liver or kidney disease.',
    'Do not take if aspirin or another NSAID painkiller has ever caused asthma, hives or an allergic reaction.',
    'Contains paracetamol. Do not combine with other paracetamol medicines, as an overdose can seriously harm the liver.',
    'Do not take on an empty stomach.',
    'Avoid alcohol, and tell your doctor about blood thinners, blood pressure medicines or other painkillers you take.',
    'Tell your doctor if you are pregnant, planning pregnancy or breastfeeding. NSAIDs must not be taken in late pregnancy.',
    'Stop and get medical help for black stools, vomiting blood, chest pain, breathlessness or yellowing of the skin or eyes.',
  ],
  seoTitle: 'AciWatt SP Tablets: Composition & Uses | HemsWatt',
  seoDescription:
    'AciWatt SP Tablets (Rx) by HemsWatt: aceclofenac 100 mg, paracetamol 325 mg, serratiopeptidase 15 mg. See uses, safety information and pack size.',
};

export const PRODUCTS: Product[] = [CLOXODERM_4X, ACIWATT_SP];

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

/** Script on the MilesWeb hosting that emails each enquiry (public/api/enquiry.php). */
export const ENQUIRY_ENDPOINT = 'api/enquiry.php';
