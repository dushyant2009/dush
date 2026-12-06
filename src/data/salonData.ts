export type ServiceCategory =
  | 'Haircuts & Styling'
  | 'Color & Balayage'
  | 'Keratin & Spa'
  | 'Bridal & Makeup'
  | "Men's Grooming";

export interface SalonService {
  id: string;
  name: string;
  category: ServiceCategory;
  durationMins: number;
  priceInr: number;
  description: string;
  featured?: boolean;
}

export type GalleryFilter =
  | 'All Looks'
  | 'Color & Gloss'
  | 'Bridal Styling'
  | 'Cuts & Grooming'
  | 'Studio Spaces';

export interface GalleryLook {
  id: string;
  title: string;
  category: Exclude<GalleryFilter, 'All Looks'>;
  imageSrc: string;
  aspectClass: string;
  stylist: string;
  technique: string;
  linkedServiceId: string;
  featuredSpan?: boolean;
}

export interface ClientReview {
  id: string;
  clientName: string;
  serviceTaken: string;
  branchName: string;
  rating: number;
  visitDate: string;
  quote: string;
}

export interface SalonBranch {
  id: string;
  name: string;
  city: 'Mumbai' | 'Bengaluru' | 'New Delhi' | 'Hyderabad';
  neighborhood: string;
  address: string;
  landmark: string;
  phone: string;
  hours: string;
  directionsUrl: string;
  leadStylist: string;
}

