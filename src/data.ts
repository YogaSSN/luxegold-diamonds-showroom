// High-fidelity Mock Database for LuxeGold & Diamonds

export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'rings' | 'necklaces' | 'earrings' | 'bracelets';
  material: 'gold' | 'diamond' | 'rose-gold' | 'platinum';
  image: string;
  images: string[];
  description: string;
  features: string[];
  specifications: {
    metal: string;
    purity: string;
    stone: string;
    stoneWeight: string;
    stoneClarity: string;
    certification: string;
  };
  rating: number;
  reviewsCount: number;
  isNewArrival?: boolean;
  isLimitedEdition?: boolean;
  isOffer?: boolean;
  offerPrice?: number;
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Store {
  id: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  hours: string;
  services: string[];
  coordinates: { lat: number; lng: number };
}

export interface Offer {
  code: string;
  title: string;
  description: string;
  discount: string;
  type: 'percentage' | 'fixed';
  value: number;
  expires: string;
  imageUrl: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "aurelia-solitaire",
    name: "The Aurelia Solitaire Ring",
    price: 12500,
    category: "rings",
    material: "diamond",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1543294001-f7cbfe92237e?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Crafted to capture the brilliance of eternal devotion, the Aurelia features a mesmerizing 2.0 carat round brilliant cut diamond. Set on an exquisite platinum band layered with delicate pave-set diamonds along the shank, it embodies timeless luxury.",
    features: [
      "2.0 Carat center round brilliant diamond",
      "Perfectly symmetrical 18K white gold or Platinum setting",
      "Premium micro-pave diamond band (0.45ctw)",
      "Conflict-free certified ethically sourced diamond",
      "Comes with GIA Certification & Luxury Mahogany Box"
    ],
    specifications: {
      metal: "Platinum 950",
      purity: "95% Pure Platinum",
      stone: "Natural Diamond",
      stoneWeight: "2.0 Carat Center, 0.45ctw Side Stones",
      stoneClarity: "VVS1 / Colorless E",
      certification: "GIA Certified"
    },
    rating: 4.9,
    reviewsCount: 38,
    isNewArrival: true
  },
  {
    id: "empress-radiant",
    name: "Empress Radiant Diamond Necklace",
    price: 45000,
    category: "necklaces",
    material: "diamond",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An awe-inspiring masterpiece that sits elegantly at the collar. The Empress Radiant Necklace boasts a spectacular arrangement of marquise and pear-shaped diamonds converging into a majestic 5.5 carat radiant-cut yellow diamond centerpiece.",
    features: [
      "5.5 Carat radiant-cut rare fancy yellow diamond",
      "12.4 Carats total weight of brilliant white accent diamonds",
      "Flexible, articulating solid 18K white gold mounting",
      "Secure double-locking handcrafted clasp",
      "Individually hand-selected conflict-free diamonds"
    ],
    specifications: {
      metal: "18K White Gold & Yellow Gold",
      purity: "750 Gold (18 Karat)",
      stone: "Fancy Yellow & Round/Pear White Diamonds",
      stoneWeight: "17.9 Carats Total Weight",
      stoneClarity: "IF - VVS1 / Color E-F",
      certification: "GIA Certified & Appraised"
    },
    rating: 5.0,
    reviewsCount: 14,
    isLimitedEdition: true
  },
  {
    id: "helena-marquise",
    name: "Helena Marquise Bridal Band",
    price: 8800,
    category: "rings",
    material: "gold",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Designed for a majestic bridal statement, the Helena band features a continuous circle of hand-set East-West marquise diamonds. An outstanding eternity band that pairs beautifully with solitaire rings or shines independently.",
    features: [
      "Full eternity circle of select marquise-cut diamonds",
      "East-West low-profile modern shared prong setting",
      "Inner comfort-fit shank polishing",
      "Solid 18K yellow gold luxury casting"
    ],
    specifications: {
      metal: "18K Yellow Gold",
      purity: "75% Pure Yellow Gold",
      stone: "Natural Marquise Diamonds",
      stoneWeight: "3.2 Carats Total Weight",
      stoneClarity: "VS1 / Near Colorless F-G",
      certification: "LuxeGold Appraisal Certificate"
    },
    rating: 4.8,
    reviewsCount: 22,
    isNewArrival: false,
    isOffer: true,
    offerPrice: 7900
  },
  {
    id: "elysian-emerald-drops",
    name: "Elysian Emerald Cut Drop Earrings",
    price: 18200,
    category: "earrings",
    material: "platinum",
    image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop"
    ],
    description: "These breathtaking drop earrings feature flawless matched emerald-cut diamonds hanging gracefully from micro-pave geometric platinum rods. Their clean architectural lines offer exceptional light return and sheer sophistication.",
    features: [
      "Two matching 1.5 Carat center emerald-cut diamonds",
      "Dangling linear design with VVS brilliant round cuts",
      "Premium heavy Platinum friction backings for maximum safety",
      "Flawless matching symmetry"
    ],
    specifications: {
      metal: "Platinum 950",
      purity: "95% Pure Platinum",
      stone: "Natural Flawless Diamonds",
      stoneWeight: "3.8 Carats Total Weight",
      stoneClarity: "VVS2 / Color D (Colorless)",
      certification: "GIA Certified Matched Pair"
    },
    rating: 4.7,
    reviewsCount: 19,
    isNewArrival: true
  },
  {
    id: "seraphina-classic",
    name: "Seraphina Classic Diamond Bracelet",
    price: 22000,
    category: "bracelets",
    material: "rose-gold",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A signature tennis bracelet reimagined in breathtaking warm tones. The Seraphina consists of fifty round brilliant diamonds bezel-set in a bespoke solid 18K rose gold continuous links, blending classical luxury with contemporary charm.",
    features: [
      "Fifty carefully calibrated round brilliant cut diamonds",
      "Smooth protective bezel settings ideal for daily wear",
      "Low-profile articulating linkages for unmatched wrist drape",
      "Triple-safety locking clasp hidden seamlessly beneath links"
    ],
    specifications: {
      metal: "18K Rose Gold",
      purity: "75% Rose Gold alloy",
      stone: "Natural Diamonds",
      stoneWeight: "6.5 Carats Total Weight",
      stoneClarity: "VS1-VS2 / Color G-H",
      certification: "LuxeGold Certificate of Authenticity"
    },
    rating: 4.9,
    reviewsCount: 41,
    isOffer: true,
    offerPrice: 19500
  },
  {
    id: "celestial-pearl-choker",
    name: "Celestial Pearl & Marquise Choker",
    price: 32000,
    category: "necklaces",
    material: "gold",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A magnificent collector's item, this choker blends the oceanic mystery of top-tier South Sea pearls with the stellar radiance of marquise-cut diamonds. Set in 18K yellow gold with an organic yet modern layout.",
    features: [
      "Seven flawless 12mm white South Sea cultured pearls",
      "Vibrant marquise diamond cluster links in gold",
      "Adjustable luxury length setting with safety chains",
      "Handmade by master goldsmiths in our signature workshop"
    ],
    specifications: {
      metal: "18K Yellow Gold",
      purity: "18 Karat",
      stone: "South Sea Pearls & Diamonds",
      stoneWeight: "4.8 Carats Diamonds / 7 AAA Pearls",
      stoneClarity: "VS / Color F-G",
      certification: "Gemological Association Certificate"
    },
    rating: 5.0,
    reviewsCount: 8,
    isLimitedEdition: true
  },
  {
    id: "gilded-royalty-cushion",
    name: "Gilded Royalty Cushion Cut Ring",
    price: 15400,
    category: "rings",
    material: "rose-gold",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Featuring a pillow-soft cushion-cut diamond center, the Gilded Royalty Ring is wrapped in a halo of glowing rose-gold micro-prongs. The double-band aesthetic splits at the top, covered in brilliant diamond pave.",
    features: [
      "2.2 Carat cushion-cut high-clarity central diamond",
      "Bespoke split-shank 18K rose gold diamond-encrusted band",
      "Double diamond halo providing incredible visual scale",
      "Designed for the bold, elegant visionary"
    ],
    specifications: {
      metal: "18K Rose Gold",
      purity: "75% Pure Gold",
      stone: "Natural Diamond",
      stoneWeight: "2.2ct Center / 0.8ct Accent",
      stoneClarity: "VVS2 / Color F",
      certification: "GIA Certified"
    },
    rating: 4.8,
    reviewsCount: 17,
    isNewArrival: true
  },
  {
    id: "imperial-bangle",
    name: "Imperial Rose Gold Diamond Bangle",
    price: 14500,
    category: "bracelets",
    material: "rose-gold",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800&auto=format&fit=crop"
    ],
    description: "A sleek, heavy gold bangle with flat modern geometry, inlaid with three rows of pristine channel-set Princess cut diamonds. Elegant, structural, and stunning on its own or stacked.",
    features: [
      "Bespoke heavy weight gold core construction",
      "96 individually calibrated princess cut diamonds",
      "Seamless push-release hinge hidden clasp",
      "Polished to mirror perfection inside"
    ],
    specifications: {
      metal: "18K Rose Gold",
      purity: "75% Pure Rose Gold",
      stone: "Princess Cut Natural Diamonds",
      stoneWeight: "4.5 Carats Total",
      stoneClarity: "VS1 / Color G",
      certification: "LuxeGold Authenticity Certificate"
    },
    rating: 4.6,
    reviewsCount: 11
  }
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    userName: "Charlotte Sterling",
    rating: 5,
    date: "May 12, 2026",
    comment: "An absolute masterpiece. The diamond clarity on the Aurelia is breathtaking. It shines even in the dimmest light. The mahogany presentation box was a spectacular touch.",
    verified: true
  },
  {
    id: "r2",
    userName: "Alexander Montgomery",
    rating: 5,
    date: "April 28, 2026",
    comment: "Purchased the Empress Radiant for our anniversary. The service was impeccable. Our personal concierge coordinated an in-store private viewing in London. The craftsmanship is flawless.",
    verified: true
  },
  {
    id: "r3",
    userName: "Victoria Vance",
    rating: 4,
    date: "March 15, 2026",
    comment: "Simply stunning drop earrings. Extremely lightweight despite the significant diamond weight. Platinum backing is very secure.",
    verified: true
  }
];

