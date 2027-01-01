import { BusinessSettings, ServiceVertical, Project, Testimonial, FAQ, ServiceArea } from '@/types/entities';

// Canonical business facts. Keep identical on Google Business Profile and Justdial.
export const businessSettings: BusinessSettings = {
  name: "Viswakarma uPVC & Aluminium",
  tagline: "25+ Years (Since 1996) of Custom Fabrication & Installation in Rajahmundry",
  phone: "+91 73370 13989",
  whatsapp: "+919505683584",
  email: "",
  address: "Door No. 3-144, Venkatagiri Konda Street, Bommuru, Rajahmundry, Andhra Pradesh 533124, India",
  hours: "Monday - Saturday: 9:30 AM - 7:00 PM",
  googleMapUrl: "https://www.google.com/maps/search/?api=1&query=Viswakarma+upvc+Bommuru+Rajahmundry",
  experienceYears: 25
};

export interface CategoryShowcaseItem {
  id: string;
  title: string;
  group: 'uPVC' | 'Aluminium' | 'Mesh' | 'Glass';
  benefit: string;
  priceGuide: string;
  image: string;
  href: string;
  imageFit?: 'cover' | 'contain';
}

// Complete category lineup with estimate-only reference ranges (see lib/data/dhatri-reference.md).
// Images are example/catalogue visuals, not completed project photos.
export const categoryShowcase: CategoryShowcaseItem[] = [
  {
    id: "cat-upvc-sliding-win",
    title: "uPVC Sliding Windows",
    group: "uPVC",
    benefit: "Space-saving horizontal tracks with brush seals for dust and noise control.",
    priceGuide: "Est. ₹450–₹600 / sq.ft*",
    image: "/images/cat-upvc.jpg",
    href: "/upvc/windows"
  },
  {
    id: "cat-upvc-casement-win",
    title: "uPVC Casement Windows",
    group: "uPVC",
    benefit: "Outward-opening sashes with friction stays for full airflow and tight sealing.",
    priceGuide: "Est. ₹450–₹600 / sq.ft*",
    image: "/images/upvc-casement.jpg",
    href: "/upvc/windows",
    imageFit: "contain"
  },
  {
    id: "cat-upvc-fixed-win",
    title: "uPVC Fixed Windows",
    group: "uPVC",
    benefit: "Sealed picture frames that maximize daylight for stairwells and elevations.",
    priceGuide: "Est. ₹300–₹450 / sq.ft*",
    image: "/images/casement-window.jpg",
    href: "/upvc/windows",
    imageFit: "contain"
  },
  {
    id: "cat-upvc-french-door",
    title: "uPVC French Doors",
    group: "uPVC",
    benefit: "Double-leaf glass doors with multi-point locks for sit-outs and garden openings.",
    priceGuide: "Est. ₹500–₹800 / sq.ft*",
    image: "/images/upvc-double-door.jpg",
    href: "/upvc/doors"
  },
  {
    id: "cat-upvc-sliding-door",
    title: "uPVC Sliding Doors",
    group: "uPVC",
    benefit: "Wide balcony sliders on reinforced tracks with toughened glass options.",
    priceGuide: "Est. ₹400–₹600 / sq.ft*",
    image: "/images/hero-poster.jpg",
    href: "/upvc/doors"
  },
  {
    id: "cat-upvc-panel-door",
    title: "uPVC Panel Doors",
    group: "uPVC",
    benefit: "Solid moisture-resistant doors for bathrooms, kitchens and utility rooms.",
    priceGuide: "Est. ₹7,500–₹9,500 / unit*",
    image: "/images/upvc-modern.jpg",
    href: "/upvc/doors"
  },
  {
    id: "cat-alu-win",
    title: "Aluminium Sliding & Casement",
    group: "Aluminium",
    benefit: "Slim architectural frames in anodized or powder-coated finishes for wide views.",
    priceGuide: "Est. ₹550–₹750 / sq.ft*",
    image: "/images/cat-aluminium.jpg",
    href: "/aluminium/windows"
  },
  {
    id: "cat-alu-door",
    title: "Aluminium Balcony Doors",
    group: "Aluminium",
    benefit: "Heavy-duty slimline sliding and folding doors built for large glass spans.",
    priceGuide: "Est. ₹650–₹900 / sq.ft*",
    image: "/images/glass-sliding-door.jpg",
    href: "/aluminium/doors"
  },
  {
    id: "cat-office-partition",
    title: "Office Partitions",
    group: "uPVC",
    benefit: "Fixed and glazed uPVC or aluminium partitions for clean, quiet workspaces.",
    priceGuide: "Est. ₹300–₹500 / sq.ft*",
    image: "/images/hero-poster.jpg",
    href: "/upvc/windows"
  },
  {
    id: "cat-mosquito-mesh",
    title: "Pleated & Sliding Mesh",
    group: "Mesh",
    benefit: "Foldable pleated, sliding and SS304 insect screens for windows and balcony doors.",
    priceGuide: "Est. ₹40–₹220 / sq.ft* add-on",
    image: "/images/cat-mesh.jpg",
    href: "/mesh/mosquito-mesh"
  },
  {
    id: "cat-glass-railing",
    title: "Glass Railing",
    group: "Glass",
    benefit: "Frameless toughened safety glass balustrades with SS spigot fittings.",
    priceGuide: "Final written quote on survey",
    image: "/images/cat-glass.jpg",
    href: "/glass-railing"
  },
  {
    id: "cat-elevation-glass",
    title: "Elevation Glass",
    group: "Glass",
    benefit: "Architectural glazing and curtain wall work for commercial and home facades.",
    priceGuide: "Final written quote on survey",
    image: "/images/cat-aluminium.jpg",
    href: "/elevation-work"
  }
];

