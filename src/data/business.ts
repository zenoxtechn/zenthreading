export type ServiceCategoryId = "threading" | "enhancement";

export interface ServiceItem {
  id: string;
  code: string;
  name: string;
  category: ServiceCategoryId;
  description: string;
  priceLabel: string;
  durationNote: string;
  bestFor: string;
  quickCareTip: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  description: string;
  icon: "leaf" | "clock" | "car" | "sparkles";
}

export interface NavLink {
  label: string;
  href: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "sparkles" | "heart" | "users";
}

export interface SpecialistPlaceholder {
  id: string;
  role: string;
  note: string;
}

export const BUSINESS = {
  name: "Zen Threading Inc.",
  shortName: "Zen Threading",
  logoSrc: "/assets/aistudio/Designer_058d0fd4.png",
  logoAlt: "Zen Threading Inc. emblem",
  tagline: "Precision Threading. Effortless Grace.",
  streetAddress: "1317 West Warner Avenue",
  cityStateZip: "Santa Ana, CA 92704",
  fullAddress: "1317 West Warner Avenue, Santa Ana, CA 92704",
  shoppingCenter: "Bristol Warner Marketplace",
  shoppingCenterUrl: "https://www.Bristolmarketplace.com",
  email: "zenthreadinginc@gmail.com",
  /** Update phone number here once active */
  phone: null as string | null,
  /** Update structured hours here once finalized */
  hoursStatus: "Hours updating soon — visit us at Bristol Warner Marketplace",
  hoursNote: "Walk-ins are always welcome. Email us ahead if you have questions before stopping by.",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=1317+West+Warner+Avenue,+Santa+Ana,+CA+92704&t=&z=15&ie=UTF8&iwloc=&output=embed",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=1317+West+Warner+Avenue,+Santa+Ana,+CA+92704",
  googleMapsPlaceUrl:
    "https://www.google.com/maps/search/?api=1&query=1317+West+Warner+Avenue,+Santa+Ana,+CA+92704",
  pricingNotice: "Exact menu pricing and appointment durations will be updated soon.",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: "gentle",
    title: "Gentle & Chemical-Free",
    description: "Clean cotton threading with no harsh waxes, resins, or artificial heat—suited for sensitive skin.",
    icon: "leaf",
  },
  {
    id: "walk-ins",
    title: "Walk-Ins Welcome",
    description: "Flexible, unhurried care that fits naturally into your week whenever you are nearby.",
    icon: "clock",
  },
  {
    id: "parking",
    title: "Convenient Parking",
    description: "Easy, open-air marketplace parking right outside at Bristol Warner Marketplace.",
    icon: "car",
  },
  {
    id: "craft",
    title: "Precision Craftsmanship",
    description: "Thoughtful symmetry tailored to your facial structure and natural brow growth.",
    icon: "sparkles",
  },
];

export const SERVICE_CATEGORIES: {
  id: ServiceCategoryId;
  title: string;
  subtitle: string;
}[] = [
  {
    id: "threading",
    title: "Threading Services",
    subtitle: "Crisp, gentle hair removal using pure twisted cotton thread for smooth, lasting definition.",
  },
  {
    id: "enhancement",
    title: "Beauty & Enhancement",
    subtitle: "Soft, natural-looking definition crafted to complement your brows and personal style.",
  },
];

