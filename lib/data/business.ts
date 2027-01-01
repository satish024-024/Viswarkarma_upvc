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
// Estimate ranges use lower-mid India 2026-27 published guides for Rajahmundry positioning.
// Final written quote is always given after free site measurement.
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
    priceDisclaimer: "Estimate only (lower-mid of ₹450–₹650 guide) for standard sizes and clear glass. Final written quote after free site measurement.",
    maintenance: "Wipe frames with mild soap and water every few weeks. Vacuum dust and grit out of the bottom track every 2–3 months so rollers glide smoothly."
  },
  {
    id: "upvc-3track-mesh-slider",
    title: "uPVC 3-Track Mesh Sliding Windows",
    group: "uPVC",
    image: "/images/upvc-3track-mesh.jpg",
    href: "/catalogue/upvc-3track-mesh-slider",
    whatItIs: "A wider three-track uPVC sliding frame carrying two glass shutters plus a dedicated third shutter fitted with mosquito mesh. Keep glass open for evening breeze while the mesh keeps insects out.",
    whereItSuits: "Bedrooms, living rooms, kitchens, and apartments in Rajahmundry where mosquitoes are heavy after sunset.",
    benefits: [
      "Built-in mesh shutter glides smoothly on its own dedicated track.",
      "Full cross-ventilation with dust and mosquito protection.",
      "Choose fiberglass, SS304 stainless steel, or heavy-duty pet-resistant mesh.",
      "Steel-reinforced frame holds wider bedroom and hall spans firmly."
    ],
    options: {
      glass: "5mm clear, tinted, frosted, toughened, or DGU glass paired with fiberglass or SS304 mesh shutter.",
      hardware: "Heavy-duty tandem rollers, interlocking crescent/touch locks, and brush seals on all three tracks.",
      colour: "Standard white, anthracite grey, golden oak, or walnut laminated foils."
    },
    priceGuide: "Est. ₹550–₹720 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹550–₹800 guide) incl. standard mesh. Final written quote after free site measurement.",
    maintenance: "Vacuum all three tracks every 2–3 months and brush dust off the mesh gently with a soft brush."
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
    priceGuide: "Est. ₹550–₹750 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹550–₹850 guide) based on standard sizes and clear glass. Final written quote after free site measurement.",
    maintenance: "Clean glass and rubber gaskets with a damp cloth; do not apply oil on rubber seals. Put a drop of light lubricant on friction-stay pivots once a year."
  },
  {
    id: "upvc-tilt-turn-window",
    title: "uPVC Tilt & Turn Windows",
    group: "uPVC",
    image: "/images/upvc-tilt-turn.jpg",
    href: "/catalogue/upvc-tilt-turn-window",
    whatItIs: "Dual-action European-style window: turn the handle halfway to tilt the top inward for gentle draft-free airflow, or turn fully to swing the entire sash inward for wide ventilation and easy cleaning from inside.",
    whereItSuits: "AC bedrooms, upper-floor apartments where outside glass is hard to reach, and study rooms needing quiet tight sealing.",
    benefits: [
      "Tilt mode ventilates safely while reducing rain entry and keeping kids safer.",
      "Inward turn mode lets you clean exterior glass easily from indoors.",
      "Multi-point compression sealing cuts street noise and monsoon drafts.",
      "Steel-reinforced sash keeps alignment smooth for years."
    ],
    options: {
      glass: "Clear, tinted, frosted, toughened, or 20mm–24mm DGU acoustic glass.",
      hardware: "Dual-action European tilt-and-turn gear, corner drives, multi-point espag lock, and heavy-duty lever handle.",
      colour: "Standard white, anthracite grey, golden oak, or walnut laminated foils."
    },
    priceGuide: "Est. ₹700–₹900 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹700–₹1,000 guide) based on tilt-and-turn hardware grade and glass. Final written quote after free site measurement.",
    maintenance: "Wipe rubber gaskets gently with a damp cloth and oil tilt-turn locking cams lightly once a year."
  },
  {
    id: "upvc-top-hung-window",
    title: "uPVC Top-Hung / Awning Windows",
    group: "uPVC",
    image: "/images/upvc-top-hung.jpg",
    href: "/catalogue/upvc-top-hung-window",
    whatItIs: "Outward-opening windows hinged at the top edge. The bottom pushes outward on friction stays so the glass pane itself acts as a small rain canopy while letting stale air escape.",
    whereItSuits: "Bathrooms, kitchens, utility walls, stair landings, and high-level clerestory openings.",
    benefits: [
      "Allows ventilation even during light monsoon drizzle.",
      "Keeps privacy easily when fitted with acid-etched frosted glass.",
      "Tight four-side gasket seal blocks wind gusts when shut.",
      "Compact hardware fits neatly above doors or beside fixed glass panels."
    ],
    options: {
      glass: "Frosted privacy glass, tinted glass, clear 5mm glass, or toughened glass.",
      hardware: "Stainless steel top-hung friction stays, single or multi-point espag lock, and lever handle.",
      colour: "White standard, plus grey or wood-grain laminated foils."
    },
    priceGuide: "Est. ₹550–₹720 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹550–₹800 guide) for standard sizes. Final written quote after free site measurement.",
    maintenance: "Clean frosted glass and outer frame with mild soap; avoid oil on rubber gaskets."
  },
  {
    id: "upvc-bay-window",
    title: "uPVC Bay Windows",
    group: "uPVC",
    image: "/images/upvc-bay-window.jpg",
    href: "/catalogue/upvc-bay-window",
    whatItIs: "A three- or five-panel projecting window assembly joined at clean angles (typically 135° or 90°) using structural corner bay poles. It pushes outward slightly to create extra indoor ledge or seating space.",
    whereItSuits: "Master bedrooms, living rooms, villa facades, and reading nooks with garden or street views.",
    benefits: [
      "Adds natural daylight from three angles and makes rooms feel larger.",
      "Creates a charming window seat or indoor planter ledge.",
      "Combines fixed centre glass with side casement or sliding shutters.",
      "Steel bay poles lock angled joints firmly against monsoon wind."
    ],
    options: {
      glass: "Clear, tinted, reflective, toughened, or DGU heat-control glass.",
      hardware: "Structural steel-reinforced bay poles, SS friction stays, and multi-point locks on operable leaves.",
      colour: "White, anthracite grey, golden oak, or walnut laminated foils."
    },
    priceGuide: "Est. ₹800–₹1,100 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹800–₹1,300 premium guide) depending on angles, bay poles, and glass. Final written quote after free site measurement.",
    maintenance: "Wipe sill ledge and outer mullions with mild soap water; inspect exterior silicone joints before monsoon."
  },
  {
    id: "upvc-arch-window",
    title: "uPVC Arch Windows",
    group: "uPVC",
    image: "/images/upvc-arch-window.jpg",
    href: "/catalogue/upvc-arch-window",
    whatItIs: "Custom heat-bent curved-top uPVC windows crafted to match arched masonry openings. Available as fixed architectural arches or paired with lower casement/sliding shutters.",
    whereItSuits: "Villa front elevations, double-height foyers, stairwells, pooja rooms, and heritage-style homes.",
    benefits: [
      "Precision curved frame matches arched walls cleanly without messy gaps.",
      "Enhances curb appeal with soft architectural curves.",
      "Will not rot, swell, or warp like carved wooden arches exposed to sun and rain.",
      "Can be fitted with clear, stained-look, or frosted glass."
    ],
    options: {
      glass: "Custom-cut curved clear, tinted, frosted, toughened, or decorative glass.",
      hardware: "Fixed glazing beads on arch crown; optional friction stays and multi-point locks on lower operable sash.",
      colour: "Classic white, golden oak, walnut, or anthracite grey."
    },
    priceGuide: "Est. ₹800–₹1,100 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹800–₹1,300 premium guide) — depends on arch radius and template measurement. Final written quote after free site measurement.",
    maintenance: "Wash glass normally and wipe curved frames with mild soap water."
  },
  {
    id: "upvc-georgian-bar-window",
    title: "uPVC Georgian Bar Windows",
    group: "uPVC",
    image: "/images/upvc-georgian-bar.jpg",
    href: "/catalogue/upvc-georgian-bar-window",
    whatItIs: "Classic colonial-style uPVC windows divided by crisp internal or surface-mounted grid bars (Georgian bars). Gives the timeless look of heritage multi-pane windows with modern weather sealing.",
    whereItSuits: "Independent villas, bungalows, front elevations, cafes, and heritage-inspired living rooms.",
    benefits: [
      "Timeless colonial grid look with zero wooden repainting.",
      "Internal bars sealed inside DGU glass stay dust-free and easy to wipe.",
      "Combines with casement, fixed, or French door frames.",
      "Full gasket sealing keeps monsoon water and dust out."
    ],
    options: {
      glass: "Clear, tinted, or DGU double-glazed units with white, gold, or grey internal Georgian bars.",
      hardware: "SS friction stays, multi-point espag locks, and classic lever handles.",
      colour: "Classic white, golden oak, walnut, or custom laminated foil finishes."
    },
    priceGuide: "Est. ₹800–₹1,100 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹800–₹1,300 premium guide) depending on grid pattern and DGU glass. Final written quote after free site measurement.",
    maintenance: "Internal bars need no cleaning — just wipe the smooth outer glass pane normally."
  },
  {
    id: "upvc-fixed-window",
    title: "uPVC Fixed Windows",
    group: "uPVC",
    image: "/images/upvc-fixed-window.jpg",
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
    priceGuide: "Est. ₹350–₹500 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹350–₹550 guide) based on standard sizes and clear glass. Final written quote after free site measurement.",
    maintenance: "Wash glass with normal glass cleaner and wipe the uPVC frame with mild soap water. Check silicone sealant edges during monsoon season."
  },
  {
    id: "upvc-floor-to-ceiling-fixed",
    title: "Floor-to-Ceiling Fixed Glass Window",
    group: "uPVC",
    image: "/images/floor-ceiling-fixed.jpg",
    href: "/catalogue/upvc-floor-to-ceiling-fixed",
    whatItIs: "Full-height architectural fixed picture window spanning from floor slab to ceiling beam. Maximises daylight and uninterrupted outdoor views across lobbies, staircases, and living rooms.",
    whereItSuits: "Double-height foyers, staircase towers, villa living rooms, and contemporary street-facing walls.",
    benefits: [
      "Brings generous daylight deep into interior rooms.",
      "Uses thick toughened or laminated safety glass for impact protection.",
      "Permanent airtight sealing reduces dust, heat, and street noise.",
      "Clean straight vertical mullions complement modern elevations."
    ],
    options: {
      glass: "8mm–12mm toughened clear, tinted, reflective, laminated, or DGU solar-control glass.",
      hardware: "Steel-reinforced transom/mullion couplers, glazing beads, and weather-grade structural silicone.",
      colour: "White, matte black, anthracite grey, or bronze/wood-grain options."
    },
    priceGuide: "Est. ₹380–₹520 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹350–₹550 fixed glass guide); toughened/DGU glass thickness confirmed at measurement. Final written quote after free site measurement.",
    maintenance: "Clean accessible panes with standard glass cleaner; plan periodic exterior wash on upper floors."
  },
  {
    id: "upvc-corner-window",
    title: "uPVC Corner Glass Windows",
    group: "uPVC",
    image: "/images/upvc-corner-window.jpg",
    href: "/catalogue/upvc-corner-window",
    whatItIs: "Two windows meeting cleanly at a 90-degree building corner, either with a slim steel-reinforced corner post or a clean glass-to-glass siliconed corner joint for a wide panoramic look.",
    whereItSuits: "Corner bedrooms, modern living rooms, rooftop sit-outs, and villas overlooking gardens or green views.",
    benefits: [
      "Opens up two walls of daylight with dramatic panoramic sightlines.",
      "Combines fixed corner glass with operable side sliders or casements.",
      "Weatherproof structural silicone sealing prevents corner monsoon leaks.",
      "Makes compact corner rooms feel noticeably bigger and brighter."
    ],
    options: {
      glass: "Toughened clear, tinted, reflective, or DGU glass (essential for glass-to-glass corner joints).",
      hardware: "Structural corner coupler post (or structural silicone), plus matching locks on adjacent operable shutters.",
      colour: "Classic white, anthracite grey, golden oak, or walnut laminated foils."
    },
    priceGuide: "Est. ₹800–₹1,100 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹800–₹1,300 specialty guide) depending on corner post vs. glass-to-glass joint. Final written quote after free site measurement.",
    maintenance: "Wipe frames and glass gently; inspect corner silicone bead annually before monsoon."
  },
  {
    id: "upvc-bathroom-ventilator",
    title: "uPVC Bathroom Ventilator / Louver",
    group: "uPVC",
    image: "/images/upvc-ventilator.jpg",
    href: "/catalogue/upvc-bathroom-ventilator",
    whatItIs: "Compact, 100% moisture-proof uPVC bathroom ventilator fitted with angled frosted glass louvers for continuous airflow, optional built-in exhaust fan cutout, and optional insect mesh backing.",
    whereItSuits: "Bathrooms, toilets, utility wash areas, storerooms, and kitchen exhaust walls.",
    benefits: [
      "Never rusts, swells, or peels in humid steamy bathrooms.",
      "Angled frosted louvers let steam out while maintaining complete privacy.",
      "Dedicated exhaust fan cutout keeps wall finishing clean and neat.",
      "Optional fine mesh layer stops mosquitoes from entering through the louver."
    ],
    options: {
      glass: "4mm–5mm frosted/pinhead privacy glass louvers; optional fixed glass panel beside exhaust cutout.",
      hardware: "Fixed or adjustable louver clips, integrated exhaust frame ring, and optional back insect mesh.",
      colour: "Classic white, ivory, or selected laminated tones to match bathroom tiles."
    },
    priceGuide: "Est. ₹300–₹420 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹300–₹450 ventilator guide); exhaust fan supplied separately. Final written quote after free site measurement.",
    maintenance: "Rinse or wipe louvers gently with mild bathroom soap; avoid harsh acids on seals."
  },
  {
    id: "upvc-bow-window",
    title: "uPVC Bow Window",
    group: "uPVC",
    image: "/images/upvc-bow-window.jpg",
    href: "/catalogue/upvc-bow-window",
    whatItIs: "A gently curved projecting window built from four or more joined glass panels arranged in a soft arc. Creates a wide panoramic view and extra interior ledge depth.",
    whereItSuits: "Living rooms, master bedrooms, front elevations, and bright reading corners.",
    benefits: [
      "Brings in wide natural daylight from multiple angles.",
      "Soft curved arc elevates classic and modern home exteriors.",
      "Steel-reinforced corner couplers keep the arc rigid in wind.",
      "Pairs fixed glass panes with optional side-opening casements."
    ],
    options: {
      glass: "Clear, tinted, frosted, toughened, or double-glazed glass panels.",
      hardware: "Structural bay/bow couplers, EPDM weather gaskets, and optional side friction stays.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry based on opening arc, panel count, and glass choice.",
    maintenance: "Wipe frames and glass gently with mild soap water; keep exterior silicone joints clean."
  },
  {
    id: "upvc-single-panel-casement",
    title: "uPVC Single Panel Casement Window",
    group: "uPVC",
    image: "/images/upvc-single-panel-casement.jpg",
    href: "/catalogue/upvc-single-panel-casement",
    whatItIs: "A single side-hung uPVC window leaf hinged on one edge that swings outward cleanly on stainless steel friction stays, sealing tight against rubber gaskets when closed.",
    whereItSuits: "Compact bedrooms, study rooms, kitchens, staircases, and narrow exterior wall openings.",
    benefits: [
      "Opens nearly the entire frame width for maximum breeze.",
      "Tight four-side compression gasket seal blocks dust and monsoon rain.",
      "Multi-point locking handle holds the sash firmly closed.",
      "Easy to reach and clean both sides of the glass."
    ],
    options: {
      glass: "Clear, tinted, frosted, toughened, or double-glazed glass.",
      hardware: "SS friction stay hinges, multi-point espag lock, and ergonomic lever handle.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Wipe frames and gaskets with a damp cloth; avoid oil on rubber seals."
  },
  {
    id: "upvc-double-panel-casement",
    title: "uPVC Double Panel Casement Window",
    group: "uPVC",
    image: "/images/upvc-double-panel-casement.svg",
    href: "/catalogue/upvc-double-panel-casement",
    whatItIs: "Two symmetrical side-hung uPVC sashes hinged on opposite sides of the frame, swinging outward together from the center for wide unobstructed airflow.",
    whereItSuits: "Bedrooms, living rooms, AC rooms, and front-facing walls where full cross-ventilation matters.",
    benefits: [
      "Wide clear central opening brings in strong natural airflow.",
      "Compression rubber seals reduce street noise and block rain drafts.",
      "Balanced dual-leaf symmetry suits modern and traditional elevations.",
      "Available with or without a fixed center mullion."
    ],
    options: {
      glass: "Clear, tinted, frosted, toughened, or double-glazed units.",
      hardware: "Dual SS friction stays, multi-point espag locks, and matching handles.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Clean frames with mild soap water and oil friction-stay pivots lightly once a year."
  },
  {
    id: "upvc-cottage-window",
    title: "uPVC Cottage Window",
    group: "uPVC",
    image: "/images/upvc-cottage-window.svg",
    href: "/catalogue/upvc-cottage-window",
    whatItIs: "A classic asymmetric window pairing a shorter upper sash divided by fine grid bars with a taller clear lower sash for heritage charm and clear sightlines.",
    whereItSuits: "Villas, heritage-inspired homes, bungalows, garden-facing rooms, and front elevations.",
    benefits: [
      "Timeless colonial-cottage proportions with low-maintenance uPVC framing.",
      "Divided upper grid keeps the lower glass view completely open.",
      "Never swells, warps, or needs repainting like timber.",
      "Tight weather sealing stands up to Rajahmundry heat and monsoons."
    ],
    options: {
      glass: "Clear, tinted, frosted, or double-glazed glass with upper grid bars.",
      hardware: "Weather-grade EPDM gaskets, locking latch, and matching sash handles.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Wipe frames and glass gently with mild soapy water."
  },
  {
    id: "upvc-center-pivot-window",
    title: "uPVC Center Pivot Window",
    group: "uPVC",
    image: "/images/upvc-center-pivot-window.svg",
    href: "/catalogue/upvc-center-pivot-window",
    whatItIs: "A single framed sash mounted on horizontal pivot hinges at the midpoint of each side, allowing the top half to tilt inward and the bottom half to swing outward smoothly.",
    whereItSuits: "Stairwells, upper-floor rooms, loft openings, and contemporary architectural walls.",
    benefits: [
      "Balanced horizontal rotation makes opening and closing effortless.",
      "Allows cleaning of the outer glass surface from indoors.",
      "Clean minimalist look with no bulky visible side tracks.",
      "Tight perimeter gaskets seal cleanly when latched shut."
    ],
    options: {
      glass: "Clear, tinted, frosted, or toughened safety glass.",
      hardware: "Heavy-duty side pivot friction hinges and bottom latching handle.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Clean pivot hardware gently and wipe seals with a damp cloth."
  },
  {
    id: "upvc-double-hung-window",
    title: "uPVC Double-Hung Window",
    group: "uPVC",
    image: "/images/upvc-double-hung-window.svg",
    href: "/catalogue/upvc-double-hung-window",
    whatItIs: "Two vertically stacked glass sashes inside a single uPVC frame where both the upper and lower sashes slide smoothly up and down on concealed vertical balances.",
    whereItSuits: "Bedrooms, study rooms, hallways, porches, and exterior walls next to walkways where outward swing is tight.",
    benefits: [
      "Zero outward or inward projection — saves floor and curtain space.",
      "Open both top and bottom slightly for natural warm-air exhaust and cool-air intake.",
      "Classic balanced proportions match residential and villa architecture.",
      "Interlocking meeting rail helps block dust and rain drafts."
    ],
    options: {
      glass: "Clear, tinted, frosted, toughened, or double-glazed glass.",
      hardware: "Concealed vertical balance springs, sash locks, and ergonomic lift handles.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Keep vertical channels free of dust and wipe glass panes with mild cleaner."
  },
  {
    id: "upvc-french-door-window",
    title: "uPVC French Door Window",
    group: "uPVC",
    image: "/images/upvc-french-door-window.svg",
    href: "/catalogue/upvc-french-door-window",
    whatItIs: "A tall double-leaf glazed door-window pairing slender multi-pane styling with outward- or inward-swinging hinged leaves for generous light and airflow.",
    whereItSuits: "Balconies, terrace sit-outs, garden rooms, and dining openings needing full-height light.",
    benefits: [
      "Tall glass panes flood rooms with daylight and frame outdoor views.",
      "Both leaves swing wide open on sturdy hinged frames.",
      "Multi-point locking and full rubber gaskets block rain and drafts.",
      "Resistant to termites, warping, and monsoon moisture."
    ],
    options: {
      glass: "Toughened clear, tinted, frosted, or double-glazed glass with optional grid bars.",
      hardware: "Heavy-duty door hinges, multi-point locking rod, and lever handles.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Wipe frames with mild soap water and lightly oil hinge pins once a year."
  },
  {
    id: "upvc-garden-window",
    title: "uPVC Garden Window",
    group: "uPVC",
    image: "/images/upvc-garden-window.svg",
    href: "/catalogue/upvc-garden-window",
    whatItIs: "A compact projecting glass box window extending gently outward with glazed top, front, and side panels plus a deep sill shelf designed for sunlit indoor herbs and plants.",
    whereItSuits: "Kitchens (especially above sinks), sunlit dining nooks, and bright utility walls.",
    benefits: [
      "Creates a mini sunlit greenhouse shelf right inside your kitchen.",
      "Brings overhead and side daylight deep into work areas.",
      "Moisture-proof uPVC framing handles sink splashes effortlessly.",
      "Sealed corners keep rain and dust outside."
    ],
    options: {
      glass: "Clear or toughened safety glass panels on top, front, and sides.",
      hardware: "Reinforced box-frame couplers, EPDM seals, and optional side vent casements.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Wipe the deep interior sill dry after watering plants and clean glass regularly."
  },
  {
    id: "upvc-hopper-window",
    title: "uPVC Hopper Window",
    group: "uPVC",
    image: "/images/upvc-hopper-window.svg",
    href: "/catalogue/upvc-hopper-window",
    whatItIs: "A compact rectangular window hinged along the bottom edge so the top tilts inward into the room, directing fresh air upward while staying compact and secure.",
    whereItSuits: "Bathrooms, basements, utility areas, stairwells, and high-level clerestory walls.",
    benefits: [
      "Inward top tilt keeps airflow gentle and reduces direct dust blasts.",
      "Easy to reach and clean from inside the room.",
      "Great for compact or high openings where outward projection is blocked.",
      "Full perimeter gasket seal keeps rain and humidity out when closed."
    ],
    options: {
      glass: "Frosted privacy, clear, tinted, or toughened glass.",
      hardware: "Bottom-hinged friction stays, top latch handle, and weather seals.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Wipe frosted glass and frame edges with mild soap and water."
  },
  {
    id: "upvc-lunette-window",
    title: "uPVC Lunette Window",
    group: "uPVC",
    image: "/images/upvc-lunette-window.svg",
    href: "/catalogue/upvc-lunette-window",
    whatItIs: "A half-moon semicircular fixed architectural window, often styled with slender radiating sunburst mullion bars to crown doorways or high foyer walls.",
    whereItSuits: "Entry foyers, stair towers, double-height living walls, and villa front elevations.",
    benefits: [
      "Adds refined architectural character above doors and rectangular windows.",
      "Precision heat-bent uPVC curve seals tightly without gaps.",
      "Brings natural daylight into dark hallways and stairwells.",
      "Zero repainting, rotting, or termite risk."
    ],
    options: {
      glass: "Custom-cut semicircular clear, frosted, tinted, or toughened glass.",
      hardware: "Fixed glazing beads, EPDM weather gaskets, and optional sunburst mullions.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Wash glass normally and wipe curved frame profiles with mild soapy water."
  },
  {
    id: "upvc-oriel-window",
    title: "uPVC Oriel Window",
    group: "uPVC",
    image: "/images/upvc-oriel-window.svg",
    href: "/catalogue/upvc-oriel-window",
    whatItIs: "An upper-floor projecting bay-style window that extends outward from the wall and is supported underneath by structural brackets or corbels instead of reaching the ground.",
    whereItSuits: "First- and second-floor bedrooms, stair landings, reading alcoves, and modern facades.",
    benefits: [
      "Adds dramatic architectural depth on upper storeys.",
      "Captures extra daylight and street views from three sides.",
      "Creates a bright interior alcove ledge without altering ground-floor layout.",
      "Built with reinforced angled mullions and weatherproof sealing."
    ],
    options: {
      glass: "Clear, tinted, reflective, toughened, or double-glazed glass.",
      hardware: "Structural angled bay poles, weather gaskets, and optional side casement hardware.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Inspect exterior flashing and silicone joints annually; wipe frames with mild soap water."
  },
  {
    id: "upvc-palladian-window",
    title: "uPVC Palladian Window",
    group: "uPVC",
    image: "/images/upvc-palladian-window.svg",
    href: "/catalogue/upvc-palladian-window",
    whatItIs: "A symmetrical three-part architectural statement window combining a tall arched-top center window flanked by two shorter rectangular side windows.",
    whereItSuits: "Grand living rooms, villa front elevations, double-height foyers, and formal dining rooms.",
    benefits: [
      "Creates an unmistakable focal point on exterior and interior walls.",
      "Maximises natural daylight across wide elevation openings.",
      "Low-maintenance curved uPVC framing will never rot or warp.",
      "Combines gracefully with fixed or operable side wings."
    ],
    options: {
      glass: "Clear, tinted, frosted, toughened, or double-glazed glass with decorative arch bars.",
      hardware: "Reinforced mullion couplers, weather-grade gaskets, and optional side sash locks.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Wipe frames and glass gently with mild soapy water."
  },
  {
    id: "upvc-radius-window",
    title: "uPVC Radius Window",
    group: "uPVC",
    image: "/images/upvc-radius-window.svg",
    href: "/catalogue/upvc-radius-window",
    whatItIs: "A single vertical rectangular window smoothly crowned with a continuous curved semicircular radius arch top inside one unified uPVC frame.",
    whereItSuits: "Stairwells, foyers, bedrooms, corridors, and arched masonry walls.",
    benefits: [
      "Softens clean modern rooms with an elegant curved top line.",
      "Custom bent uPVC profile matches arched wall openings seamlessly.",
      "Tight permanent sealing keeps dust, rain, and insects outside.",
      "Available with clear, frosted, or tinted glazing."
    ],
    options: {
      glass: "Custom-cut clear, tinted, frosted, or toughened glass.",
      hardware: "Glazing beads and EPDM perimeter weather seals.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Wash glass with standard glass cleaner and wipe curved frame with mild soap."
  },
  {
    id: "upvc-round-window",
    title: "uPVC Round Window",
    group: "uPVC",
    image: "/images/upvc-round-window.svg",
    href: "/catalogue/upvc-round-window",
    whatItIs: "A full circular architectural accent window fabricated from precision heat-bent uPVC profiles, optionally finished with slender cross mullions.",
    whereItSuits: "Stair landings, gable walls, foyers, pooja rooms, bathrooms, and feature facades.",
    benefits: [
      "Distinctive sculptural circle brings focused daylight to accent walls.",
      "Fully sealed circular frame resists monsoon rain and coastal humidity.",
      "Zero warping, swelling, or wood repainting required.",
      "Available with clear, frosted privacy, or tinted glass."
    ],
    options: {
      glass: "Custom circular clear, frosted, tinted, or toughened glass.",
      hardware: "Circular glazing beads, EPDM seals, and optional cross mullions.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Clean glass pane and wipe circular uPVC frame with mild soap water."
  },
  {
    id: "upvc-two-panel-sliding",
    title: "uPVC Two-Panel Sliding Window",
    group: "uPVC",
    image: "/images/upvc-two-panel-sliding.svg",
    href: "/catalogue/upvc-two-panel-sliding",
    whatItIs: "Classic two-shutter horizontal sliding uPVC window gliding smoothly side-by-side on precision bottom rollers inside a compact reinforced track.",
    whereItSuits: "Bedrooms, kitchens, study rooms, and standard wall openings where swing clearance is tight.",
    benefits: [
      "Space-saving horizontal glide never interferes with curtains or grills.",
      "Smooth interlocking brush seals help block dust and insects.",
      "Galvanized steel reinforcement keeps shutters rigid and straight.",
      "Available with clear, tinted, or frosted privacy glass."
    ],
    options: {
      glass: "Clear, tinted, frosted, toughened, or double-glazed glass.",
      hardware: "Bottom rollers, interlocking handles, crescent/touch lock, and brush seals.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Vacuum bottom tracks periodically and wipe frames with mild soap water."
  },
  {
    id: "upvc-three-panel-sliding",
    title: "uPVC Three-Panel Sliding Window",
    group: "uPVC",
    image: "/images/upvc-three-panel-sliding.svg",
    href: "/catalogue/upvc-three-panel-sliding",
    whatItIs: "A wider three-shutter horizontal sliding uPVC window on multi-track profiles, ideal for wide bedrooms and living room walls seeking balanced ventilation.",
    whereItSuits: "Living rooms, master bedrooms, wide kitchen walls, and balconies.",
    benefits: [
      "Covers wider spans smoothly without oversized single sashes.",
      "Flexible opening layout lets you slide shutters left or right.",
      "Steel-reinforced frame tracks prevent sagging over time.",
      "Brush seals keep tracks quieter and reduce road dust."
    ],
    options: {
      glass: "Clear, tinted, frosted, toughened, or double-glazed glass.",
      hardware: "Tandem bottom rollers, interlock handles, multi-track brush seals.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Clear grit from sliding tracks every few months for effortless gliding."
  },
  {
    id: "upvc-four-panel-sliding",
    title: "uPVC Four-Panel Sliding Window",
    group: "uPVC",
    image: "/images/upvc-four-panel-sliding.svg",
    href: "/catalogue/upvc-four-panel-sliding",
    whatItIs: "Four symmetrical glass shutters sliding smoothly on reinforced horizontal tracks so the center two panels part wide open toward each end.",
    whereItSuits: "Large halls, wide master bedrooms, dining walls, and garden-facing openings.",
    benefits: [
      "Center-parting layout opens a wide clear view right in the middle.",
      "Balanced four-panel proportions suit wide modern rooms.",
      "Smooth roller tracks carry wide glazed panes effortlessly.",
      "Zero inward or outward swing keeps indoor furniture layouts free."
    ],
    options: {
      glass: "Clear, tinted, toughened, or double-glazed glass.",
      hardware: "Heavy-duty tandem rollers, center interlock locks, and brush seals.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Vacuum bottom tracks periodically and wipe frames gently with mild soap."
  },
  {
    id: "upvc-five-panel-sliding",
    title: "uPVC Five-Panel Sliding Window",
    group: "uPVC",
    image: "/images/upvc-five-panel-sliding.svg",
    href: "/catalogue/upvc-five-panel-sliding",
    whatItIs: "An expansive five-shutter horizontal sliding window system engineered for extra-wide residential living walls, villas, and commercial viewing fronts.",
    whereItSuits: "Extra-wide living rooms, villas, showrooms, and enclosed terrace walls.",
    benefits: [
      "Spans extra-wide openings with slim balanced panel divisions.",
      "Multiple sliding leaves let you control airflow across the room.",
      "Steel-reinforced multi-track profiles deliver reliable wind rigidity.",
      "Low-maintenance finish stands up to sun and monsoon weather."
    ],
    options: {
      glass: "Clear, tinted, toughened, or double-glazed glass.",
      hardware: "Heavy-duty tandem rollers, interlock handles, and weather brush seals.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Keep bottom tracks swept clean of dust and grit for smooth gliding."
  },
  {
    id: "upvc-six-panel-sliding",
    title: "uPVC Six-Panel Sliding Window",
    group: "uPVC",
    image: "/images/upvc-six-panel-sliding.svg",
    href: "/catalogue/upvc-six-panel-sliding",
    whatItIs: "Our widest six-shutter horizontal sliding window assembly designed for grand panoramic walls, duplex living rooms, and wide balcony enclosures.",
    whereItSuits: "Panoramic hall walls, duplex villas, banquet spaces, and wide commercial fronts.",
    benefits: [
      "Maximises panoramic daylight across full-wall openings.",
      "Center-opening six-panel configuration creates dramatic open airflow.",
      "Heavy-duty steel-reinforced frames support wide glazing spans.",
      "Weather-sealed tracks keep rain drainage controlled during monsoons."
    ],
    options: {
      glass: "Toughened clear, tinted, reflective, or double-glazed glass.",
      hardware: "Heavy-duty tandem rollers, multi-point interlock locks, and EPDM/brush seals.",
      colour: "White, Brown, Dark Gray, Teak, Dark Brown, Wengue, Black, Wood Laminated, and Gray."
    },
    priceGuide: "Quote on survey",
    priceDisclaimer: "Quote provided on free site measurement in Rajahmundry.",
    maintenance: "Vacuum bottom tracks regularly and wipe frames with mild soapy water."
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
    priceGuide: "Est. ₹600–₹850 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹600–₹950 guide) based on profile series, hardware, and glass choice. Final written quote after free site measurement.",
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
    priceGuide: "Est. ₹500–₹750 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹500–₹900 guide); toughened glass and heavy tracks affect final rate. Final written quote after free site measurement.",
    maintenance: "Brush and vacuum the sliding track regularly — sand and small pebbles wear down rollers fastest. Clean glass and wipe seals with mild soap."
  },
  {
    id: "upvc-slide-fold-door",
    title: "uPVC Slide & Fold (Bi-Fold) Doors",
    group: "uPVC",
    image: "/images/upvc-slide-fold.jpg",
    href: "/catalogue/upvc-slide-fold-door",
    whatItIs: "Multi-panel hinged glass doors that fold neatly like a concertina and stack flat to one or both sides, opening up to 90% of the entire wall width.",
    whereItSuits: "Living room to garden walls, large balconies, terrace party decks, and dining-verandah openings.",
    benefits: [
      "Opens almost the entire opening for seamless indoor-outdoor living.",
      "Smooth top-hung or bottom-rolling bogie hardware moves multi-panel stacks effortlessly.",
      "One lead panel can work as an everyday single swing door.",
      "Perimeter EPDM gaskets seal tightly against monsoon wind and dust when shut."
    ],
    options: {
      glass: "Toughened clear, tinted, frosted, or DGU double-glazed safety glass.",
      hardware: "Heavy-duty bi-fold hinge bogies, intermediate carriers, multi-point locks, and flush D-handles.",
      colour: "Classic white, anthracite grey, golden oak, or walnut laminated foils."
    },
    priceGuide: "Est. ₹800–₹1,050 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹800–₹1,200 guide) depending on panel count and hardware brand. Final written quote after free site measurement.",
    maintenance: "Keep bottom track free of grit and leaves; lubricate hinge pins lightly once a year."
  },
  {
    id: "upvc-lift-slide-door",
    title: "uPVC Lift & Slide Doors",
    group: "uPVC",
    image: "/images/glass-sliding-door.jpg",
    href: "/catalogue/upvc-lift-slide-door",
    whatItIs: "Premium heavy-duty sliding door system where rotating the handle gently lifts the giant glass sash off its weather seals so it glides with fingertip ease, then lowers it back down for an airtight lock.",
    whereItSuits: "Large villa balconies, penthouses, sea- or river-facing decks, and tall wide living-room walls.",
    benefits: [
      "Carries very tall and heavy toughened/DGU glass panes smoothly.",
      "Compression sealing when lowered gives far better sound and rain blocking than standard sliders.",
      "Low-threshold floor track makes stepping onto balconies easy and trip-free.",
      "Heavy-duty locking secures wide spans reliably."
    ],
    options: {
      glass: "8mm–12mm toughened safety glass, laminated acoustic glass, or 24mm DGU units.",
      hardware: "European lift-and-slide carriage rollers, long lever handle, stainless steel rail track, and multi-point hook lock.",
      colour: "White, anthracite grey, golden oak, or walnut laminated foils."
    },
    priceGuide: "Est. ₹850–₹1,150 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹800–₹1,200+ guide) based on sash weight and glass spec. Final written quote after free site measurement.",
    maintenance: "Keep the stainless steel bottom rail clean of sand and grit so carriages roll silently."
  },
  {
    id: "upvc-panel-door",
    title: "uPVC Panel Doors",
    group: "uPVC",
    image: "/images/upvc-panel-door.jpg",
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
    id: "upvc-main-entrance-panel",
    title: "uPVC Main Entrance Panel Door",
    group: "uPVC",
    image: "/images/upvc-main-door.jpg",
    href: "/catalogue/upvc-main-entrance-panel",
    whatItIs: "Heavy-duty steel-reinforced uPVC entrance door featuring decorative insulated sandwich panels with optional vertical frosted or clear toughened glass inserts.",
    whereItSuits: "Apartment foyers, utility-side entrances, covered villa porches, and modern residential main doors.",
    benefits: [
      "Rich wood-grain laminated look without termites, swelling, or yearly polishing.",
      "Reinforced door frame and multi-point hook lock for everyday security.",
      "Insulated core cuts hallway noise and keeps AC air indoors.",
      "Easy wipe-clean surface stands up to monsoon humidity."
    ],
    options: {
      glass: "Optional vertical frosted or toughened clear glass strip; decorative panel motifs available.",
      hardware: "Heavy-duty 3D door hinges, multi-point mortise lock with key cylinder, and stainless steel pull/lever handle.",
      colour: "Walnut, golden oak, anthracite grey, or classic white laminated finishes."
    },
    priceGuide: "Est. ₹9,500–₹14,500 / unit*",
    priceDisclaimer: "Estimate per standard single entrance door unit depending on foil finish, panel design, and lockset. Final written quote after free site measurement.",
    maintenance: "Wipe laminated panel and SS handle with a soft damp cloth; lubricate cylinder lightly once a year."
  },
  {
    id: "aluminium-sliding-window",
    title: "Aluminium Sliding Windows (38mm)",
    group: "Aluminium",
    image: "/images/cat-aluminium.jpg",
    href: "/aluminium/windows#aluminium-sliding-window",
    whatItIs: "Slim metal-framed sliding windows extruded from structural aluminium alloy (commonly 38mm / 6063 T6). Shutters slide sideways on tracks with a clean, narrow border around the glass.",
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
    priceGuide: "Est. ₹450–₹650 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹450–₹750 38mm guide) based on section weight, finish, and glass. Final written quote after free site measurement.",
    maintenance: "Vacuum dust out of the bottom track every 2–3 months and wipe powder-coated frames with a soft cloth and mild detergent."
  },
  {
    id: "aluminium-casement-window",
    title: "Aluminium Casement Windows",
    group: "Aluminium",
    image: "/images/aluminium-casement-window.jpg",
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
    priceGuide: "Est. ₹600–₹820 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹600–₹950 guide) based on section thickness, coating, and glass. Final written quote after free site measurement.",
    maintenance: "Wipe frames and glass gently with mild soapy water; avoid abrasive scrubbers that can scratch powder coating."
  },
  {
    id: "aluminium-slim-window",
    title: "Slim Architectural Aluminium System",
    group: "Aluminium",
    image: "/images/aluminium-slim-window.jpg",
    href: "/catalogue/aluminium-slim-window",
    whatItIs: "Ultra-slim architectural aluminium sliding and window system engineered with minimal sightlines (concealed outer frames and super-narrow interlocks) for maximum uninterrupted glass views.",
    whereItSuits: "Luxury villas, penthouses, contemporary living rooms, and architect-designed homes.",
    benefits: [
      "Ultra-narrow metal borders create a sleek near-frameless glass aesthetic.",
      "High-strength structural alloy carries tall floor-to-ceiling panes.",
      "Precision multi-wheel stainless steel rollers glide effortlessly.",
      "Premium anodized or matte powder-coated finishes resist fading and rust."
    ],
    options: {
      glass: "8mm–12mm toughened glass, laminated safety glass, or DGU solar-control units.",
      hardware: "Concealed recessed pulls, heavy-duty SS tandem rollers, and multi-point flush locks.",
      colour: "Matte black, charcoal grey, bronze anodized, or champagne metallic finishes."
    },
    priceGuide: "Est. ₹1,000–₹1,450 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹1,000–₹1,800 slim system guide) based on profile brand, glass, and opening height. Final written quote after free site measurement.",
    maintenance: "Clean glass with mild spray and vacuum recessed floor tracks periodically."
  },
  {
    id: "aluminium-balcony-door",
    title: "Aluminium Balcony Sliding Doors",
    group: "Aluminium",
    image: "/images/aluminium-balcony-door.jpg",
    href: "/aluminium/doors#aluminium-balcony-door",
    whatItIs: "Heavy-duty slimline sliding and lift-and-slide glass doors built from deep aluminium tracks designed to carry tall, heavy glass panels.",
    whereItSuits: "Large balconies, penthouses, living-room decks, and patio walls where you want wide uninterrupted glass views.",
    benefits: [
      "Supports tall and wide glass panes with very slim vertical joints.",
      "Low-threshold tracks make stepping onto the balcony comfortable.",
      "Multi-track layouts open up a wide share of the wall.",
      "Powder-coated or anodized aluminium will not warp under direct afternoon sun."
    ],
    options: {
      glass: "8mm–12mm toughened glass, tinted/reflective glass, laminated safety glass, or DGU units.",
      hardware: "Heavy-duty tandem/lift-and-slide rollers, multi-point locks, and long pull handles.",
      colour: "Matte black, charcoal grey, champagne, anodized silver, or custom powder-coated shades."
    },
    priceGuide: "Est. ₹650–₹950 / sq.ft*",
    priceDisclaimer: "Estimate only based on span, glass thickness, and roller hardware. Final written quote after free site measurement.",
    maintenance: "Clear leaves, grit, and dust from the bottom track regularly so heavy glass panels roll effortlessly. Rinse hardware gently if exposed to rain dust."
  },
  {
    id: "aluminium-folding-door",
    title: "Aluminium Folding (Bi-Fold) Doors",
    group: "Aluminium",
    image: "/images/aluminium-folding-door.jpg",
    href: "/catalogue/aluminium-folding-door",
    whatItIs: "Slim yet ultra-rigid aluminium concertina folding doors. Multiple tall glass leaves hinge together and fold neatly aside to turn an entire balcony wall into open space.",
    whereItSuits: "Terrace sit-outs, villa garden walls, rooftop lounges, cafes, and wide balcony openings.",
    benefits: [
      "Strong slim aluminium profiles handle taller spans than standard uPVC bi-folds.",
      "Opens nearly the entire wall width for gatherings and evening breeze.",
      "Smooth stainless steel bogie rollers carry heavy toughened/DGU panes.",
      "Weather-resistant powder-coated finishes stand up to strong sun and rain."
    ],
    options: {
      glass: "8mm–10mm toughened clear, tinted, frosted, or DGU safety glass.",
      hardware: "Heavy-duty aluminium bi-fold hinge bogies, intermediate carriers, drop bolts, and multi-point handle lock.",
      colour: "Matte black, charcoal grey, bronze, anodized silver, or custom powder coat."
    },
    priceGuide: "Est. ₹900–₹1,200 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹900–₹1,400 folding guide) depending on panel count and track hardware. Final written quote after free site measurement.",
    maintenance: "Sweep sand and leaves out of the bottom channel; oil hinge pins lightly once a year."
  },
  {
    id: "office-partitions",
    title: "Office Glass Partitions",
    group: "Aluminium",
    image: "/images/office-partitions.jpg",
    href: "/upvc/windows#office-partitions",
    whatItIs: "Fixed or partly openable glazed walls built with slim aluminium or uPVC frames to divide an interior floor into cabins, meeting rooms, or study areas without brick work.",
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
      colour: "Powder-coated grey/black/silver aluminium or white uPVC frames."
    },
    priceGuide: "Est. ₹300–₹450 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹300–₹500 partition guide) based on frame material, glass thickness, and door inclusions. Final written quote after free site measurement.",
    maintenance: "Clean glass panels with standard glass spray and wipe frames with a damp cloth. Check door closer/hinge alignment annually in busy offices."
  },
  {
    id: "fixed-fiberglass-mesh",
    title: "Fixed Fiberglass Frame Mesh",
    group: "Mesh",
    image: "/images/mesh-fixed-fiberglass.jpg",
    href: "/catalogue/fixed-fiberglass-mesh",
    whatItIs: "Custom-cut charcoal fiberglass insect screen stretched taut inside a slim fixed aluminium or uPVC frame and mounted flush to your window opening. Simple, budget-friendly, and barely noticeable from indoors.",
    whereItSuits: "Bedrooms, kitchens, bathrooms, ventilators, and windows that stay open for airflow without needing a sliding or folding track.",
    benefits: [
      "Most affordable permanent insect screen option for full-house installations.",
      "Fine dark fiberglass weave keeps out mosquitoes and flies while keeping outside views clear.",
      "Will not rust, dent, or corrode in Rajahmundry humidity and monsoons.",
      "Slim fixed frame pops out easily with clips for periodic washing."
    ],
    options: {
      glass: "Fiberglass insect mesh (18×16 weave standard) in dark charcoal grey or black for clear visibility.",
      hardware: "Slim extruded aluminium or uPVC outer frame, rubber spline cord, and corner turn-clips or screw mounts.",
      colour: "White, ivory, brown, charcoal grey, or matte black frame options."
    },
    priceGuide: "Est. ₹60–₹120 / sq.ft*",
    priceDisclaimer: "Estimate installed range only (India 2026 guide). Final written quote depends on frame finish, opening count, and site measurement.",
    maintenance: "Brush off loose dust with a soft paintbrush or wipe gently with mild soap and water every few months."
  },
  {
    id: "velcro-magnetic-mesh",
    title: "Velcro / Magnetic Mosquito Mesh",
    group: "Mesh",
    image: "/images/mesh-velcro-magnetic.jpg",
    href: "/catalogue/velcro-magnetic-mesh",
    whatItIs: "Lightweight, removable fiberglass or polyester mesh bordered with hook-and-loop velcro or flexible magnetic strips that snap cleanly onto existing wooden, steel, aluminium, or uPVC window frames with zero heavy drilling.",
    whereItSuits: "Rented flats, existing steel-grill windows, compact bedroom windows, and homeowners wanting quick wash-and-refit screens.",
    benefits: [
      "Quick non-invasive installation without altering your existing window shutters.",
      "Peels off cleanly in seconds for washing in plain water and snaps right back on.",
      "Budget-friendly way to cover every window opening in a 2BHK or 3BHK flat.",
      "Sealed perimeter edge prevents small insects from slipping through gaps."
    ],
    options: {
      glass: "Standard fiberglass or stronger polyester insect mesh stitched with reinforced perimeter border tape.",
      hardware: "Adhesive/riveted magnetic strip or heavy-duty nylon velcro perimeter kit.",
      colour: "Dark grey/black mesh with white, ivory, brown, or grey border strips."
    },
    priceGuide: "Est. ₹75–₹120 / sq.ft*",
    priceDisclaimer: "Estimate installed range only (India 2026 guide). Final written quote after free site measurement in Rajahmundry.",
    maintenance: "Detach and rinse under gentle running water every 2–3 months; air dry flat before re-attaching."
  },
  {
    id: "sliding-framed-mesh",
    title: "Sliding Framed Mesh",
    group: "Mesh",
    image: "/images/mesh-sliding-framed.jpg",
    href: "/catalogue/sliding-framed-mesh",
    whatItIs: "Rigid aluminium or uPVC mesh shutter mounted on bottom rollers that glides smoothly sideways along a dedicated track. Ideal for pairing with 2-track or 3-track sliding windows and balcony doors.",
    whereItSuits: "Sliding bedroom windows, hall-to-balcony doors, kitchens, and high-use openings where you need effortless daily access.",
    benefits: [
      "Glides smoothly on rollers without taking up indoor or outdoor swing space.",
      "Choice of fiberglass, aluminium, or heavy-duty SS304 mesh inside the shutter.",
      "Interlocking brush seals along edges block mosquitoes, dust, and crawling insects.",
      "Strong framed construction withstands frequent family opening and closing."
    ],
    options: {
      glass: "Fiberglass, aluminium, or SS304 stainless steel mesh mounted with rubber spline.",
      hardware: "Bottom track rollers, slimline pull handle, brush weather seals, and optional corner latch.",
      colour: "White, anthracite grey, matte black, bronze, or wood-grain laminated frames."
    },
    priceGuide: "Est. ₹120–₹250 / sq.ft*",
    priceDisclaimer: "Estimate installed range only (India 2026 guide); varies by mesh media (fiberglass/aluminium/SS304) and track addition. Final quote on site survey.",
    maintenance: "Vacuum dust from the sliding track every 2 months and wipe the mesh softly with a damp cloth."
  },
  {
    id: "openable-hinged-mesh",
    title: "Openable / Hinged Mesh",
    group: "Mesh",
    image: "/images/mesh-openable-hinged.jpg",
    href: "/catalogue/openable-hinged-mesh",
    whatItIs: "Swinging insect screen door or window shutter hung on heavy-duty hinges with a magnetic latch. Opens smoothly inward or outward like a regular door for clear walkthrough access.",
    whereItSuits: "Main doors, kitchen utility doors, balcony swing doors, and casement windows where sliding tracks will not fit.",
    benefits: [
      "Full 100% clear opening width when swung open for moving items and foot traffic.",
      "Works smoothly with fiberglass, aluminium, or pet-safe SS304 steel mesh.",
      "Optional self-closing spring hinges keep mosquitoes out automatically.",
      "Bottom kick-plate option protects lower mesh from footwear and pets."
    ],
    options: {
      glass: "Fiberglass, aluminium wire, or heavy-duty SS304 stainless steel mesh.",
      hardware: "Heavy-duty SS/aluminium hinges, magnetic door catch, optional hydraulic/spring closer, and D-pull handle.",
      colour: "Powder-coated white, matte black, charcoal grey, brown, or anodized finishes."
    },
    priceGuide: "Est. ₹180–₹350 / sq.ft*",
    priceDisclaimer: "Estimate installed range only (India 2026 guide) depending on frame thickness and chosen mesh material. Final written quote after free site measurement.",
    maintenance: "Wipe mesh gently with a damp cloth and oil hinges lightly once a year."
  },
  {
    id: "pleated-retractable-mesh",
    title: "Pleated Retractable Mesh",
    group: "Mesh",
    image: "/images/mesh-pleated-retractable.jpg",
    href: "/catalogue/pleated-retractable-mesh",
    whatItIs: "Architectural accordion-style insect screen that slides sideways and folds neatly into a slim vertical cassette when not in use. Ultra-low bottom guide strip keeps balcony doorways comfortable and trip-free.",
    whereItSuits: "Wide balcony sliding doors, French doors, villa sit-outs, and large living-room windows needing a clean, invisible look.",
    benefits: [
      "Folds completely away into a slim side cassette to preserve your full view.",
      "Smooth feather-light glide with ultra-slim bottom guide ideal for senior citizens and kids.",
      "Waterproof pleated fabric resists sagging, dust accumulation, and monsoon humidity.",
      "Custom built for wide multi-panel openings up to balcony door heights."
    ],
    options: {
      glass: "Water-repellent dark grey/black pleated mesh fabric with reinforced tension cords.",
      hardware: "Powder-coated aluminium cassette housing, low-profile bottom guide, magnetic seal strip, and slim pull bar.",
      colour: "White, matte black, charcoal grey, champagne, or custom wood-finish frames."
    },
    priceGuide: "Est. ₹280–₹500 / sq.ft*",
    priceDisclaimer: "Estimate installed range only (India 2026 guide) depending on opening width/height and hardware grade. Final written quote after free site measurement.",
    maintenance: "Vacuum lightly along pleats with a soft brush attachment; avoid pushing or leaning hard on the folded mesh."
  },
  {
    id: "roller-retractable-mesh",
    title: "Roller Retractable Mesh",
    group: "Mesh",
    image: "/images/mesh-roller-retractable.jpg",
    href: "/catalogue/roller-retractable-mesh",
    whatItIs: "Spring-loaded pull-down mosquito mesh housed inside a compact slim cassette box at the top of your window. Pull it down when you open the glass and roll it back up completely out of sight during the day.",
    whereItSuits: "Casement bedrooms, study windows, kitchen windows, and modern apartment windows where fixed screens block daylight or cleaning.",
    benefits: [
      "Disappears completely into the top roller box for unobstructed views and window cleaning.",
      "Smooth spring-assisted rollback with soft magnetic bottom lock.",
      "Side brush channels seal edges tightly against mosquitoes and flying insects.",
      "Compact slim cassette blends neatly with uPVC and aluminium frames."
    ],
    options: {
      glass: "High-visibility coated fiberglass insect mesh designed for smooth vertical rolling.",
      hardware: "Slim aluminium top cassette box, spring recoil shaft, side guide tracks with wind-brush seals, and pull cord.",
      colour: "Classic white, ivory, matte black, anthracite grey, or dark brown powder coat."
    },
    priceGuide: "Est. ₹250–₹450 / sq.ft*",
    priceDisclaimer: "Estimate installed range only (India 2026 guide). Final written quote confirmed after free site measurement in Rajahmundry.",
    maintenance: "Keep side channels clear of dust and wipe the pull bar gently; let the screen retract smoothly without snapping."
  },
  {
    id: "ss304-security-mesh-door",
    title: "SS304 Security Mesh Door",
    group: "Mesh",
    image: "/images/mesh-ss304-security.jpg",
    href: "/catalogue/ss304-security-mesh-door",
    whatItIs: "Heavy-duty architectural security screen door woven from thick rust-proof SS304 stainless steel wire inside a reinforced frame with multi-point locking. Combines mosquito protection, ventilation, and extra physical security.",
    whereItSuits: "Main front doors, ground-floor balcony doors, independent houses, and homes with pets or children needing tamper-resistant airflow.",
    benefits: [
      "Cut-, tear-, pet- and rodent-resistant SS304 stainless steel wire mesh.",
      "Allows you to keep your main wooden door open for breeze while staying protected.",
      "Rust-free marine-grade finish stands up to Rajahmundry heat, dust, and monsoons.",
      "Available with heavy-duty hinges, key lock, and optional multi-point security latch."
    ],
    options: {
      glass: "Heavy-gauge SS304 stainless steel woven security wire mesh (black powder-coated or natural steel finish).",
      hardware: "Reinforced aluminium/steel door frame, heavy SS hinges, multi-point or mortise lockset, and pull handle.",
      colour: "Matte black, dark grey, bronze, white, or wood-grain laminated frames."
    },
    priceGuide: "Est. ₹350–₹650 / sq.ft*",
    priceDisclaimer: "Estimate installed range only (India 2026 guide) depending on wire gauge, frame strength, and lockset. Final written quote after free site measurement.",
    maintenance: "Wipe SS304 mesh periodically with mild soapy water and a soft cloth to remove road dust."
  },
  {
    id: "aluminium-mesh",
    title: "Aluminium Mesh Window & Door",
    group: "Mesh",
    image: "/images/mesh-aluminium.jpg",
    href: "/catalogue/aluminium-mesh",
    whatItIs: "Durable fine-woven aluminium wire insect mesh fitted inside a rigid powder-coated or anodized aluminium frame. Offers noticeably more rigidity and lifespan than soft fiberglass mesh at a mid-range price.",
    whereItSuits: "Coastal-climate homes, kitchens, utility openings, sliding tracks, and hinged windows needing sturdy rust-free protection.",
    benefits: [
      "Stiffer and longer-lasting than fiberglass while costing less than SS304 steel mesh.",
      "Naturally rust-proof aluminium wire handles humid kitchens and monsoon rain well.",
      "Pairs seamlessly with existing aluminium window and balcony door frames.",
      "Resists mild accidental bumps and everyday wear."
    ],
    options: {
      glass: "Anodized or powder-coated fine aluminium wire mesh (silver grey or charcoal black).",
      hardware: "Rigid extruded aluminium outer frame suitable for fixed, sliding, or hinged mounting.",
      colour: "Silver anodized, matte black, charcoal grey, champagne, or powder-coated white."
    },
    priceGuide: "Est. ₹150–₹300 / sq.ft*",
    priceDisclaimer: "Estimate installed range only (India 2026 guide) based on fixed vs. sliding/hinged frame style. Final written quote after free site measurement.",
    maintenance: "Clean with a soft brush or mild detergent wipe; avoid harsh acidic cleaners on powder coating."
  },
  {
    id: "polyester-pleated-mesh",
    title: "Polyester Pleated Mesh",
    group: "Mesh",
    image: "/images/mesh-polyester-pleated.jpg",
    href: "/catalogue/polyester-pleated-mesh",
    whatItIs: "Value-friendly retractable pleated mosquito screen crafted from UV-stabilized, tear-resistant polyester fabric. Folds smoothly into a slim side cassette while giving the sleek accordion look at a lower cost than heavy cassette systems.",
    whereItSuits: "Apartment balcony doors, bedrooms, French doors, and full-house 2BHK/3BHK installations balancing look and budget.",
    benefits: [
      "Sleek folding pleated look at a more accessible installed cost.",
      "UV-resistant polyester fabric resists fading in strong afternoon sun.",
      "Repels moisture and dries quickly during humid monsoon weather.",
      "Compact folded stack maximises daylight and clear passage."
    ],
    options: {
      glass: "UV-treated waterproof pleated polyester mesh in dark grey or charcoal black.",
      hardware: "Slim aluminium frame with guide strings, magnetic edge closure, and low bottom threshold.",
      colour: "White, matte black, dark grey, bronze, or brown powder-coated frames."
    },
    priceGuide: "Est. ₹250–₹400 / sq.ft*",
    priceDisclaimer: "Estimate installed range only (India 2026 guide). Final written quote after free site measurement in Rajahmundry.",
    maintenance: "Gently vacuum pleats with a soft brush; avoid sharp objects or heavy pressure on the fabric."
  },
  {
    id: "glass-railing",
    title: "Frameless Glass Railing",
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
    priceGuide: "Est. ₹650–₹850 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹650–₹950 guide) depending on glass thickness, spigot vs. U-channel, and handrail. Final written quote after site survey.",
    maintenance: "Clean glass with mild soap and a squeegee to avoid hard-water marks. Wipe SS spigots and handrails with a dry microfiber cloth occasionally."
  },
  {
    id: "glass-shower-partition",
    title: "Frameless Glass Shower Partition",
    group: "Glass",
    image: "/images/glass-shower-partition.jpg",
    href: "/catalogue/glass-shower-partition",
    whatItIs: "Clean dry-and-wet bathroom separator made of 8mm–10mm toughened safety glass held with stainless steel wall clamps, hinges, or a sliding rail kit.",
    whereItSuits: "Modern master bathrooms, apartments, guest bathrooms, and hotel suites.",
    benefits: [
      "Keeps vanity and toilet area dry and clean after showers.",
      "Transparent or frosted glass keeps compact bathrooms feeling spacious.",
      "SS304 rust-resistant hinges and waterproof PVC seal strips prevent splash leaks.",
      "Custom cut to exact wall-to-wall tile measurements."
    ],
    options: {
      glass: "8mm–10mm toughened clear, frosted, fluted, or lightly tinted safety glass.",
      hardware: "SS304 wall-to-glass hinges, sliding rail kit, L-brackets, towel-bar pull handle, and clear sweep seals.",
      colour: "Chrome, brushed SS, or matte black fittings."
    },
    priceGuide: "Est. ₹450–₹650 / sq.ft*",
    priceDisclaimer: "Estimate only for toughened glass panel; shower fitting kits and sliding hardware confirmed after bathroom measurement. Final written quote after free site measurement.",
    maintenance: "Squeegee water off glass after use to reduce hard-water spots; wipe with mild soap water."
  },
  {
    id: "balcony-glass-enclosure",
    title: "Balcony Glass Enclosure",
    group: "Glass",
    image: "/images/balcony-glass-enclosure.jpg",
    href: "/catalogue/balcony-glass-enclosure",
    whatItIs: "Full-height sliding or fixed toughened glass enclosure built along a balcony parapet to block wind, dust, pigeons, and monsoon rain while keeping the full outside view.",
    whereItSuits: "High-rise apartment balconies, utility sit-outs, road-facing verandahs, and rooftop lounges.",
    benefits: [
      "Turns dusty or rainy balconies into usable indoor-outdoor rooms year-round.",
      "Blocks street noise, pigeons, and heavy monsoon splashes.",
      "Clear toughened glass preserves full natural daylight and views.",
      "Can slide open on pleasant evenings for fresh air."
    ],
    options: {
      glass: "8mm–12mm toughened clear, tinted, or reflective safety glass.",
      hardware: "Slim aluminium tracks or frameless top/bottom slider channels, weather seals, and flush pull locks.",
      colour: "Clear or tinted glass with matte black, grey, white, or anodized aluminium channels."
    },
    priceGuide: "Est. ₹650–₹920 / sq.ft*",
    priceDisclaimer: "Estimate only (lower-mid of ₹650–₹950 guide) depending on glass thickness, height, and floor-level access. Final written quote after site survey.",
    maintenance: "Keep bottom track swept free of grit; wipe glass with mild soap and a squeegee."
  },
  {
    id: "elevation-glass",
    title: "Elevation Glass & Facade",
    group: "Glass",
    image: "/images/elevation-glass.jpg",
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

// Complete category lineup with lower-mid India 2026-27 estimate ranges.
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
    priceGuide: "Est. ₹550–₹750 / sq.ft*",
    image: "/images/upvc-casement.jpg",
    href: "/upvc/windows#upvc-casement-window",
    imageFit: "contain"
  },
  {
    id: "cat-upvc-fixed-win",
    title: "uPVC Fixed Windows",
    group: "uPVC",
    benefit: "Sealed glass frames that bring daylight into stairwells and elevations.",
    priceGuide: "Est. ₹350–₹500 / sq.ft*",
    image: "/images/casement-window.jpg",
    href: "/upvc/windows#upvc-fixed-window",
    imageFit: "contain"
  },
  {
    id: "cat-upvc-french-door",
    title: "uPVC French Doors",
    group: "uPVC",
    benefit: "Double-leaf glass doors with multi-point locks for sit-outs and terraces.",
    priceGuide: "Est. ₹600–₹850 / sq.ft*",
    image: "/images/upvc-double-door.jpg",
    href: "/upvc/doors#upvc-french-door"
  },
  {
    id: "cat-upvc-sliding-door",
    title: "uPVC Sliding Doors",
    group: "uPVC",
    benefit: "Wide balcony sliders on reinforced tracks with toughened glass options.",
    priceGuide: "Est. ₹500–₹750 / sq.ft*",
    image: "/images/hero-poster.jpg",
    href: "/upvc/doors#upvc-sliding-door"
  },
  {
    id: "cat-upvc-panel-door",
    title: "uPVC Panel Doors",
    group: "uPVC",
    benefit: "Solid moisture-proof doors for bathrooms, kitchens and utility rooms.",
    priceGuide: "Est. ₹7,500–₹9,500 / unit*",
    image: "/images/upvc-panel-door.jpg",
    href: "/upvc/doors#upvc-panel-door"
  },
  {
    id: "cat-alu-win",
    title: "Aluminium Sliding & Casement",
    group: "Aluminium",
    benefit: "Slim metal frames in powder-coated or anodized finishes for wide views.",
    priceGuide: "Est. ₹450–₹820 / sq.ft*",
    image: "/images/cat-aluminium.jpg",
    href: "/aluminium/windows"
  },
  {
    id: "cat-alu-door",
    title: "Aluminium Balcony Doors",
    group: "Aluminium",
    benefit: "Heavy-duty slim sliding and folding doors built for large glass spans.",
    priceGuide: "Est. ₹650–₹950 / sq.ft*",
    image: "/images/glass-sliding-door.jpg",
    href: "/aluminium/doors#aluminium-balcony-door"
  },
  {
    id: "cat-office-partition",
    title: "Office Partitions",
    group: "Aluminium",
    benefit: "Fixed and glazed aluminium or uPVC partitions for clean, quiet workspaces.",
    priceGuide: "Est. ₹300–₹450 / sq.ft*",
    image: "/images/office-partitions.jpg",
    href: "/upvc/windows#office-partitions"
  },
  {
    id: "cat-mosquito-mesh",
    title: "Mosquito Mesh Systems (9 Styles)",
    group: "Mesh",
    benefit: "Full-house fiberglass, aluminium, polyester & SS304 screens for all doors and windows.",
    priceGuide: "Est. ₹60–₹650 / sq.ft*",
    image: "/images/cat-mesh.jpg",
    href: "/mesh/mosquito-mesh"
  },
  {
    id: "cat-glass-railing",
    title: "Glass Railing",
    group: "Glass",
    benefit: "Frameless toughened safety glass balustrades with SS spigot fittings.",
    priceGuide: "Est. ₹650–₹850 / sq.ft*",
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
