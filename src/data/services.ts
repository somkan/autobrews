export const BRAND_INFO = {
  name: 'auto brews',
  displayName: 'Auto Brews',
  tagline: 'Clean cars. Cozy café.',
  subtitle: 'Detailing Studio',
  carWashHighlight: 'Car wash with under chassis cleaning',
  description:
    'More than a car wash, we are a premium car care destination. From meticulous detailing and ceramic coatings to advanced PPF protection, every service is delivered with precision and excellence. Relax in our café while we elevate your vehicle to its finest condition.',
  phoneDisplay: '+91 74188 75777',
  phoneHref: 'tel:+917418875777',
  whatsappNumber: '917418875777',
  address: 'Plot No 15a, SS Avenue Padur, Chennai',
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=Plot+No+15a,+SS+Avenue+Padur,+Chennai',
  images: {
    studioExterior:
      '/assets/aistudio/WhatsApp_Image_2026-11-25_at_13.20.15_70568305.jpeg',
    brandPoster:
      '/assets/aistudio/WhatsApp_Image_2026-11-24_at_15.37.21_7ca70536.jpeg',
    serviceSheet:
      '/assets/aistudio/WhatsApp_Image_2026-11-24_at_12.29.14_d7f8e294.jpeg',
  },
} as const;

export interface WashTier {
  id: string;
  index: string;
  name: string;
  focus: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export const WASH_TIERS: WashTier[] = [
  {
    id: 'crystal-wash',
    index: '01',
    name: 'Crystal',
    focus: 'Essential Studio Wash',
    description:
      'Thorough exterior foam wash and careful drying designed for regular upkeep with swirl-safe wash mitts and spotless glass.',
    highlights: [
      'pH-neutral snow foam wash',
      'Wheel faces & tyre dressing',
      'Interior vacuum & wipe-down',
    ],
  },
  {
    id: 'diamond-wash',
    index: '02',
    name: 'Diamond',
    focus: 'Under Chassis & Cabin Care',
    description:
      'Expanded wash session adding targeted under-chassis cleaning to clear coastal salt, mud, and road grime common around Chennai.',
    highlights: [
      'Everything in Crystal wash',
      'High-pressure under chassis cleaning',
      'Door jambs & mats deep rinse',
    ],
    featured: true,
  },
  {
    id: 'platinum-wash',
    index: '03',
    name: 'Platinum',
    focus: 'Complete Reset Wash',
    description:
      'Our most thorough wash tier pairing under-chassis care, trim conditioning, and cabin freshness before you step back out from the café.',
    highlights: [
      'Everything in Diamond wash',
      'Exterior trim & gloss enhancement',
      'Detailed cabin finish & deodorising',
    ],
  },
];

export type ServiceCategoryId =
  | 'exterior'
  | 'interior'
  | 'protection'
  | 'accessories';

export interface ServiceItem {
  id: string;
  name: string;
  category: ServiceCategoryId;
  note?: string;
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  index: string;
  label: string;
  shortLabel: string;
  summary: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'exterior',
    index: '01',
    label: 'Exterior Detailing',
    shortLabel: 'Exterior',
    summary:
      'Decontamination, multi-stage paint correction, underbody coatings, and durable hydrophobic protection.',
  },
  {
    id: 'interior',
    index: '02',
    label: 'Interior Detailing',
    shortLabel: 'Interior',
    summary:
      'Deep surface cleaning, high-temperature steam sanitization, AC vent detailing, and odour removal.',
  },
  {
    id: 'protection',
    index: '03',
    label: 'Paint Protection',
    shortLabel: 'Protection',
    summary:
      'Long-term shields engineered to guard factory paintwork against rock chips, UV fade, and chemical fallout.',
  },
  {
    id: 'accessories',
    index: '04',
    label: 'Accessories',
    shortLabel: 'Accessories',
    summary:
      'Heat-rejecting nano ceramic sun films, tailored interior protection, and daily car care essentials.',
  },
];

