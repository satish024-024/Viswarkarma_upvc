import { BusinessSettings, ServiceVertical, Project, Testimonial, FAQ, ServiceArea } from '@/types/entities';

// Canonical business facts. Keep identical on Google Business Profile and Justdial.
export const businessSettings: BusinessSettings = {
  name: "Viswakarma uPVC & Aluminium",
  tagline: "25+ Years of Custom Fabrication & Installation in Rajahmundry",
  phone: "+91 73370 13989",
  whatsapp: "+919505683584",
  email: "",
  address: "Door No. 3-144, Venkatagiri Konda Street, Bommuru, Rajahmundry, Andhra Pradesh 533124, India",
  hours: "Monday - Saturday: 9:30 AM - 7:00 PM",
  googleMapUrl: "https://www.google.com/maps/search/?api=1&query=Viswakarma+upvc+Bommuru+Rajahmundry",
  experienceYears: 25
};

export const serviceVerticals: ServiceVertical[] = [
  {
    id: "upvc",
    title: "uPVC Windows & Doors",
    slug: "upvc",
    description: "uPVC profiles with thermal insulation, sound reduction, water-tight sealing and multi-point locking security. Custom sizes for homes and villas in Rajahmundry.",
    image: "https://5.imimg.com/data5/RU/GG/VF/SELLER-64612523/upvc-sliding-window-profiles-500x500.jpg",
    system: "upvc",
    features: ["Profile Warranty Support", "Multi-point Locking Systems", "Steel Reinforcement Core", "Sound Insulation", "Low Maintenance"]
  },
  {
    id: "aluminium",
    title: "Aluminium Windows & Doors",
    slug: "aluminium",
    description: "Slim aluminium systems for large openings and modern elevations, fabricated to size at our Bommuru workshop.",
    image: "https://5.imimg.com/data5/QG/ME/JW/SELLER-64612523/upvc-casement-window-500x500.jpg",
    system: "aluminium",
    features: ["Slim Profiles", "Large Opening Options", "Anodized & Powder Coated Finishes", "Strong Structural Frames"]
  },
  {
    id: "mesh",
    title: "Mosquito Mesh Systems",
    slug: "mosquito-mesh",
    description: "Pleated, sliding and roll-up mosquito mesh fitted into window and door profiles, including wide balcony doors.",
    image: "https://5.imimg.com/data5/SU/TW/MD/SELLER-64612523/heavy-duty-adjustable-copper-wheel-roller-500x500.jpg",
    system: "mesh",
    features: ["Pleated, Sliding & Roll-up systems", "Stainless Steel Mesh Options", "Fiberglass Mesh", "Smooth Operation"]
  },
  {
    id: "glass",
    title: "Glass Railing & Structural Glass",
    slug: "glass-railing",
    description: "Frameless glass railings for balconies, elevation glass and toughened glass work, measured and installed by our team.",
    image: "https://5.imimg.com/data5/NM/TM/OQ/SELLER-64612523/toughened-glass-sliding-door-500x500.jpg",
    system: "glass",
    features: ["Toughened & Laminated Safety Glass", "Stainless Steel Fittings", "Balcony Glass Railing", "Elevation Glass"]
  }
];

// Example systems we fabricate. Replace with real job photos and areas as they are collected.
export const projectsList: Project[] = [
  {
    id: "sys-1",
    title: "uPVC Sliding Windows",
    description: "Custom uPVC sliding windows with steel reinforcement and multi-point locking, made to your opening size.",
    image: "https://5.imimg.com/data5/MM/LH/JN/SELLER-64612523/upvc-modern-windows-500x500.jpg",
    category: "upvc",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "uPVC Windows & Doors", series: "Premium Sliding", glass: "Toughened Glass Options", color: "White / Colour Options" }
  },
  {
    id: "sys-2",
    title: "Aluminium Sliding Windows",
    description: "Slim aluminium sliding systems for balconies and large openings.",
    image: "https://5.imimg.com/data5/QR/VY/TK/SELLER-64612523/casement-window-500x500.jpeg",
    category: "aluminium",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "Aluminium Systems", series: "Slimline Sliding", glass: "Toughened Glass Options", color: "Anodized / Powder Coated" }
  },
  {
    id: "sys-3",
    title: "Frameless Glass Railing",
    description: "Balcony glass railing with stainless steel fittings and toughened safety glass.",
    image: "https://5.imimg.com/data5/NM/TM/OQ/SELLER-64612523/toughened-glass-sliding-door-500x500.jpg",
    category: "glass",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "Frameless Glass Railing", series: "SS Fittings", glass: "Toughened Safety Glass", color: "Clear / Tinted" }
  },
  {
    id: "sys-4",
    title: "Sliding Doors With Pleated Mesh",
    description: "Wide sliding doors with integrated pleated mosquito mesh for balcony openings.",
    image: "https://5.imimg.com/data5/AL/LI/CS/SELLER-64612523/upvc-glass-double-door-500x500.jpg",
    category: "upvc",
    location: "Rajahmundry",
    completedYear: 2026,
    specs: { system: "uPVC Sliding Doors", series: "Multi-Track Sliding", glass: "Toughened Glass Options", color: "White / Colour Options" }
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
