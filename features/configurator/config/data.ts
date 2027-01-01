import { ProductType, ProductSeries, ColorOption, GlassOption, MeshOption, HardwareOption } from '../types';

export const productTypes: ProductType[] = [
  {
    id: "sliding_window",
    name: "uPVC Sliding Window",
    family: "upvc",
    description: "Space-saving horizontal sliding panels with interlocking brush seals.",
    basePricePerSqFt: 500, // Lower-mid of ₹450–₹650 India 2026-27 estimate
    supportedSeries: ["60mm_series", "80mm_series", "88mm_series"]
  },
  {
    id: "three_track_mesh_window",
    name: "uPVC 3-Track Mesh Slider",
    family: "upvc",
    description: "2 glass shutters + 1 built-in mosquito mesh shutter on a 3-track frame.",
    basePricePerSqFt: 620, // Lower-mid of ₹550–₹800 estimate
    supportedSeries: ["80mm_series", "88mm_series", "112mm_series"]
  },
  {
    id: "casement_window",
    name: "uPVC Casement Window",
    family: "upvc",
    description: "Classic side-hung openable window that swings outward, offering 100% ventilation.",
    basePricePerSqFt: 620, // Lower-mid of ₹550–₹850 estimate
    supportedSeries: ["60mm_series", "80mm_series", "88mm_series"]
  },
  {
    id: "tilt_turn_window",
    name: "uPVC Tilt & Turn Window",
    family: "upvc",
    description: "Dual-action window: tilt inward for gentle airflow or turn fully open for cleaning.",
    basePricePerSqFt: 780, // Lower-mid of ₹700–₹1,000 estimate
    supportedSeries: ["60mm_series", "80mm_series", "88mm_series"]
  },
  {
    id: "top_hung_window",
    name: "uPVC Top-Hung / Awning",
    family: "upvc",
    description: "Top-hinged outward opening shutter that keeps light rain out while ventilating.",
    basePricePerSqFt: 620, // Lower-mid of ₹550–₹800 estimate
    supportedSeries: ["60mm_series", "80mm_series"]
  },
  {
    id: "ventilator_window",
    name: "Bathroom Ventilator / Louver",
    family: "upvc",
    description: "Compact moisture-proof bathroom louver window with optional exhaust fan cutout.",
    basePricePerSqFt: 350, // Lower-mid of ₹300–₹450 estimate
    supportedSeries: ["60mm_series"]
  },
  {
    id: "fixed_window",
    name: "Fixed Window / Partition",
    family: "upvc",
    description: "Non-operational picture window or office partition designed for maximum light.",
    basePricePerSqFt: 400, // Lower-mid of ₹350–₹550 estimate
    supportedSeries: ["60mm_series", "80mm_series"]
  },
  {
    id: "sliding_door",
    name: "uPVC Sliding Door",
    family: "upvc",
    description: "Wide balcony doors sliding on heavy-duty reinforced tracks.",
    basePricePerSqFt: 580, // Lower-mid of ₹500–₹900 estimate
    supportedSeries: ["80mm_series", "88mm_series", "112mm_series"]
  },
  {
    id: "openable_door",
    name: "uPVC French Double Door",
    family: "upvc",
    description: "Heavy-duty double-leaf swing door with multi-point lock cylinders.",
    basePricePerSqFt: 680, // Lower-mid of ₹600–₹950 estimate
    supportedSeries: ["80mm_series", "88mm_series"]
  },
  {
    id: "slide_fold_door",
    name: "uPVC Slide & Fold (Bi-Fold)",
    family: "upvc",
    description: "Concertina folding glass door that stacks panels aside for a wide open wall.",
    basePricePerSqFt: 900, // Lower-mid of ₹800–₹1,200 estimate
    supportedSeries: ["80mm_series", "88mm_series", "112mm_series"]
  },
  {
    id: "lift_slide_door",
    name: "uPVC Lift & Slide Door",
    family: "upvc",
    description: "Heavy-duty lift-and-slide patio door for tall spans with airtight sealing.",
    basePricePerSqFt: 950, // Lower-mid of ₹800–₹1,200 estimate
    supportedSeries: ["88mm_series", "112mm_series"]
  },

  // Aluminium equivalents (India 2026-27 lower-mid estimates)
  {
    id: "alu_sliding_window",
    name: "Aluminium Sliding (38mm)",
    family: "aluminium",
    description: "Slimline 38mm architectural aluminium sliding profiles with integrated tracks.",
    basePricePerSqFt: 520, // Lower-mid of ₹450–₹750 estimate
    supportedSeries: ["alu_50mm_series", "alu_90mm_series"]
  },
  {
    id: "alu_casement_window",
    name: "Aluminium Casement Window",
    family: "aluminium",
    description: "Flush architectural casement window with friction hinges.",
    basePricePerSqFt: 680, // Lower-mid of ₹600–₹950 estimate
    supportedSeries: ["alu_50mm_series", "alu_90mm_series"]
  },
  {
    id: "alu_slim_system",
    name: "Slim Architectural System",
    family: "aluminium",
    description: "Minimal-sightline slim aluminium window & sliding wall system for modern homes.",
    basePricePerSqFt: 1180, // Lower-mid of ₹1,000–₹1,800 estimate
    supportedSeries: ["alu_90mm_series", "alu_120mm_series"]
  },
  {
    id: "alu_fixed_window",
    name: "Aluminium Fixed / Partition",
    family: "aluminium",
    description: "Slim frame fixed picture window or office glass partition.",
    basePricePerSqFt: 380, // Lower-mid of ₹300–₹500 estimate
    supportedSeries: ["alu_50mm_series", "alu_90mm_series"]
  },
  {
    id: "alu_sliding_door",
    name: "Aluminium Balcony Sliding Door",
    family: "aluminium",
    description: "Large-pane sliding patio doors with low thresholds and heavy rollers.",
    basePricePerSqFt: 750, // Lower-mid of ₹650–₹950 estimate
    supportedSeries: ["alu_90mm_series", "alu_120mm_series"]
  },
  {
    id: "alu_folding_door",
    name: "Aluminium Folding (Bi-Fold)",
    family: "aluminium",
    description: "Heavy-duty folding glass door system for balconies, decks and terraces.",
    basePricePerSqFt: 1020, // Lower-mid of ₹900–₹1,400 estimate
    supportedSeries: ["alu_90mm_series", "alu_120mm_series"]
  },
  {
    id: "alu_openable_door",
    name: "Aluminium Casement Door",
    family: "aluminium",
    description: "Modern architectural swing door with high-security locks.",
    basePricePerSqFt: 820, // Lower-mid of ₹600–₹950+ range
    supportedSeries: ["alu_50mm_series", "alu_90mm_series"]
  }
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