export const serviceVerticals: ServiceVertical[] = [
  {
    id: "upvc",
    title: "uPVC Windows & Doors",
    slug: "upvc",
    description: "uPVC profiles with thermal insulation, sound reduction, water-tight sealing and multi-point locking security. Custom sizes for homes and villas in Rajahmundry.",
    image: "/images/cat-upvc.jpg",
    system: "upvc",
    features: ["Profile Warranty Support", "Multi-point Locking Systems", "Steel Reinforcement Core", "Sound Insulation", "Low Maintenance"]
  },
  {
    id: "aluminium",
    title: "Aluminium Windows & Doors",
    slug: "aluminium",
    description: "Slim aluminium systems for large openings and modern elevations, fabricated to size at our Bommuru workshop.",
    image: "/images/cat-aluminium.jpg",
    system: "aluminium",
    features: ["Slim Profiles", "Large Opening Options", "Anodized & Powder Coated Finishes", "Strong Structural Frames"]
  },
  {
    id: "mesh",
    title: "Mosquito Mesh Systems",
    slug: "mosquito-mesh",
    description: "Pleated, sliding and roll-up mosquito mesh fitted into window and door profiles, including wide balcony doors.",
    image: "/images/cat-mesh.jpg",
    system: "mesh",
    features: ["Pleated, Sliding & Roll-up systems", "Stainless Steel Mesh Options", "Fiberglass Mesh", "Smooth Operation"]
  },
  {
    id: "glass",
    title: "Glass Railing & Structural Glass",
    slug: "glass-railing",
    description: "Frameless glass railings for balconies, elevation glass and toughened glass work, measured and installed by our team.",
    image: "/images/cat-glass.jpg",
    system: "glass",
    features: ["Toughened & Laminated Safety Glass", "Stainless Steel Fittings", "Balcony Glass Railing", "Elevation Glass"]
  }
];

// Example system photos (supplier catalogue & representative images). Replace with real job photos as collected; do not present as completed projects.
export const projectsList: Project[] = [
  {
    id: "sys-1",
    title: "uPVC Sliding Windows",
    description: "Custom uPVC sliding windows with steel reinforcement and multi-point locking, made to your opening size.",
    image: "/images/cat-upvc.jpg",
    category: "upvc",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "uPVC Windows & Doors", series: "60mm / 80mm Sliding", glass: "Toughened Glass Options", color: "White / Colour Options" }
  },
  {
    id: "sys-2",
    title: "uPVC Casement Windows",
    description: "Outward-opening casement windows with friction stays and tight compression sealing.",
    image: "/images/upvc-casement.jpg",
    category: "upvc",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "uPVC Windows", series: "60mm / 80mm Casement", glass: "Single / DGU Options", color: "White / Wood Finishes" }
  },
  {
    id: "sys-3",
    title: "uPVC French Double Doors",
    description: "Classic double-leaf French doors with fixed side panels and multi-point security locks.",
    image: "/images/upvc-double-door.jpg",
    category: "upvc",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "uPVC Doors", series: "80mm / 88mm Heavy", glass: "Toughened Safety Glass", color: "White / Colour Options" }
  },
  {
    id: "sys-4",
    title: "Aluminium Sliding Windows & Doors",
    description: "Slim aluminium sliding systems for balconies, wide spans and modern elevations.",
    image: "/images/cat-aluminium.jpg",
    category: "aluminium",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "Aluminium Systems", series: "50mm / 90mm Slimline", glass: "Toughened Glass Options", color: "Anodized / Powder Coated" }
  },
  {
    id: "sys-5",
    title: "Aluminium Balcony Patio Door",
    description: "Wide-pane aluminium patio door with smooth rollers and slim architectural frames.",
    image: "/images/glass-sliding-door.jpg",
    category: "aluminium",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "Aluminium Doors", series: "90mm / 120mm Heavy", glass: "Toughened / DGU Options", color: "Anodized / Powder Coated" }
  },
  {
    id: "sys-6",
    title: "Pleated Mosquito Mesh",
    description: "Collapsible pleated insect screen integrated into balcony sliding doors and windows.",
    image: "/images/cat-mesh.jpg",
    category: "mesh",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "Mosquito Mesh", series: "Pleated Folding Track", glass: "N/A (Mesh Screen)", color: "White / Dark Grey" }
  },
  {
    id: "sys-7",
    title: "SS304 Stainless Steel Mesh",
    description: "Heavy-duty rust-resistant stainless steel mesh for windows and doors requiring extra durability.",
    image: "/images/ss-mesh.jpg",
    category: "mesh",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "Mosquito Mesh", series: "SS304 Security Mesh", glass: "N/A (Mesh Screen)", color: "Steel Grey" }
  },
  {
    id: "sys-8",
    title: "Frameless Glass Railing",
    description: "Balcony glass railing with stainless steel spigot fittings and toughened safety glass.",
    image: "/images/cat-glass.jpg",
    category: "glass",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "Frameless Glass Railing", series: "SS316 Spigot Fittings", glass: "Laminated Toughened Glass", color: "Clear / Tinted" }
  }
];