export const STORES: Store[] = [
  {
    id: "st-london",
    city: "London",
    name: "LuxeGold Mayfair Boutique",
    address: "28 Bond Street, Mayfair, London, W1S 2RY",
    phone: "+44 20 7946 0958",
    hours: "Mon - Sat: 10:00 AM - 7:00 PM | Sun: 12:00 PM - 5:00 PM",
    services: [
      "Bespoke Bridal Consultations",
      "Private VIP Viewing Suites",
      "Certified GIA Diamond Experts Onsite",
      "Professional Custom Design & Laser Engraving",
      "Complimentary Jewelry Deep Cleaning"
    ],
    coordinates: { lat: 51.5113, lng: -0.1441 }
  },
  {
    id: "st-ny",
    city: "New York",
    name: "LuxeGold Fifth Avenue",
    address: "712 Fifth Avenue, Midtown Manhattan, NY 10019",
    phone: "+1 212 555 0192",
    hours: "Mon - Sat: 10:00 AM - 8:00 PM | Sun: 11:00 AM - 6:00 PM",
    services: [
      "Private Viewing Lounge",
      "Bridal Styling Atelier",
      "Laser Inscription & Sizing Shop",
      "High-Value Asset Appraisals",
      "Secure Vaulting & Insured Courier Shipping"
    ],
    coordinates: { lat: 40.7624, lng: -73.9738 }
  },
  {
    id: "st-paris",
    city: "Paris",
    name: "LuxeGold Place Vendôme",
    address: "12 Place Vendôme, 75001 Paris",
    phone: "+33 1 42 27 89 54",
    hours: "Mon - Fri: 10:30 AM - 7:00 PM | Sat: 11:00 AM - 6:00 PM",
    services: [
      "French Heritage Design Consultations",
      "Private Vault Access",
      "GIA/HRD Diamond Valuations",
      "Same-Day Custom Sizing & Alterations",
      "Chauffeur Service for High-Value Clients"
    ],
    coordinates: { lat: 48.8675, lng: 2.3294 }
  }
];

