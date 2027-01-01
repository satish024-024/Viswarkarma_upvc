import {
  ProductType,
  ProductSeries,
  ColorOption,
  GlassOption,
  MeshOption,
  HardwareOption,
  ProductCategory,
} from '../types';

export const TYPE_CATEGORIES: {
  id: ProductCategory;
  label: string;
  description: string;
}[] = [
  { id: 'windows', label: 'Windows', description: 'Sliding, casement, fixed & more' },
  { id: 'doors', label: 'Doors', description: 'Balcony, French, bi-fold & panel' },
  { id: 'mesh', label: 'Mesh', description: 'Pleated, sliding & SS304 screens' },
  { id: 'glass', label: 'Glass', description: 'Railings, shower & facade glass' },
];

// All 37 catalogue designs with exact catalogue imagery and lower-mid India 2026-27 estimate rates.
export const productTypes: ProductType[] = [
  // ── uPVC Windows (12) ────────────────────────────────────────────────────────
  {
    id: "upvc-sliding-window",
    name: "uPVC Sliding Windows",
    family: "upvc",
    category: "windows",
    description: "Space-saving horizontal sliding panels with interlocking brush seals.",
    basePricePerSqFt: 500,
    priceRangeLabel: "Est. ₹450–₹600 / sq.ft*",
    image: "/images/cat-upvc.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "88mm_series"],
  },
  {
    id: "upvc-3track-mesh-slider",
    name: "uPVC 3-Track Mesh Sliding Windows",
    family: "upvc",
    category: "windows",
    description: "2 glass shutters + 1 built-in mosquito mesh shutter on a 3-track frame.",
    basePricePerSqFt: 620,
    priceRangeLabel: "Est. ₹550–₹720 / sq.ft*",
    image: "/images/upvc-3track-mesh.jpg",
    supportedSeries: ["80mm_series", "88mm_series", "112mm_series"],
  },
  {
    id: "upvc-casement-window",
    name: "uPVC Casement Windows",
    family: "upvc",
    category: "windows",
    description: "Classic side-hung openable window that swings outward for full ventilation.",
    basePricePerSqFt: 620,
    priceRangeLabel: "Est. ₹550–₹750 / sq.ft*",
    image: "/images/upvc-casement.jpg",
    imageFit: "contain",
    supportedSeries: ["60mm_series", "80mm_series", "88mm_series"],
  },
  {
    id: "upvc-tilt-turn-window",
    name: "uPVC Tilt & Turn Windows",
    family: "upvc",
    category: "windows",
    description: "Dual-action window: tilt inward for airflow or turn fully open for cleaning.",
    basePricePerSqFt: 780,
    priceRangeLabel: "Est. ₹700–₹900 / sq.ft*",
    image: "/images/upvc-tilt-turn.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "88mm_series"],
  },
  {
    id: "upvc-top-hung-window",
    name: "uPVC Top-Hung / Awning Windows",
    family: "upvc",
    category: "windows",
    description: "Top-hinged outward opening shutter that keeps light rain out while ventilating.",
    basePricePerSqFt: 620,
    priceRangeLabel: "Est. ₹550–₹720 / sq.ft*",
    image: "/images/upvc-top-hung.jpg",
    supportedSeries: ["60mm_series", "80mm_series"],
  },
  {
    id: "upvc-bay-window",
    name: "uPVC Bay Windows",
    family: "upvc",
    category: "windows",
    description: "Angled three- or five-panel projecting window adding daylight and ledge space.",
    basePricePerSqFt: 920,
    priceRangeLabel: "Est. ₹800–₹1,100 / sq.ft*",
    image: "/images/upvc-bay-window.jpg",
    supportedSeries: ["80mm_series", "88mm_series"],
  },
  {
    id: "upvc-arch-window",
    name: "uPVC Arch Windows",
    family: "upvc",
    category: "windows",
    description: "Custom heat-bent curved-top uPVC windows for arched villa elevations.",
    basePricePerSqFt: 920,
    priceRangeLabel: "Est. ₹800–₹1,100 / sq.ft*",
    image: "/images/upvc-arch-window.jpg",
    supportedSeries: ["60mm_series", "80mm_series"],
  },
  {
    id: "upvc-georgian-bar-window",
    name: "uPVC Georgian Bar Windows",
    family: "upvc",
    category: "windows",
    description: "Classic colonial multi-pane grid look sealed inside low-maintenance frames.",
    basePricePerSqFt: 920,
    priceRangeLabel: "Est. ₹800–₹1,100 / sq.ft*",
    image: "/images/upvc-georgian-bar.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "88mm_series"],
  },
  {
    id: "upvc-fixed-window",
    name: "uPVC Fixed Windows",
    family: "upvc",
    category: "windows",
    description: "Non-opening glass panel sealed directly inside a frame for maximum daylight.",
    basePricePerSqFt: 400,
    priceRangeLabel: "Est. ₹350–₹500 / sq.ft*",
    image: "/images/upvc-fixed-window.jpg",
    supportedSeries: ["60mm_series", "80mm_series"],
  },
  {
    id: "upvc-floor-to-ceiling-fixed",
    name: "Floor-to-Ceiling Fixed Glass Window",
    family: "upvc",
    category: "windows",
    description: "Full-height architectural picture window spanning from floor slab to ceiling.",
    basePricePerSqFt: 440,
    priceRangeLabel: "Est. ₹380–₹520 / sq.ft*",
    image: "/images/floor-ceiling-fixed.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "88mm_series"],
  },
  {
    id: "upvc-corner-window",
    name: "uPVC Corner Glass Windows",
    family: "upvc",
    category: "windows",
    description: "Two windows meeting at a 90° corner for wide panoramic daylight.",
    basePricePerSqFt: 920,
    priceRangeLabel: "Est. ₹800–₹1,100 / sq.ft*",
    image: "/images/upvc-corner-window.jpg",
    supportedSeries: ["80mm_series", "88mm_series"],
  },
  {
    id: "upvc-bathroom-ventilator",
    name: "uPVC Bathroom Ventilator / Louver",
    family: "upvc",
    category: "windows",
    description: "Moisture-proof frosted louver window with optional exhaust fan cutout.",
    basePricePerSqFt: 350,
    priceRangeLabel: "Est. ₹300–₹420 / sq.ft*",
    image: "/images/upvc-ventilator.jpg",
    supportedSeries: ["60mm_series"],
  },

  // ── uPVC Doors (6) ───────────────────────────────────────────────────────────
  {
    id: "upvc-french-door",
    name: "uPVC French Doors",
    family: "upvc",
    category: "doors",
    description: "Double-leaf swing door with multi-point locks for sit-outs and terraces.",
    basePricePerSqFt: 680,
    priceRangeLabel: "Est. ₹600–₹850 / sq.ft*",
    image: "/images/upvc-double-door.jpg",
    supportedSeries: ["80mm_series", "88mm_series"],
  },
  {
    id: "upvc-sliding-door",
    name: "uPVC Sliding Doors",
    family: "upvc",
    category: "doors",
    description: "Wide balcony doors sliding on heavy-duty reinforced tracks.",
    basePricePerSqFt: 580,
    priceRangeLabel: "Est. ₹500–₹750 / sq.ft*",
    image: "/images/hero-poster.jpg",
    supportedSeries: ["80mm_series", "88mm_series", "112mm_series"],
  },
  {
    id: "upvc-slide-fold-door",
    name: "uPVC Slide & Fold (Bi-Fold) Doors",
    family: "upvc",
    category: "doors",
    description: "Concertina folding glass door stacking panels aside to open up to 90% width.",
    basePricePerSqFt: 900,
    priceRangeLabel: "Est. ₹800–₹1,050 / sq.ft*",
    image: "/images/upvc-slide-fold.jpg",
    supportedSeries: ["80mm_series", "88mm_series", "112mm_series"],
  },
  {
    id: "upvc-lift-slide-door",
    name: "uPVC Lift & Slide Doors",
    family: "upvc",
    category: "doors",
    description: "Heavy-duty lift-and-slide patio door for tall spans with airtight sealing.",
    basePricePerSqFt: 950,
    priceRangeLabel: "Est. ₹850–₹1,150 / sq.ft*",
    image: "/images/glass-sliding-door.jpg",
    supportedSeries: ["88mm_series", "112mm_series"],
  },
  {
    id: "upvc-panel-door",
    name: "uPVC Panel Doors",
    family: "upvc",
    category: "doors",
    pricingMode: "per_unit",
    description: "Solid moisture-proof panel door for bathrooms, kitchens and utility rooms.",
    basePricePerSqFt: 8200,
    priceRangeLabel: "Est. ₹7,500–₹9,500 / unit*",
    image: "/images/upvc-panel-door.jpg",
    supportedSeries: ["60mm_series", "80mm_series"],
  },
  {
    id: "upvc-main-entrance-panel",
    name: "uPVC Main Entrance Panel Door",
    family: "upvc",
    category: "doors",
    pricingMode: "per_unit",
    description: "Steel-reinforced decorative entrance panel door with multi-point lock.",
    basePricePerSqFt: 11500,
    priceRangeLabel: "Est. ₹9,500–₹14,500 / unit*",
    image: "/images/upvc-main-door.jpg",
    supportedSeries: ["80mm_series", "88mm_series"],
  },

  // ── Aluminium Windows & Partitions (4) ───────────────────────────────────────
  {
    id: "aluminium-sliding-window",
    name: "Aluminium Sliding Windows (38mm)",
    family: "aluminium",
    category: "windows",
    description: "Slimline 38mm architectural aluminium sliding profiles with integrated tracks.",
    basePricePerSqFt: 520,
    priceRangeLabel: "Est. ₹450–₹650 / sq.ft*",
    image: "/images/cat-aluminium.jpg",
    supportedSeries: ["alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "aluminium-casement-window",
    name: "Aluminium Casement Windows",
    family: "aluminium",
    category: "windows",
    description: "Flush architectural casement window with stainless steel friction hinges.",
    basePricePerSqFt: 680,
    priceRangeLabel: "Est. ₹600–₹820 / sq.ft*",
    image: "/images/aluminium-casement-window.jpg",
    supportedSeries: ["alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "aluminium-slim-window",
    name: "Slim Architectural Aluminium System",
    family: "aluminium",
    category: "windows",
    description: "Minimal-sightline slim aluminium window & sliding wall system.",
    basePricePerSqFt: 1180,
    priceRangeLabel: "Est. ₹1,000–₹1,450 / sq.ft*",
    image: "/images/aluminium-slim-window.jpg",
    supportedSeries: ["alu_90mm_series", "alu_120mm_series"],
  },
  {
    id: "office-partitions",
    name: "Office Glass Partitions",
    family: "aluminium",
    category: "windows",
    description: "Slim-framed glazed cabin walls for offices, clinics and study rooms.",
    basePricePerSqFt: 380,
    priceRangeLabel: "Est. ₹300–₹450 / sq.ft*",
    image: "/images/office-partitions.jpg",
    supportedSeries: ["alu_50mm_series", "alu_90mm_series"],
  },

  // ── Aluminium Doors (2) ──────────────────────────────────────────────────────
  {
    id: "aluminium-balcony-door",
    name: "Aluminium Balcony Sliding Doors",
    family: "aluminium",
    category: "doors",
    description: "Large-pane sliding patio doors with low thresholds and heavy rollers.",
    basePricePerSqFt: 750,
    priceRangeLabel: "Est. ₹650–₹950 / sq.ft*",
    image: "/images/aluminium-balcony-door.jpg",
    supportedSeries: ["alu_90mm_series", "alu_120mm_series"],
  },
  {
    id: "aluminium-folding-door",
    name: "Aluminium Folding (Bi-Fold) Doors",
    family: "aluminium",
    category: "doors",
    description: "Heavy-duty folding glass door system for balconies, decks and terraces.",
    basePricePerSqFt: 1020,
    priceRangeLabel: "Est. ₹900–₹1,200 / sq.ft*",
    image: "/images/aluminium-folding-door.jpg",
    supportedSeries: ["alu_90mm_series", "alu_120mm_series"],
  },

  // ── Mesh (9 — works with uPVC & Aluminium) ──────────────────────────────────
  {
    id: "fixed-fiberglass-mesh",
    name: "Fixed Fiberglass Frame Mesh",
    family: "upvc",
    category: "mesh",
    universalFamily: true,
    description: "Budget clear-view fiberglass insect screen in a slim fixed frame.",
    basePricePerSqFt: 85,
    priceRangeLabel: "Est. ₹60–₹120 / sq.ft*",
    image: "/images/mesh-fixed-fiberglass.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "velcro-magnetic-mesh",
    name: "Velcro / Magnetic Mosquito Mesh",
    family: "upvc",
    category: "mesh",
    universalFamily: true,
    description: "Washable removable fiberglass or polyester mesh with velcro/magnetic strip.",
    basePricePerSqFt: 95,
    priceRangeLabel: "Est. ₹75–₹120 / sq.ft*",
    image: "/images/mesh-velcro-magnetic.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "sliding-framed-mesh",
    name: "Sliding Framed Mesh",
    family: "upvc",
    category: "mesh",
    universalFamily: true,
    description: "Smooth roller-mounted mesh shutter on a dedicated sliding window track.",
    basePricePerSqFt: 175,
    priceRangeLabel: "Est. ₹120–₹250 / sq.ft*",
    image: "/images/mesh-sliding-framed.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "openable-hinged-mesh",
    name: "Openable / Hinged Mesh",
    family: "upvc",
    category: "mesh",
    universalFamily: true,
    description: "Swinging hinged mesh shutter for main, utility, and balcony doors.",
    basePricePerSqFt: 250,
    priceRangeLabel: "Est. ₹180–₹350 / sq.ft*",
    image: "/images/mesh-openable-hinged.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "pleated-retractable-mesh",
    name: "Pleated Retractable Mesh",
    family: "upvc",
    category: "mesh",
    universalFamily: true,
    description: "Accordion folding mesh in a slim cassette for wide balcony openings.",
    basePricePerSqFt: 360,
    priceRangeLabel: "Est. ₹280–₹500 / sq.ft*",
    image: "/images/mesh-pleated-retractable.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "roller-retractable-mesh",
    name: "Roller Retractable Mesh",
    family: "upvc",
    category: "mesh",
    universalFamily: true,
    description: "Spring-loaded pull-down mesh housed inside a compact top roller box.",
    basePricePerSqFt: 330,
    priceRangeLabel: "Est. ₹250–₹450 / sq.ft*",
    image: "/images/mesh-roller-retractable.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "ss304-security-mesh-door",
    name: "SS304 Security Mesh Door",
    family: "upvc",
    category: "mesh",
    universalFamily: true,
    description: "Heavy-duty rust-proof SS304 steel wire security screen for doors & windows.",
    basePricePerSqFt: 480,
    priceRangeLabel: "Est. ₹350–₹650 / sq.ft*",
    image: "/images/mesh-ss304-security.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "aluminium-mesh",
    name: "Aluminium Mesh Window & Door",
    family: "aluminium",
    category: "mesh",
    universalFamily: true,
    description: "Rigid, rust-free aluminium wire insect mesh in powder-coated frames.",
    basePricePerSqFt: 215,
    priceRangeLabel: "Est. ₹150–₹300 / sq.ft*",
    image: "/images/mesh-aluminium.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "polyester-pleated-mesh",
    name: "Polyester Pleated Mesh",
    family: "upvc",
    category: "mesh",
    universalFamily: true,
    description: "UV-resistant accordion pleated polyester insect screen for balconies & rooms.",
    basePricePerSqFt: 315,
    priceRangeLabel: "Est. ₹250–₹400 / sq.ft*",
    image: "/images/mesh-polyester-pleated.jpg",
    supportedSeries: ["60mm_series", "80mm_series", "alu_50mm_series", "alu_90mm_series"],
  },

  // ── Glass (4 — works with uPVC & Aluminium) ──────────────────────────────────
  {
    id: "glass-railing",
    name: "Frameless Glass Railing",
    family: "aluminium",
    category: "glass",
    universalFamily: true,
    description: "10–12mm toughened or laminated glass balcony and staircase safety railings.",
    basePricePerSqFt: 720,
    priceRangeLabel: "Est. ₹650–₹850 / sq.ft*",
    image: "/images/cat-glass.jpg",
    supportedSeries: ["alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "glass-shower-partition",
    name: "Frameless Glass Shower Partition",
    family: "aluminium",
    category: "glass",
    universalFamily: true,
    description: "8–10mm toughened glass wet/dry bathroom separator with SS304 fittings.",
    basePricePerSqFt: 520,
    priceRangeLabel: "Est. ₹450–₹650 / sq.ft*",
    image: "/images/glass-shower-partition.jpg",
    supportedSeries: ["alu_50mm_series", "alu_90mm_series"],
  },
  {
    id: "balcony-glass-enclosure",
    name: "Balcony Glass Enclosure",
    family: "aluminium",
    category: "glass",
    universalFamily: true,
    description: "Full-height sliding or fixed toughened glass barrier against rain and dust.",
    basePricePerSqFt: 750,
    priceRangeLabel: "Est. ₹650–₹920 / sq.ft*",
    image: "/images/balcony-glass-enclosure.jpg",
    supportedSeries: ["alu_90mm_series", "alu_120mm_series"],
  },
  {
    id: "elevation-glass",
    name: "Elevation Glass & Facade",
    family: "aluminium",
    category: "glass",
    universalFamily: true,
    pricingMode: "quote_only",
    description: "Curtain wall glazing and spider-fitted exterior glass facades.",
    basePricePerSqFt: 0,
    priceRangeLabel: "Quote on survey",
    image: "/images/elevation-glass.jpg",
    supportedSeries: ["alu_90mm_series", "alu_120mm_series"],
  },
];

export const productSeries: ProductSeries[] = [
  // uPVC Series
  {
    id: "60mm_series",
    name: "60mm Series",
    family: "upvc",
    description: "Standard multi-chamber profile system.",
    thickness: "60mm",
    priceModifierPerSqFt: 0
  },
  {
    id: "80mm_series",
    name: "80mm Series",
    family: "upvc",
    description: "Medium width profile for enhanced structural stability.",
    thickness: "80mm",
    priceModifierPerSqFt: 60
  },
  {
    id: "88mm_series",
    name: "88mm Series",
    family: "upvc",
    description: "Heavy-duty architectural profile width.",
    thickness: "88mm",
    priceModifierPerSqFt: 120
  },
  {
    id: "112mm_series",
    name: "112mm Series",
    family: "upvc",
    description: "Multi-track sliding profile configuration.",
    thickness: "112mm",
    priceModifierPerSqFt: 200
  },
  
  // Aluminium Series
  {
    id: "alu_50mm_series",
    name: "50mm Series",
    family: "aluminium",
    description: "Standard slimline profile system.",
    thickness: "50mm",
    priceModifierPerSqFt: 0
  },
  {
    id: "alu_90mm_series",
    name: "90mm Series",
    family: "aluminium",
    description: "Thermally-broken profile system.",
    thickness: "90mm",
    priceModifierPerSqFt: 140
  },
  {
    id: "alu_120mm_series",
    name: "120mm Series",
    family: "aluminium",
    description: "Heavy-duty lift-and-slide profile configuration.",
    thickness: "120mm",
    priceModifierPerSqFt: 280
  }
];

export const colorOptions: ColorOption[] = [
  {
    id: "white",
    name: "Classic White",
    hex: "#ffffff",
    priceMultiplier: 1.0,
    description: "Standard clean, high-gloss UV-stabilized white. Low maintenance.",
    isWoodGrain: false
  },
  {
    id: "anthracite",
    name: "Anthracite Grey",
    hex: "#374151",
    priceMultiplier: 1.20,
    description: "Premium matte charcoal finish. Fits modern industrial styles.",
    isWoodGrain: false
  },
  {
    id: "golden_oak",
    name: "Golden Oak",
    hex: "#854d0e",
    priceMultiplier: 1.25,
    description: "Textured realistic golden wood grain finish. Combines wooden aesthetic with uPVC durability.",
    isWoodGrain: true
  },
  {
    id: "walnut",
    name: "Walnut Wood",
    hex: "#451a03",
    priceMultiplier: 1.28,
    description: "Dark, premium textured walnut wood grain. Looks indistinguishable from timber.",
    isWoodGrain: true
  }
];

export const glassOptions: GlassOption[] = [
  {
    id: "single_5mm_clear",
    name: "5mm Single Clear Glass",
    description: "Standard clear glass suitable for budget windows.",
    priceModifierPerSqFt: 0
  },
  {
    id: "single_6mm_toughened",
    name: "6mm Toughened Safety Glass",
    description: "Heat-treated safety glass for stronger doors and large window panes.",
    priceModifierPerSqFt: 100
  },
  {
    id: "dgu_20mm_clear",
    name: "20mm DGU Double Glazing (6+8Ar+6)",
    description: "Double glazed unit with argon gas infill. Drastically reduces heat gain and noise.",
    priceModifierPerSqFt: 200
  },
  {
    id: "dgu_24mm_toughened",
    name: "24mm DGU Toughened Laminated",
    description: "Double glazed safety glass, perfect for absolute silence and safety.",
    priceModifierPerSqFt: 300
  },
  {
    id: "frosted_6mm",
    name: "6mm Frosted Privacy Glass",
    description: "Acid-etched obscure safety glass, ideal for bathrooms and partitions.",
    priceModifierPerSqFt: 90
  }
];

export const meshOptions: MeshOption[] = [
  {
    id: "none",
    name: "No Mosquito Mesh",
    description: "Standard glass frame without integrated flyscreens.",
    priceModifierPerSqFt: 0
  },
  {
    id: "fiberglass",
    name: "Fiberglass Invisible Mesh",
    description: "Flexible, high-visibility dark grey mesh. Blends in and keeps out bugs.",
    priceModifierPerSqFt: 60 // Lower-mid of ₹40–₹90 estimate
  },
  {
    id: "ss304_mesh",
    name: "SS304 Stainless Steel Shield",
    description: "High-tensile, heavy-duty stainless steel wire mesh.",
    priceModifierPerSqFt: 185 // Lower-mid of ₹150–₹250 estimate
  },
  {
    id: "pleated_mesh",
    name: "Premium Pleated Mesh",
    description: "Collapsible zigzag folding mesh. Folds out of sight when open.",
    priceModifierPerSqFt: 220 // Lower-mid of ₹180–₹280 estimate
  }
];

export const hardwareOptions: HardwareOption[] = [
  {
    id: "standard",
    name: "Standard Lock & Handles",
    description: "High-quality single-point locks with heavy-duty handles.",
    priceModifierPerUnit: 0
  },
  {
    id: "premium",
    name: "Premium Multi-Point Security",
    description: "Espagnolette multi-point locks that latch at 3 positions.",
    priceModifierPerUnit: 1200
  },
  {
    id: "luxury_key",
    name: "Luxury Key-Locking Architectural",
    description: "Key-locking handles with internal friction stays.",
    priceModifierPerUnit: 2600
  }
];
