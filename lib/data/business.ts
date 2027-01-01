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

export interface CategoryGuideItem {
  id: string;
  title: string;
  group: 'uPVC' | 'Aluminium' | 'Mesh' | 'Glass';
  image: string;
  imageFit?: 'cover' | 'contain';
  href: string;
  whatItIs: string;
  whereItSuits: string;
  benefits: string[];
  options: {
    glass: string;
    hardware: string;
    colour: string;
  };
  priceGuide: string;
  priceDisclaimer: string;
  maintenance: string;
}

// Plain-English guides for every product category we fabricate in Bommuru, Rajahmundry.
// Estimate ranges are reference guides only (see lib/data/dhatri-reference.md).
// Images are example/catalogue visuals, not completed project photos.
export const categoryGuides: CategoryGuideItem[] = [
  {
    id: "upvc-sliding-window",
    title: "uPVC Sliding Windows",
    group: "uPVC",
    image: "/images/cat-upvc.jpg",
    href: "/upvc/windows#upvc-sliding-window",
    whatItIs: "Two or more glass shutters that slide sideways inside a fixed uPVC frame on bottom rollers. Because the shutters do not swing out, they never take up room space or interfere with curtains and grills.",
    whereItSuits: "Bedrooms, living rooms, kitchens, and balconies with limited outward space or existing safety grills.",
    benefits: [
      "Saves indoor and outdoor floor space — shutters glide flat along the track.",
      "Brush seals along the tracks help keep out Rajahmundry road dust and insects.",
      "Option for a dedicated third track to add a sliding mosquito mesh shutter.",
      "Galvanized steel reinforcement inside the frame keeps large spans rigid."
    ],
    options: {
      glass: "5mm clear, tinted (green/grey/bronze), frosted for privacy, or toughened glass. Double-glazed units (DGU) available for road-facing rooms.",
      hardware: "Single or double bottom rollers, interlocking handles, crescent or touch locks, and brush/EPDM weather seals.",
      colour: "Standard white, plus wood-grain or dark grey laminated foil finishes (confirmed on sample swatch)."
    },
    priceGuide: "Est. ₹450–₹600 / sq.ft*",
    priceDisclaimer: "Estimate only based on standard sizes and clear glass. Final written quote after free site measurement.",
    maintenance: "Wipe frames with mild soap and water every few weeks. Vacuum dust and grit out of the bottom track every 2–3 months so rollers glide smoothly."
  },
  {
    id: "upvc-casement-window",
    title: "uPVC Casement Windows",
    group: "uPVC",
    image: "/images/upvc-casement.jpg",
    imageFit: "contain",
    href: "/upvc/windows#upvc-casement-window",
    whatItIs: "Hinged windows that swing outward (or inward) like a regular door. When closed, the shutter presses firmly against rubber gaskets around all four sides of the frame.",
    whereItSuits: "Road-facing bedrooms, AC rooms, study rooms, and walls where you want maximum breeze and tighter sealing than sliding tracks.",
    benefits: [
      "Opens almost 100% of the window area for full cross-ventilation.",
      "Tight compression rubber gaskets block monsoon rainwater and cut outside street noise.",
      "Stainless steel friction stays hold the shutter open at any angle without banging in wind.",
      "Easy to reach both sides of the glass for cleaning."
    ],
    options: {
      glass: "5mm clear, tinted, frosted, toughened, or double-glazed glass for stronger noise and heat reduction.",
      hardware: "SS friction stay hinges (12\" / 16\"), multi-point espag locking rods, and ergonomic crank/lever handles.",
      colour: "Standard white, or laminated foil finishes such as dark grey and wood tones."
    },
    priceGuide: "Est. ₹450–₹600 / sq.ft*",
    priceDisclaimer: "Estimate only based on standard sizes and clear glass. Final written quote after free site measurement.",
    maintenance: "Clean glass and rubber gaskets with a damp cloth; do not apply oil on rubber seals. Put a drop of light lubricant on friction-stay pivots once a year."
  },
  {
    id: "upvc-fixed-window",
    title: "uPVC Fixed Windows",
    group: "uPVC",
    image: "/images/casement-window.jpg",
    imageFit: "contain",
    href: "/upvc/windows#upvc-fixed-window",
    whatItIs: "Non-opening glass panels sealed directly inside a uPVC frame. With no moving rollers or hinges, the entire opening stays closed and lets in daylight.",
    whereItSuits: "Stairwells, double-height lobbies, front elevations, above doors (transoms), and AC rooms paired beside an openable window.",
    benefits: [
      "Brings in natural daylight without letting in dust, mosquitoes, or rain.",
      "Lower cost per sq.ft than sliding or casement windows because there is no moving hardware.",
      "Very tight permanent seal against leaks and street noise.",
      "Pairs neatly alongside sliding or casement units in the same frame line."
    ],
    options: {
      glass: "Clear, tinted, reflective, frosted, or toughened safety glass (recommended for large or low-height panels).",
      hardware: "No moving locks or hinges — secured with glazing beads and weather-grade EPDM gaskets.",
      colour: "Standard white, plus laminated foil colour options to match nearby windows."
    },
    priceGuide: "Est. ₹300–₹450 / sq.ft*",
    priceDisclaimer: "Estimate only based on standard sizes and clear glass. Final written quote after free site measurement.",
    maintenance: "Wash glass with normal glass cleaner and wipe the uPVC frame with mild soap water. Check silicone sealant edges during monsoon season."
  },
  {
    id: "upvc-french-door",
    title: "uPVC French Doors",
    group: "uPVC",
    image: "/images/upvc-double-door.jpg",
    href: "/upvc/doors#upvc-french-door",
    whatItIs: "Double-leaf swing doors made with thick steel-reinforced uPVC door profiles and full or partial glass panels. Both leaves can open outward or inward to create a wide walkthrough.",
    whereItSuits: "Terrace exits, garden sit-outs, wide balcony openings, and dining rooms opening onto a verandah.",
    benefits: [
      "Wide clear opening makes moving furniture and foot traffic easy.",
      "Multi-point locking latches the door at several spots along the frame for firm closing.",
      "Full perimeter rubber gaskets keep out wind-driven rain and outdoor dust.",
      "Will not swell, rot, or warp like wooden doors exposed to sun and rain."
    ],
    options: {
      glass: "Toughened clear or tinted safety glass, frosted glass for privacy, or DGU glass for quieter interiors.",
      hardware: "Heavy-duty 2D/3D door hinges, multi-point lock body with key cylinder, and D-handles or lever handles.",
      colour: "White or wood-grain / dark grey laminated foil finishes."
    },
    priceGuide: "Est. ₹500–₹800 / sq.ft*",
    priceDisclaimer: "Estimate only based on profile series, hardware, and glass choice. Final written quote after free site measurement.",
    maintenance: "Keep hinge pins lightly oiled once a year and wipe door gaskets clean of dust. Avoid slamming both leaves against the stoppers."
  },
  {
    id: "upvc-sliding-door",
    title: "uPVC Sliding Doors",
    group: "uPVC",
    image: "/images/hero-poster.jpg",
    href: "/upvc/doors#upvc-sliding-door",
    whatItIs: "Large horizontal sliding glass doors built on wider, reinforced uPVC tracks. Two, three, or more panels slide past each other on heavy-duty rollers.",
    whereItSuits: "Balcony entrances, hall-to-sit-out openings, and apartment decks where a swinging door would block furniture.",
    benefits: [
      "Opens wide to let in daylight and breeze without taking swing space inside.",
      "Optional extra track for a sliding or pleated mosquito mesh door.",
      "Water-drainage slots in the bottom track help push out rainwater.",
      "Toughened glass options add everyday impact safety for family homes."
    ],
    options: {
      glass: "Toughened clear, tinted, or reflective safety glass. Double-glazed options available for heat and sound control.",
      hardware: "Heavy-duty tandem rollers, flush/D-pull handles, multi-point locking latch with key cylinder.",
      colour: "White standard, plus laminated foil colour options on order."
    },
    priceGuide: "Est. ₹400–₹600 / sq.ft*",
    priceDisclaimer: "Estimate only (toughened glass and heavy tracks affect final rate). Final written quote after free site measurement.",
    maintenance: "Brush and vacuum the sliding track regularly — sand and small pebbles wear down rollers fastest. Clean glass and wipe seals with mild soap."
  },
  {
    id: "upvc-panel-door",
    title: "uPVC Panel Doors",
    group: "uPVC",
    image: "/images/upvc-modern.jpg",
    href: "/upvc/doors#upvc-panel-door",
    whatItIs: "Solid, moisture-proof uPVC doors filled with insulated uPVC panels instead of clear glass (or with a small frosted ventilator section).",
    whereItSuits: "Bathrooms, utility wash areas, back kitchens, store rooms, and damp ground-floor spaces.",
    benefits: [
      "Does not swell, peel, or rust from daily water splashes and bathroom steam.",
      "Termite-proof and never needs repainting or polishing.",
      "Lightweight yet sturdy for frequent daily use.",
      "Easy to wipe clean with regular household soap."
    ],
    options: {
      glass: "Solid opaque panel by default; optional frosted glass top insert or louver vent.",
      hardware: "SS butt/2D hinges, latch lock with inside privacy knob or key cylinder, and simple pull/lever handle.",
      colour: "Plain white, ivory, or selected laminated panel shades."
    },
    priceGuide: "Est. ₹7,500–₹9,500 / unit*",
    priceDisclaimer: "Estimate per standard door unit depending on size, frame, and hardware. Final written quote after free site measurement.",
    maintenance: "Rinse or wipe with mild soap water; avoid harsh acid bathroom cleaners directly on the door surface or hinges."
  },
  {
    id: "aluminium-sliding-window",
    title: "Aluminium Sliding Windows",
    group: "Aluminium",
    image: "/images/cat-aluminium.jpg",
    href: "/aluminium/windows#aluminium-sliding-window",
    whatItIs: "Slim metal-framed sliding windows extruded from structural aluminium alloy (commonly 6063 T6). Shutters slide sideways on tracks with a clean, narrow border around the glass.",
    whereItSuits: "Modern homes, wide balcony walls, commercial shops, offices, and upper floors that need strong wind resistance.",
    benefits: [
      "Narrow frame profiles allow a larger glass area and cleaner outside view.",
      "Strong metal structure handles wide and tall openings without sagging.",
      "Powder-coated or anodized finishes resist rust, peeling, and coastal humidity.",
      "Smooth roller tracks with space for an integrated mosquito mesh shutter."
    ],
    options: {
      glass: "5mm–8mm clear, tinted, reflective, frosted, or toughened safety glass. DGU options available.",
      hardware: "Heavy-duty nylon/SS rollers, slimline pull locks, interlocking seals, and optional corner cleats.",
      colour: "Powder-coated white, matte black, anthracite grey, brown, or anodized silver/champagne finishes."
    },
    priceGuide: "Est. ₹550–₹700 / sq.ft*",
    priceDisclaimer: "Estimate only based on section weight, finish, and glass. Final written quote after free site measurement.",
    maintenance: "Vacuum dust out of the bottom track every 2–3 months and wipe powder-coated frames with a soft cloth and mild detergent."
  },
  {
    id: "aluminium-casement-window",
    title: "Aluminium Casement Windows",
    group: "Aluminium",
    image: "/images/upvc-casement.jpg",
    imageFit: "contain",
    href: "/aluminium/windows#aluminium-casement-window",
    whatItIs: "Hinged openable windows built with slim aluminium frames. Like uPVC casements, they swing outward on friction stays and latch tightly against rubber weather seals.",
    whereItSuits: "Contemporary homes, villas, and offices looking for thin dark frames with full opening airflow.",
    benefits: [
      "Slimmer sightlines than uPVC while still offering tight compression sealing.",
      "Full 90° opening area brings in strong natural airflow.",
      "Matches slim aluminium sliding doors and elevation glazing across the building.",
      "Corrosion-resistant finish stands up well to Rajahmundry heat and rain."
    ],
    options: {
      glass: "Clear, tinted, reflective, frosted, toughened, or double-glazed glass.",
      hardware: "SS friction stays, multi-point locks, and colour-matched lever handles.",
      colour: "Matte black, grey, white, bronze, or anodized metallic finishes."
    },
    priceGuide: "Est. ₹600–₹750 / sq.ft*",
    priceDisclaimer: "Estimate only based on section thickness, coating, and glass. Final written quote after free site measurement.",
    maintenance: "Wipe frames and glass gently with mild soapy water; avoid abrasive scrubbers that can scratch powder coating."
  },
  {
    id: "aluminium-balcony-door",
    title: "Aluminium Balcony Doors",
    group: "Aluminium",
    image: "/images/glass-sliding-door.jpg",
    href: "/aluminium/doors#aluminium-balcony-door",
    whatItIs: "Heavy-duty slimline sliding, lift-and-slide, or bi-fold glass doors built from deep aluminium tracks designed to carry tall, heavy glass panels.",
    whereItSuits: "Large balconies, penthouses, living-room decks, and patio walls where you want wide uninterrupted glass views.",
    benefits: [
      "Supports tall and wide glass panes with very slim vertical joints.",
      "Low-threshold tracks make stepping onto the balcony comfortable.",
      "Multi-track and folding layouts open up a huge share of the wall.",
      "Powder-coated or anodized aluminium will not warp under direct afternoon sun."
    ],
    options: {
      glass: "8mm–12mm toughened glass, tinted/reflective glass, laminated safety glass, or DGU units.",
      hardware: "Heavy-duty tandem/lift-and-slide rollers, multi-point locks, long pull handles, and heavy SS hinges for bi-fold units.",
      colour: "Matte black, charcoal grey, champagne, anodized silver, or custom powder-coated shades."
    },
    priceGuide: "Est. ₹650–₹900 / sq.ft* (sliding) · Est. ₹850–₹1,050 / sq.ft* (bi-fold/casement)",
    priceDisclaimer: "Estimate only based on span, glass thickness, and roller hardware. Final written quote after free site measurement.",
    maintenance: "Clear leaves, grit, and dust from the bottom track regularly so heavy glass panels roll effortlessly. Rinse hardware gently if exposed to rain dust."
  },
  {
    id: "office-partitions",
    title: "Office Partitions",
    group: "uPVC",
    image: "/images/hero-poster.jpg",
    href: "/upvc/windows#office-partitions",
    whatItIs: "Fixed or partly openable glazed walls built with uPVC or slim aluminium frames to divide an interior floor into cabins, meeting rooms, or study areas without brick work.",
    whereItSuits: "Offices, clinics, showrooms, coaching centres, and home study rooms in Rajahmundry.",
    benefits: [
      "Installed cleanly with minimal dust and disruption compared to masonry walls.",
      "Lets light travel across the floor while keeping conversations quieter.",
      "Can combine fixed glass panels with a hinged or sliding door in the same frame.",
      "Easy to wipe clean and maintain for commercial daily traffic."
    ],
    options: {
      glass: "Clear toughened glass, frosted/etched privacy glass, tinted glass, or double glazing for meeting rooms.",
      hardware: "Patch fittings or framed hinges, floor springs (on glass doors), pull handles, and simple cylindrical locks.",
      colour: "White uPVC or powder-coated grey/black/silver aluminium frames."
    },
    priceGuide: "Est. ₹300–₹500 / sq.ft*",
    priceDisclaimer: "Estimate only based on frame material (uPVC or aluminium), glass thickness, and door inclusions. Final written quote after free site measurement.",
    maintenance: "Clean glass panels with standard glass spray and wipe frames with a damp cloth. Check door closer/hinge alignment annually in busy offices."
  },
  {
    id: "pleated-sliding-mesh",
    title: "Pleated & Sliding Mesh",
    group: "Mesh",
    image: "/images/cat-mesh.jpg",
    href: "/mesh/mosquito-mesh#pleated-sliding-mesh",
    whatItIs: "Custom-fitted insect screens mounted on your window or balcony door frame. Available as folding pleated mesh (accordions away neatly), sliding mesh shutters, or stainless steel SS304 mesh.",
    whereItSuits: "Balcony sliding doors, bedroom windows, kitchen windows, and homes near greenery or water bodies where mosquitoes are heavy at dusk.",
    benefits: [
      "Keeps mosquitoes, flies, and insects out while letting fresh evening air flow in.",
      "Pleated screens fold away neatly into a slim side cassette when not in use.",
      "SS304 stainless steel mesh resists tearing from pets and rodents and will not rust.",
      "Fiberglass sliding mesh offers an affordable, clear-view option for regular windows."
    ],
    options: {
      glass: "Mesh media options: pleated polyester screen, SS304 stainless steel wire mesh, or PVC-coated fiberglass mesh.",
      hardware: "Aluminium/uPVC outer frame, magnetic catch strips, low bottom guide cord (pleated), or track rollers (sliding).",
      colour: "Dark grey/black mesh (easiest to see through) with white, grey, brown, or black frame."
    },
    priceGuide: "Est. ₹40–₹80 / sq.ft* (fiberglass/sliding) · ₹120–₹150 / sq.ft* (SS304) · ₹180–₹220 / sq.ft* (pleated)",
    priceDisclaimer: "Estimate add-on rates only; depends on opening size and frame compatibility. Final written quote after free site measurement.",
    maintenance: "Brush off loose dust with a soft paintbrush or handheld vacuum. Wipe SS304 mesh with a damp cloth; do not push or lean hard on pleated screens."
  },
  {
    id: "glass-railing",
    title: "Glass Railing",
    group: "Glass",
    image: "/images/cat-glass.jpg",
    href: "/glass-railing#glass-railing",
    whatItIs: "Balcony, staircase, and terrace safety barriers made of thick toughened or laminated glass held upright by stainless steel spigots or floor-mounted aluminium U-channels.",
    whereItSuits: "Modern balconies, open terraces, duplex staircases, and sit-outs where you want an open view instead of bulky iron bars.",
    benefits: [
      "Unobstructed daylight and clear views from inside the room and balcony.",
      "Laminated safety glass holds together on its interlayer even if cracked.",
      "Stainless steel fittings resist rust outdoors with simple wiping.",
      "Clean straight lines suit contemporary home elevations."
    ],
    options: {
      glass: "10mm–12mm toughened glass or laminated toughened safety glass in clear, tinted, or frosted finishes.",
      hardware: "SS304/SS316 floor spigots, aluminium base U-channels, glass clamps, and optional slim SS top handrail.",
      colour: "Clear or lightly tinted glass with brushed/mirror stainless steel or matte black/grey channels."
    },
    priceGuide: "Final written quote on site survey",
    priceDisclaimer: "Priced by running feet after measuring slab edge, glass thickness, and fitting grade during free site measurement in Rajahmundry.",
    maintenance: "Clean glass with mild soap and a squeegee to avoid hard-water marks. Wipe SS spigots and handrails with a dry microfiber cloth occasionally."
  },
  {
    id: "elevation-glass",
    title: "Elevation Glass",
    group: "Glass",
    image: "/images/cat-aluminium.jpg",
    href: "/elevation-work#elevation-glass",
    whatItIs: "Large exterior glass facades for building fronts — built either with an aluminium mullion-and-transom curtain wall grid or frameless glass held by stainless steel spider brackets.",
    whereItSuits: "Commercial storefronts, offices, showrooms, stair towers, and modern residential front elevations.",
    benefits: [
      "Gives buildings a clean, bright exterior while shielding interiors from wind and rain.",
      "Reflective or tinted glass helps cut direct afternoon glare and indoor heat.",
      "Custom measured to your building facade grid and wind-load needs.",
      "Weather-grade silicone joints seal edges between glass panels."
    ],
    options: {
      glass: "Toughened reflective, tinted (blue/grey/bronze/green), clear, laminated, or double-glazed facade panels.",
      hardware: "Aluminium curtain wall mullions & transoms, SS spider fitting brackets, patch fittings, and weather-grade structural silicone.",
      colour: "Silver, bronze, blue, or neutral reflective glass paired with powder-coated or anodized aluminium framing."
    },
    priceGuide: "Final written quote on site survey",
    priceDisclaimer: "Facade work depends on total height, access/scaffolding, glass specification, and framing layout. Written quote given after site measurement.",
    maintenance: "Plan periodic exterior glass washing to clear road dust and monsoon streaks. Inspect silicone perimeter joints periodically on sun-facing sides."
  }
];