export const SERVICES: ServiceItem[] = [
  // Threading Services
  {
    id: "eyebrow-threading",
    code: "01",
    name: "Eyebrow Threading",
    category: "threading",
    description: "Custom shaping and clean arch definition designed to frame your eyes naturally.",
    priceLabel: "In-Store Pricing",
    durationNote: "Duration coming soon",
    bestFor: "All brow types, sensitive skin, and crisp arch maintenance.",
    quickCareTip: "Avoid rubbing or applying heavy creams around the brow bone for a few hours afterward.",
  },
  {
    id: "upper-lip-threading",
    code: "02",
    name: "Upper Lip Threading",
    category: "threading",
    description: "Quick, gentle removal for a smooth, even finish with minimal skin irritation.",
    priceLabel: "In-Store Pricing",
    durationNote: "Duration coming soon",
    bestFor: "Delicate skin seeking a wax-free alternative with no residue.",
    quickCareTip: "A cool aloe gel or gentle hydrating mist calms skin quickly after your visit.",
  },
  {
    id: "lower-lip-threading",
    code: "03",
    name: "Lower Lip Threading",
    category: "threading",
    description: "Delicate detailing beneath the lower lip for a clean and polished appearance.",
    priceLabel: "In-Store Pricing",
    durationNote: "Duration coming soon",
    bestFor: "Fine stray hairs around the lower lip line and chin crease.",
    quickCareTip: "Skip exfoliating acids around the mouth area for 24 hours post-threading.",
  },
  {
    id: "chin-threading",
    code: "04",
    name: "Chin Threading",
    category: "threading",
    description: "Careful hair removal along the chin and jawline without disturbing surrounding skin.",
    priceLabel: "In-Store Pricing",
    durationNote: "Duration coming soon",
    bestFor: "Coarser or stubborn strands removed cleanly from the follicle.",
    quickCareTip: "Keep hands away from the chin right after service to keep pores calm and clear.",
  },
  {
    id: "neck-threading",
    code: "05",
    name: "Neck Threading",
    category: "threading",
    description: "Smooth, tidy finishing along the neck area using chemical-free cotton thread.",
    priceLabel: "In-Store Pricing",
    durationNote: "Duration coming soon",
    bestFor: "Blending the jawline and neck smoothly without razor stubble.",
    quickCareTip: "Wear breathable fabrics and apply gentle sunscreen if heading directly outdoors.",
  },
  {
    id: "forehead-threading",
    code: "06",
    name: "Forehead Threading",
    category: "threading",
    description: "Even, refined hair removal that leaves the forehead feeling bright and silky.",
    priceLabel: "In-Store Pricing",
    durationNote: "Duration coming soon",
    bestFor: "Softening the hairline frame and creating a smooth makeup canvas.",
    quickCareTip: "Hold off on retinoids or active toners on the forehead until the following evening.",
  },
  {
    id: "sideburn-threading",
    code: "07",
    name: "Sideburn Threading",
    category: "threading",
    description: "Softly blended contouring along the cheeks for a clean, balanced silhouette.",
    priceLabel: "In-Store Pricing",
    durationNote: "Duration coming soon",
    bestFor: "Creating a soft, natural transition along the temples and cheekbones.",
    quickCareTip: "Use a lightweight, fragrance-free moisturizer if skin feels slightly warm.",
  },

  // Beauty & Enhancement
  {
    id: "eyebrow-tinting",
    code: "08",
    name: "Eyebrow Tinting",
    category: "enhancement",
    description: "Subtle, semi-permanent color that deepens natural brows for fuller everyday definition.",
    priceLabel: "$--",
    durationNote: "Pricing & duration updating soon",
    bestFor: "Light, sparse, or sun-faded brows looking for effortless daily fullness.",
    quickCareTip: "Keep brows dry and oil-free for the first 24 hours to help the tint settle richly.",
  },
  {
    id: "henna",
    code: "09",
    name: "Henna",
    category: "enhancement",
    description: "Traditional botanical henna artistry offering rich, natural-looking stain and lasting warmth.",
    priceLabel: "$--",
    durationNote: "Pricing & duration updating soon",
    bestFor: "Special occasions, celebrations, or anyone drawn to plant-based artistry.",
    quickCareTip: "Avoid scrubbing with soap right away; natural warmth deepens the stain over 24–48 hours.",
  },
];

export const PHILOSOPHY_POINTS = [
  {
    title: "Calm, Welcoming Studio",
    description: "A serene pause from a busy Santa Ana afternoon—clean tools, quiet pacing, and attentive care.",
  },
  {
    title: "Tailored Brow Balance",
    description: "We work with your natural bone structure and growth pattern rather than forcing a single template.",
  },
  {
    title: "Kind to Sensitive Skin",
    description: "Because cotton threading never pulls at skin or applies hot wax, redness stays minimal and brief.",
  },
];