export const SERVICES: ServiceItem[] = [
  // Exterior Detailing (16 items)
  {
    id: 'windshield-polish-anti-glare',
    name: 'Windshield Polish Anti Glare',
    category: 'exterior',
    note: 'Glass clarity & night-driving glare reduction',
  },
  {
    id: 'head-light-restoration',
    name: 'Head Light Restoration',
    category: 'exterior',
    note: 'Oxidation removal & UV-clear lens finish',
  },
  {
    id: 'alloy-wheel-restoration',
    name: 'Alloy Wheel Restoration',
    category: 'exterior',
    note: 'Brake-dust decontamination & wheel refinishing',
  },
  {
    id: 'under-chassis-painting',
    name: 'Under Chassis Painting',
    category: 'exterior',
    note: 'Anti-rust protective coat for underbody longevity',
  },
  {
    id: 'silencer-coating',
    name: 'Silencer Coating',
    category: 'exterior',
    note: 'High-heat exhaust corrosion protection',
  },
  {
    id: 'engine-bay-cleaning',
    name: 'Engine Bay Cleaning',
    category: 'exterior',
    note: 'Safe degreasing & matte dressing for hoses and plastics',
  },
  {
    id: 'tar-removal',
    name: 'Tar Removal',
    category: 'exterior',
    note: 'Paint-safe solvent lifting of road tar specks',
  },
  {
    id: 'paint-removal',
    name: 'Paint Removal',
    category: 'exterior',
    note: 'Careful removal of overspray and foreign paint transfer',
  },
  {
    id: 'cement-removal',
    name: 'Cement Removal',
    category: 'exterior',
    note: 'Controlled breakdown of hardened construction residue',
  },
  {
    id: '3-step-polishing',
    name: '3 Step Polishing',
    category: 'exterior',
    note: 'Cutting, refining, and jewelling for swirl-free gloss',
  },
  {
    id: 'ceramic-coating-1-year',
    name: 'Ceramic Coating 1 Year',
    category: 'exterior',
    note: '1-year hydrophobic gloss & UV shield',
  },
  {
    id: 'ceramic-coating-2-years',
    name: 'Ceramic Coating 2 Years',
    category: 'exterior',
    note: '2-year layered ceramic durability',
  },
  {
    id: 'ceramic-coating-3-years',
    name: 'Ceramic Coating 3 Years',
    category: 'exterior',
    note: '3-year deep candy gloss & chemical resistance',
  },
  {
    id: 'graphene-5-years',
    name: 'Graphene 5 Years',
    category: 'exterior',
    note: '5-year carbon-lattice heat & water-spot resistance',
  },
  {
    id: 'self-healing-graphene-5-years',
    name: 'Self Healing Graphene 5 Years',
    category: 'exterior',
    note: '5-year elastomeric finish with heat-activated recovery',
  },
  {
    id: 'marine-coating',
    name: 'Marine Coating',
    category: 'exterior',
    note: 'Heavy-duty coastal & salt-air surface barrier',
  },

  // Interior Detailing (9 items)
  {
    id: 'seats-deep-cleaning',
    name: 'Seats Deep Cleaning',
    category: 'interior',
    note: 'Leather conditioning or fabric stain extraction',
  },
  {
    id: 'roof-cleaning',
    name: 'Roof Cleaning',
    category: 'interior',
    note: 'Gentle headliner lifting without sagging',
  },
  {
    id: 'dashboard-deep-cleaning',
    name: 'Dashboard Deep Cleaning',
    category: 'interior',
    note: 'Matte UV-protected finish for console & dials',
  },
  {
    id: 'door-pads-deep-cleaning',
    name: 'Door Pads Deep Cleaning',
    category: 'interior',
    note: 'Crevice brushing for switches, pockets & armrests',
  },
  {
    id: 'floor-carpets-deep-cleaning',
    name: 'Floor Carpets Deep Cleaning',
    category: 'interior',
    note: 'Deep dirt extraction and moisture-controlled drying',
  },
  {
    id: 'ac-vent-cleaning',
    name: 'AC Vent Cleaning',
    category: 'interior',
    note: 'Internal louver sanitizing for fresher cabin airflow',
  },
  {
    id: 'cabin-steam-wash',
    name: 'Cabin Steam Wash',
    category: 'interior',
    note: 'Chemical-light steam sanitization across touchpoints',
  },
  {
    id: 'engine-bay-steam-wash',
    name: 'Engine Bay Steam Wash',
    category: 'interior',
    note: 'Low-moisture steam detailing around sensitive electronics',
  },
  {
    id: 'odour-removal',
    name: 'Odour Removal',
    category: 'interior',
    note: 'Targeted neutralisation of smoke, pet, and damp odours',
  },

  // Paint Protection (4 items)
  {
    id: 'ceramic-coating',
    name: 'Ceramic Coating',
    category: 'protection',
    note: 'Liquid glass barrier for depth, slickness & wash ease',
  },
  {
    id: 'graphene-coating',
    name: 'Graphene Coating',
    category: 'protection',
    note: 'Enhanced slickness with reduced water-spotting',
  },
  {
    id: 'borophene-coating',
    name: 'Borophene Coating',
    category: 'protection',
    note: 'Next-generation ultra-hard thermal & scratch barrier',
  },
  {
    id: 'ppf-paint-protection-film',
    name: 'PPF (Paint Protection Film)',
    category: 'protection',
    note: 'Self-healing clear film against chips, scuffs & scratches',
  },

  // Accessories (5 items)
  {
    id: 'nano-ceramic-films',
    name: 'Nano Ceramic Films',
    category: 'accessories',
    note: 'IR heat-rejecting sun films for Chennai summers',
  },
  {
    id: 'seat-covers',
    name: 'Seat Covers',
    category: 'accessories',
    note: 'Custom-fitted upholstery tailored to your cabin',
  },
  {
    id: '7d-foot-mats',
    name: '7D Foot Mats',
    category: 'accessories',
    note: 'Wall-to-wall contoured mats for clean floor protection',
  },
  {
    id: 'jopasu-duster',
    name: 'Jopasu Duster',
    category: 'accessories',
    note: 'Wax-treated microfiber duster for daily dust sweeps',
  },
  {
    id: 'air-fresheners',
    name: 'Air Fresheners',
    category: 'accessories',
    note: 'Curated cabin fragrances for a crisp drive home',
  },
];

export const POSTER_HIGHLIGHTS = [
  'Paint Protection Film (PPF)',
  'Nano ceramic sun films',
  'Ceramic coating',
  'Detailing',
  'Seat covers',
  '7D foot mats',
] as const;

export const TOTAL_SERVICES_COUNT = SERVICES.length + WASH_TIERS.length;