export const OFFERS: Offer[] = [
  {
    code: "ROYALTY10",
    title: "The Regal Welcome Elite",
    description: "Indulge in our curated diamond collections. Enjoy an exclusive 10% elite reserve reduction on your premier acquisition.",
    discount: "10% OFF",
    type: "percentage",
    value: 10,
    expires: "2026-06-30",
    imageUrl: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=800&auto=format&fit=crop"
  },
  {
    code: "FOREVER1500",
    title: "Bridal Heirloom Reserve",
    description: "Commemorate your wedding journey. Access a complimentary $1,500 reserve credit when selecting a matching GIA bridal band set.",
    discount: "$1,500 OFF",
    type: "fixed",
    value: 1500,
    expires: "2026-08-31",
    imageUrl: "https://images.unsplash.com/photo-1543294001-f7cbfe92237e?q=80&w=800&auto=format&fit=crop"
  },
  {
    code: "PLATINUMELEVATE",
    title: "Platinum Elegance Upgrade",
    description: "Receive a luxury $500 upgrade credit when choosing Platinum 950 configurations on custom solitaire commissions.",
    discount: "$500 OFF",
    type: "fixed",
    value: 500,
    expires: "2026-07-15",
    imageUrl: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800&auto=format&fit=crop"
  }
];