// Complete category lineup with estimate-only reference ranges (see lib/data/dhatri-reference.md).
// Images are example/catalogue visuals, not completed project photos.
export const categoryShowcase: CategoryShowcaseItem[] = [
  {
    id: "cat-upvc-sliding-win",
    title: "uPVC Sliding Windows",
    group: "uPVC",
    benefit: "Space-saving sideways tracks with brush seals for dust and noise control.",
    priceGuide: "Est. ₹450–₹600 / sq.ft*",
    image: "/images/cat-upvc.jpg",
    href: "/upvc/windows#upvc-sliding-window"
  },
  {
    id: "cat-upvc-casement-win",
    title: "uPVC Casement Windows",
    group: "uPVC",
    benefit: "Outward-opening sashes with friction stays for full airflow and tight sealing.",
    priceGuide: "Est. ₹450–₹600 / sq.ft*",
    image: "/images/upvc-casement.jpg",
    href: "/upvc/windows#upvc-casement-window",
    imageFit: "contain"
  },
  {
    id: "cat-upvc-fixed-win",
    title: "uPVC Fixed Windows",
    group: "uPVC",
    benefit: "Sealed glass frames that bring daylight into stairwells and elevations.",
    priceGuide: "Est. ₹300–₹450 / sq.ft*",
    image: "/images/casement-window.jpg",
    href: "/upvc/windows#upvc-fixed-window",
    imageFit: "contain"
  },
  {
    id: "cat-upvc-french-door",
    title: "uPVC French Doors",
    group: "uPVC",
    benefit: "Double-leaf glass doors with multi-point locks for sit-outs and terraces.",
    priceGuide: "Est. ₹500–₹800 / sq.ft*",
    image: "/images/upvc-double-door.jpg",
    href: "/upvc/doors#upvc-french-door"
  },
  {
    id: "cat-upvc-sliding-door",
    title: "uPVC Sliding Doors",
    group: "uPVC",
    benefit: "Wide balcony sliders on reinforced tracks with toughened glass options.",
    priceGuide: "Est. ₹400–₹600 / sq.ft*",
    image: "/images/hero-poster.jpg",
    href: "/upvc/doors#upvc-sliding-door"
  },
  {
    id: "cat-upvc-panel-door",
    title: "uPVC Panel Doors",
    group: "uPVC",
    benefit: "Solid moisture-proof doors for bathrooms, kitchens and utility rooms.",
    priceGuide: "Est. ₹7,500–₹9,500 / unit*",
    image: "/images/upvc-modern.jpg",
    href: "/upvc/doors#upvc-panel-door"
  },
  {
    id: "cat-alu-win",
    title: "Aluminium Sliding & Casement",
    group: "Aluminium",
    benefit: "Slim metal frames in powder-coated or anodized finishes for wide views.",
    priceGuide: "Est. ₹550–₹750 / sq.ft*",
    image: "/images/cat-aluminium.jpg",
    href: "/aluminium/windows"
  },
  {
    id: "cat-alu-door",
    title: "Aluminium Balcony Doors",
    group: "Aluminium",
    benefit: "Heavy-duty slim sliding and folding doors built for large glass spans.",
    priceGuide: "Est. ₹650–₹900 / sq.ft*",
    image: "/images/glass-sliding-door.jpg",
    href: "/aluminium/doors#aluminium-balcony-door"
  },
  {
    id: "cat-office-partition",
    title: "Office Partitions",
    group: "uPVC",
    benefit: "Fixed and glazed uPVC or aluminium partitions for clean, quiet workspaces.",
    priceGuide: "Est. ₹300–₹500 / sq.ft*",
    image: "/images/hero-poster.jpg",
    href: "/upvc/windows#office-partitions"
  },
  {
    id: "cat-mosquito-mesh",
    title: "Pleated & Sliding Mesh",
    group: "Mesh",
    benefit: "Folding pleated, sliding and SS304 insect screens for windows and balconies.",
    priceGuide: "Est. ₹40–₹220 / sq.ft* add-on",
    image: "/images/cat-mesh.jpg",
    href: "/mesh/mosquito-mesh#pleated-sliding-mesh"
  },
  {
    id: "cat-glass-railing",
    title: "Glass Railing",
    group: "Glass",
    benefit: "Frameless toughened safety glass balustrades with SS spigot fittings.",
    priceGuide: "Final written quote on survey",
    image: "/images/cat-glass.jpg",
    href: "/glass-railing#glass-railing"
  },
  {
    id: "cat-elevation-glass",
    title: "Elevation Glass",
    group: "Glass",
    benefit: "Exterior glazing and curtain wall work for commercial and home facades.",
    priceGuide: "Final written quote on survey",
    image: "/images/cat-aluminium.jpg",
    href: "/elevation-work#elevation-glass"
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