export const WHY_THREADING_POINTS = [
  {
    title: "No Wax, Heat, or Harsh Chemicals",
    description:
      "Only a single piece of clean cotton thread touches your skin—eliminating burns, sticky residue, and synthetic resins that can aggravate delicate areas.",
  },
  {
    title: "Hair-by-Hair Precision",
    description:
      "Unlike strips that remove wide patches at once, threading allows careful sculpting of single rows of hair for cleaner, longer-lasting brow symmetry.",
  },
  {
    title: "Ideal for Active Skincare Routines",
    description:
      "Because threading does not peel away the top layer of skin, it is widely preferred by guests who use gentle exfoliants or simply have reactive complexions.",
  },
  {
    title: "Quick Recovery & Smooth Finish",
    description:
      "Most guests experience only mild, temporary pinkness that settles quickly, making it effortless to drop in during errands or a lunch break.",
  },
];

export const STUDIO_VALUES: ValueItem[] = [
  {
    id: "hygiene",
    title: "Hygiene & Precision",
    description: "Fresh cotton thread for every guest, sanitized stations, and disciplined attention to detail in every movement.",
    icon: "shield",
  },
  {
    id: "atmosphere",
    title: "Calm Atmosphere",
    description: "A peaceful, unhurried studio designed to feel like a restorative breath in the middle of your day.",
    icon: "sparkles",
  },
  {
    id: "natural-beauty",
    title: "Natural Beauty",
    description: "We enhance the balance and texture you already have rather than chasing harsh, overly drawn trends.",
    icon: "heart",
  },
  {
    id: "community",
    title: "Community Focus",
    description: "Proud to serve Santa Ana neighbors and visitors at Bristol Warner Marketplace with honest, welcoming care.",
    icon: "users",
  },
];

export const SPECIALISTS_PLACEHOLDERS: SpecialistPlaceholder[] = [
  {
    id: "lead-artist",
    role: "Lead Brow Artist",
    note: "Team portrait & biography coming soon.",
  },
  {
    id: "threading-specialist",
    role: "Threading Specialist",
    note: "Team portrait & biography coming soon.",
  },
  {
    id: "henna-tinting-artist",
    role: "Tinting & Henna Artist",
    note: "Team portrait & biography coming soon.",
  },
];

export const SERVICE_FAQS: FaqItem[] = [
  {
    id: "walk-ins",
    question: "Do I need an appointment, or are walk-ins welcome?",
    answer:
      "Walk-ins are always welcome at Zen Threading Inc. inside Bristol Warner Marketplace. Stop by whenever it suits your schedule, or send us a quick note via email if you have questions before visiting.",
  },
  {
    id: "threading-aftercare",
    question: "How should I care for my skin after threading?",
    answer:
      "Keep the freshly threaded area clean and avoid heavy makeup, direct heat, saunas, or harsh exfoliating acids for the rest of the day. If you notice slight redness, a light layer of cooling aloe gel helps soothe the skin quickly.",
  },
  {
    id: "tinting-longevity",
    question: "How long does eyebrow tinting typically last?",
    answer:
      "Eyebrow tinting generally holds subtly on the brow hairs for several weeks depending on your skin type, skincare routine, and sun exposure. Avoiding oil-based cleansers and keeping brows dry for the first 24 hours helps the color last longer.",
  },
  {
    id: "henna-care",
    question: "How should I prepare for and care for henna?",
    answer:
      "Arrive with clean, lotion-free skin where the henna will be applied. Afterward, let the paste dry completely and avoid immediately washing the area with harsh soap so the botanical stain develops into a rich, warm tone over the next 24 to 48 hours.",
  },
  {
    id: "pricing-hours",
    question: "Where can I check current pricing and studio hours?",
    answer:
      "Exact service pricing, appointment durations, and finalized weekly hours will be posted on this site very soon. In the meantime, feel free to visit us in person at 1317 West Warner Avenue or email zenthreadinginc@gmail.com.",
  },
];