// Verified public rating only. Add named customer reviews here as they are collected.
export const testimonialsList: Testimonial[] = [
  {
    id: "t-justdial",
    name: "Justdial Customers",
    role: "Public listing rating",
    content: "Rated 4.6 from 6 ratings on Justdial for aluminium window work in Bommuru, Rajahmundry.",
    rating: 5,
    location: "Bommuru, Rajahmundry",
    projectType: "Aluminium Windows"
  }
];

export const faqsList: FAQ[] = [
  {
    id: "faq-1",
    question: "What is the difference between uPVC and Aluminium windows?",
    answer: "uPVC is excellent for thermal insulation, energy efficiency, and noise reduction at a lower relative cost, making it ideal for residential rooms. Aluminium offers higher structural strength, allowing for slimmer frames and much larger glass panes, which makes it suitable for massive sliding balcony doors.",
    category: "general"
  },
  {
    id: "faq-2",
    question: "How long does a typical home installation take?",
    answer: "Once site measurements are finalized, custom fabrication at our Bommuru workshop typically takes about 7 to 10 days. Installation is usually completed within 1 to 2 days depending on the number of units. We confirm the exact timeline with your quotation.",
    category: "installation"
  },
  {
    id: "faq-3",
    question: "Do you offer soundproofing glass?",
    answer: "Yes. For noise reduction we can quote double glazed units or laminated glass options. Send your opening sizes on WhatsApp and we will recommend the right glass for your road-facing rooms.",
    category: "upvc"
  },
  {
    id: "faq-4",
    question: "What warranty do you provide on your profiles?",
    answer: "Warranty terms depend on the profile and hardware grade you choose. We confirm the exact profile, hardware and gasket warranty in writing with your final quotation, before you pay.",
    category: "general"
  },
  {
    id: "faq-5",
    question: "Do you remove old wooden or steel windows?",
    answer: "Yes, we offer replacement services. Our team can dismantle existing wooden, steel or old aluminium windows, clear the opening and install the new frames. Mention it during site measurement so it is included in the quote.",
    category: "installation"
  },
  {
    id: "faq-6",
    question: "How do I get a price quote?",
    answer: "Call +91 73370 13989 or WhatsApp +91 95056 83584 with your area and approximate window sizes or photos. Site measurement in Rajahmundry is free, and the final quotation is given in writing after measurement.",
    category: "general"
  },
  {
    id: "faq-7",
    question: "Which areas around Rajahmundry do you cover for free site measurement?",
    answer: "We provide free site measurement in Rajahmundry including Bommuru, Dowleswaram, Katheru, Morampudi, Danavaipeta, Aryapuram, Lalacheruvu and Hukumpeta, and also serve nearby areas such as Rajanagaram, Diwancheruvu, Vemagiri, Kadiyam and Korukonda.",
    category: "general"
  },
  {
    id: "faq-8",
    question: "Can mosquito mesh be added to sliding windows and balcony doors?",
    answer: "Yes. We fit pleated, sliding and roll-up mosquito mesh options into uPVC and aluminium window and door profiles, including wide balcony openings. Share photos of your existing frame on WhatsApp to confirm compatibility.",
    category: "general"
  }
];

export const serviceAreas: ServiceArea[] = [
  {
    id: "sa-1",
    city: "Rajahmundry",
    areas: ["Bommuru", "Dowleswaram", "Katheru", "Morampudi", "Danavaipeta", "Aryapuram", "Lalacheruvu", "Hukumpeta"],
    isMajor: true
  },
  {
    id: "sa-2",
    city: "Nearby Areas",
    areas: ["Rajanagaram", "Diwancheruvu", "Vemagiri", "Kadiyam", "Korukonda"],
    isMajor: false
  }
];