export interface StylistOption {
  id: string;
  name: string;
  role: string;
  specialty: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_salon_atelier_1796484351349.jpg';

export const SERVICE_CATEGORIES: Array<'All Services' | ServiceCategory> = [
  'All Services',
  'Haircuts & Styling',
  'Color & Balayage',
  'Keratin & Spa',
  'Bridal & Makeup',
  "Men's Grooming",
];

export const SALON_SERVICES: SalonService[] = [
  {
    id: 'srv-runway-cut',
    name: 'Signature Runway Cut & Blowout',
    category: 'Haircuts & Styling',
    durationMins: 60,
    priceInr: 1850,
    description: 'Tailored precision haircut with scalp cleanse, conditioning veil, and signature bouncy round-brush finish.',
    featured: true,
  },
  {
    id: 'srv-curtain-layers',
    name: 'Restyle & Face-Framing Layers',
    category: 'Haircuts & Styling',
    durationMins: 65,
    priceInr: 2200,
    description: 'Architectural dry-and-wet layering sculpted to cheekbones and natural wave pattern for effortless movement.',
  },
  {
    id: 'srv-silk-blowdry',
    name: 'Sculpted Blow-Dry & Waves',
    category: 'Haircuts & Styling',
    durationMins: 45,
    priceInr: 1200,
    description: 'Humidity-shielded salon blowout with soft Hollywood waves or sleek glass finish lasting up to 72 hours.',
  },
  {
    id: 'srv-champagne-balayage',
    name: 'Champagne Sunlit Balayage',
    category: 'Color & Balayage',
    durationMins: 165,
    priceInr: 7800,
    description: 'Hand-painted honey and champagne ribbons blended seamlessly from dark roots with bond-building protection.',
    featured: true,
  },
  {
    id: 'srv-global-gloss',
    name: 'Ammonia-Free Global Color & Gloss',
    category: 'Color & Balayage',
    durationMins: 110,
    priceInr: 4900,
    description: 'Rich multidimensional tone from root to tip infused with botanical oils for luminous reflective depth.',
  },
  {
    id: 'srv-root-touchup',
    name: 'Root Refresh & Express Toner',
    category: 'Color & Balayage',
    durationMins: 75,
    priceInr: 2600,
    description: 'Seamless grey coverage paired with a neutralizing champagne gloss to revive faded mid-lengths.',
  },
  {
    id: 'srv-keratin-glass',
    name: 'Botanical Keratin Glass Ritual',
    category: 'Keratin & Spa',
    durationMins: 150,
    priceInr: 6500,
    description: 'Formaldehyde-free smoothing treatment that seals cuticles against monsoon frizz for up to 16 weeks.',
    featured: true,
  },
  {
    id: 'srv-argan-spa',
    name: 'Moroccan Argan Deep Repair Spa',
    category: 'Keratin & Spa',
    durationMins: 60,
    priceInr: 2400,
    description: 'Micro-mist steam infusion with concentrated amino peptides and pure argan elixir for dry or color-treated strands.',
  },
  {
    id: 'srv-ayurvedic-massage',
    name: 'Warm Ayurvedic Oil Head Ritual',
    category: 'Keratin & Spa',
    durationMins: 45,
    priceInr: 1450,
    description: 'Slow acupressure scalp massage using warm bhringraj and brahmi oils to stimulate roots and ease tension.',
  },
  {
    id: 'srv-bridal-chignon',
    name: 'Runway Bridal Hair & Draping',
    category: 'Bridal & Makeup',
    durationMins: 120,
    priceInr: 8500,
    description: 'Sculpted bridal chignon or soft braided updo with fresh floral pinning, dupatta setting, and trial consultation.',
    featured: true,
  },
  {
    id: 'srv-sangeet-glam',
    name: 'Sangeet Waves & Dewy Airbrush',
    category: 'Bridal & Makeup',
    durationMins: 135,
    priceInr: 11500,
    description: 'Camera-ready luminous skin finish paired with textured cascading waves engineered to hold through celebration.',
  },
  {
    id: 'srv-mens-cut',
    name: 'Executive Scissor Cut & Scalp Wash',
    category: 'Men\'s Grooming',
    durationMins: 45,
    priceInr: 1100,
    description: 'Bespoke scissor-over-comb tapering, invigorating peppermint cleanse, and matte clay styling finish.',
  },
  {
    id: 'srv-mens-beard',
    name: 'Precision Beard Sculpt & Hot Towel',
    category: 'Men\'s Grooming',
    durationMins: 30,
    priceInr: 750,
    description: 'Sharp line architecture with cedarwood steam compress, straight-razor detailing, and soothing balm.',
  },
];

export const GALLERY_FILTERS: GalleryFilter[] = [
  'All Looks',
  'Color & Gloss',
  'Bridal Styling',
  'Cuts & Grooming',
  'Studio Spaces',
];

export const GALLERY_LOOKS: GalleryLook[] = [
  {
    id: 'look-balayage',
    title: 'Champagne Honey Balayage',
    category: 'Color & Gloss',
    imageSrc: '/src/assets/images/look_champagne_balayage_1796484352839.jpg',
    aspectClass: 'aspect-[3/4]',
    stylist: 'Rhea Deshmukh · Master Colorist',
    technique: 'Open-air hand painting with bond-multiplier gloss',
    linkedServiceId: 'srv-champagne-balayage',
    featuredSpan: true,
  },
  {
    id: 'look-bridal',
    title: 'Ivory Jasmine Sculpted Chignon',
    category: 'Bridal Styling',
    imageSrc: '/src/assets/images/look_bridal_editorial_1796484351588.jpg',
    aspectClass: 'aspect-[3/4]',
    stylist: 'Ananya Verma · Bridal Director',
    technique: 'Low architectural bun pinned with fresh mogra buds',
    linkedServiceId: 'srv-bridal-chignon',
  },
  {
    id: 'look-precision-bob',
    title: 'Collarbone Textured Lob',
    category: 'Cuts & Grooming',
    imageSrc: '/src/assets/images/look_precision_bob_1796484354352.jpg',
    aspectClass: 'aspect-[4/3]',
    stylist: 'Kabir Malhotra · Creative Director',
    technique: 'Point-cut perimeter with curtain cheekbone fringe',
    linkedServiceId: 'srv-curtain-layers',
  },
  {
    id: 'look-keratin-gloss',
    title: 'Mirror Silk Keratin Finish',
    category: 'Color & Gloss',
    imageSrc: '/src/assets/images/look_keratin_gloss_1796484352759.jpg',
    aspectClass: 'aspect-[4/3]',
    stylist: 'Meera Nair · Texture Specialist',
    technique: 'Botanical amino smoothing & cold-iron cuticle seal',
    linkedServiceId: 'srv-keratin-glass',
  },
  {
    id: 'look-mens-crop',
    title: 'Tailored Taper & Clean Beard',
    category: 'Cuts & Grooming',
    imageSrc: '/src/assets/images/look_mens_grooming_1796484353642.jpg',
    aspectClass: 'aspect-[4/3]',
    stylist: 'Vikram Singh · Senior Stylist',
    technique: 'Scissor-tapered crown with steam-softened beard contour',
    linkedServiceId: 'srv-mens-cut',
  },
  {
    id: 'look-studio-atelier',
    title: 'Bandra Flagship Ivory Atelier',
    category: 'Studio Spaces',
    imageSrc: '/src/assets/images/hero_salon_atelier_1796484351349.jpg',
    aspectClass: 'aspect-[16/9]',
    stylist: 'Private Suites & Daylight Color Bar',
    technique: 'Natural sunlit stations for accurate tone matching',
    linkedServiceId: 'srv-runway-cut',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'rev-1',
    clientName: 'Ishita Kapoor',
    serviceTaken: 'Champagne Sunlit Balayage',
    branchName: 'Bandra West, Mumbai',
    rating: 5.0,
    visitDate: 'November 2026',
    quote: 'After two years of brassy highlights elsewhere, Rhea mapped out warm honey ribbons around my face without bleaching my roots. Six weeks later the grow-out still looks intentional.',
  },
  {
    id: 'rev-2',
    clientName: 'Nandini Rao',
    serviceTaken: 'Botanical Keratin Glass Ritual',
    branchName: 'Indiranagar, Bengaluru',
    rating: 4.9,
    visitDate: 'October 2026',
    quote: 'Zero harsh fumes and my hair kept its natural volume instead of going flat. Even in humid weather, my morning blowout now takes less than ten minutes.',
  },
  {
    id: 'rev-3',
    clientName: 'Devika & Arjun Sethi',
    serviceTaken: 'Runway Bridal Hair & Grooming',
    branchName: 'Khan Market, New Delhi',
    rating: 5.0,
    visitDate: 'November 2026',
    quote: 'Ananya designed a sleek mogra chignon that stayed weightless through a six-hour outdoor ceremony, while Arjun got his sharpest beard sculpt right before the pheras.',
  },
  {
    id: 'rev-4',
    clientName: 'Rohan Kulkarni',
    serviceTaken: 'Executive Scissor Cut & Scalp Ritual',
    branchName: 'Jubilee Hills, Hyderabad',
    rating: 4.9,
    visitDate: 'October 2026',
    quote: 'Booking online took thirty seconds, the studio runs quietly on schedule, and the warm oil massage before the cut makes it feel like a genuine reset.',
  },
];

export const SALON_BRANCHES: SalonBranch[] = [
  {
    id: 'br-bandra',
    name: 'Aurelia Flagship — Bandra West',
    city: 'Mumbai',
    neighborhood: '16th Road, Bandra West',
    address: 'Ground Floor, Silver Crest Atelier, 16th Road, Bandra West, Mumbai 400050',
    landmark: 'Opposite Pali Village Cafe',
    phone: '+91 22 4890 3210',
    hours: '10:00 AM – 9:00 PM · Open All Days',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=16th+Road+Bandra+West+Mumbai',
    leadStylist: 'Rhea Deshmukh',
  },
  {
    id: 'br-indiranagar',
    name: 'Aurelia Studio — Indiranagar',
    city: 'Bengaluru',
    neighborhood: '100 Feet Road, Indiranagar',
    address: 'No. 418, 12th Main off 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    landmark: 'Next to Champagne Courtyard Gallery',
    phone: '+91 80 4123 7890',
    hours: '10:00 AM – 8:30 PM · Open All Days',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=100+Feet+Road+Indiranagar+Bengaluru',
    leadStylist: 'Meera Nair',
  },
  {
    id: 'br-khan-market',
    name: 'Aurelia Atelier — Khan Market',
    city: 'New Delhi',
    neighborhood: 'Middle Lane, Khan Market',
    address: 'Suite 24, First Floor, Middle Lane, Khan Market, New Delhi 110003',
    landmark: 'Above Artisan Tea House',
    phone: '+91 11 4652 1190',
    hours: '10:30 AM – 8:30 PM · Tue–Sun',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Khan+Market+New+Delhi',
    leadStylist: 'Ananya Verma',
  },
  {
    id: 'br-jubilee',
    name: 'Aurelia Lounge — Jubilee Hills',
    city: 'Hyderabad',
    neighborhood: 'Road No. 36, Jubilee Hills',
    address: 'Plot 712, Travertine Arcade, Road No. 36, Jubilee Hills, Hyderabad 500033',
    landmark: 'Near Peddamma Temple Arch',
    phone: '+91 40 4812 6400',
    hours: '10:00 AM – 9:00 PM · Open All Days',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Road+No+36+Jubilee+Hills+Hyderabad',
    leadStylist: 'Kabir Malhotra',
  },
];

export const STYLIST_OPTIONS: StylistOption[] = [
  { id: 'any', name: 'First Available Senior Stylist', role: 'Fastest Slot', specialty: 'Matched to selected services' },
  { id: 'rhea', name: 'Rhea Deshmukh', role: 'Master Colorist', specialty: 'Balayage & Dimensional Gloss' },
  { id: 'ananya', name: 'Ananya Verma', role: 'Bridal Director', specialty: 'Bridal Updos & Draping' },
  { id: 'kabir', name: 'Kabir Malhotra', role: 'Creative Director', specialty: 'Precision Cuts & Restyles' },
  { id: 'meera', name: 'Meera Nair', role: 'Texture Specialist', specialty: 'Keratin & Botanical Spa' },
];

export const TIME_SLOT_GROUPS = [
  {
    period: 'Morning',
    slots: ['10:00 AM', '10:45 AM', '11:30 AM'],
  },
  {
    period: 'Afternoon',
    slots: ['12:30 PM', '02:00 PM', '03:15 PM', '04:30 PM'],
  },
  {
    period: 'Evening',
    slots: ['05:45 PM', '06:30 PM', '07:15 PM'],
  },
];

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getUpcomingDates(daysCount = 6): Array<{ iso: string; dayLabel: string; dateLabel: string }> {
  const base = new Date();
  const result: Array<{ iso: string; dayLabel: string; dateLabel: string }> = [];
  for (let i = 0; i < daysCount; i += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().split('T')[0];
    const dayLabel = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-IN', { weekday: 'short' });
    const dateLabel = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
    result.push({ iso, dayLabel, dateLabel });
  }
  return result;
}
