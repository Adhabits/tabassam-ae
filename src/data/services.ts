import type { ImgKey } from "./site";

export type Faq = { q: string; a: string };
export type Service = {
  slug: string;
  title: string;
  /** page headline */
  h1: string;
  /** SEO title (≤ 60 chars) */
  seoTitle: string;
  /** Meta description (≤ 155 chars) */
  seoDescription: string;
  group: "Ceilings" | "Walls & Light" | "Complete Interiors";
  short: string;
  lead: string;
  body: string[];
  includes: string[];
  process: string[];
  faqs: Faq[];
  related: string[];
  cta: string;
  image: ImgKey;
};

export const SERVICES: Service[] = [
  {
    slug: "gypsum-ceiling-dubai",
    title: "Gypsum Ceilings",
    h1: "Gypsum ceilings that shape the whole room",
    seoTitle: "Gypsum Ceiling Design & Installation in Dubai",
    seoDescription:
      "Sculpted gypsum ceilings for villas and premium spaces in Dubai: layered trays, shadow gaps and concealed cove lighting, crafted by TABASSAM since 2006.",
    group: "Ceilings",
    short: "Trays, curves and coves that give a plain room its character.",
    lead: "People notice the ceiling before the sofa. We build trays, curves and coves in gypsum, sized to your room and ready for light.",
    body: [
      "Premium gypsum work is not about adding more layers. It is about deciding exactly where one surface steps away from another, how deep the shadow falls, and where the light hides. Every tray, curve and reveal we form is planned against the room's real proportions, the furniture layout and the way you will use the space at night.",
      "For Dubai villas this usually means a calm perimeter drop that conceals air-conditioning, a raised central field that lets the room breathe, and warm cove lighting that turns the ceiling into the room's main light source after sunset.",
    ],
    includes: [
      "Layered tray and stepped ceilings",
      "Curved and free-form gypsum profiles",
      "Shadow gaps and recessed reveals",
      "Cove details prepared for LED lighting",
      "Moisture-resistant board for wet areas",
      "Taped, three-coat jointing and paint-ready finish",
    ],
    process: ["Site measurement & level survey", "Profile and lighting plan", "Galvanised framework", "Board fixing", "Tape, joint & sand", "Finish and lights-on inspection"],
    faqs: [
      { q: "How long does a gypsum ceiling take for a villa living room?", a: "It depends on the size, the number of levels and the lighting details. After the site visit we share a written programme so you know the working days before anything starts." },
      { q: "Can concealed lighting be added to the ceiling?", a: "Yes. Cove positions, shadow gaps and spotlight locations are planned at the drawing stage so the light looks built-in, not added later." },
      { q: "Will the ceiling crack later?", a: "Cracks almost always come from skipped steps at the joints or a weak framework. We use galvanised framing, joint tape and multiple compound coats on every joint, and inspect each ceiling with a low-angle light before handover." },
      { q: "Can you upgrade the existing ceiling in my villa?", a: "Often, yes. A site review tells us whether the current ceiling can be adapted or should be replaced." },
    ],
    related: ["custom-ceiling-design", "false-ceiling-dubai", "lighting-integration"],
    cta: "Discuss your ceiling",
    image: "living",
  },
  {
    slug: "custom-ceiling-design",
    title: "Custom Ceiling Design",
    h1: "A ceiling designed for your room, not a catalogue",
    seoTitle: "Custom Ceiling Design for Villas & Majlis | Dubai",
    seoDescription:
      "Bespoke ceiling concepts for living rooms, majlis and entrances in Dubai: geometry, light and proportion designed for one room only.",
    group: "Ceilings",
    short: "One ceiling, drawn for one room.",
    lead: "We start with your room: its size, the furniture, where people sit and where the light should fall. Then we draw the ceiling.",
    body: [
      "A majlis, a double-height entrance and a master bedroom each ask something different of the ceiling. We study the room first, its height, where guests sit, where the eye lands, and only then draw the geometry.",
      "Custom does not have to mean ornate. Sometimes the most expensive-looking ceiling is a single precise shadow line and a soft wash of light.",
    ],
    includes: ["Room study and ceiling concept", "Majlis and entrance feature ceilings", "Domes, circles and medallions", "Minimal shadow-line ceilings", "Coordinated lighting layout", "Concept review before execution"],
    process: ["Room study", "Concept sketches", "Proportion review", "Lighting coordination", "Crafted formation", "Detail & light review"],
    faqs: [
      { q: "Can the ceiling be designed around our existing furniture?", a: "Yes. We plan focal points around seating, dining tables and the main view so the ceiling and the room read as one composition." },
      { q: "Do you design majlis ceilings?", a: "Yes, majlis ceilings are some of our most requested work, often with a central feature and layered perimeter light." },
      { q: "Can it be subtle rather than decorative?", a: "Absolutely. Restrained level changes and shadow gaps often create the most refined result." },
    ],
    related: ["gypsum-ceiling-dubai", "lighting-integration", "luxury-villa-decoration-dubai"],
    cta: "Create your ceiling concept",
    image: "majlis",
  },
  {
    slug: "false-ceiling-dubai",
    title: "False Ceilings",
    h1: "False ceilings that hide everything but the light",
    seoTitle: "False Ceiling Company in Dubai: Villas & Offices",
    seoDescription:
      "False ceilings in Dubai that hide AC ducts and services cleanly, with access panels, recessed lighting and a precise, crack-resistant finish.",
    group: "Ceilings",
    short: "AC ducts, cables and pipes disappear above a clean line.",
    lead: "Ducts, cables and sprinklers go above. What you see below is one calm, level surface.",
    body: [
      "In the UAE almost every room hides air-conditioning above the ceiling. A false ceiling has to respect those services: drops, access panels, grille positions, while still looking deliberate.",
      "We coordinate with your MEP contractor on levels and access, then build a straight, level, crack-resistant ceiling ready for lighting.",
    ],
    includes: ["Concealment of AC ducts and services", "Access panels where maintenance is needed", "Recessed and linear light openings", "Office and commercial grid ceilings", "Level setting by laser", "Paint-ready finish"],
    process: ["Site measurement", "Service coordination", "Laser level setting", "Framework installation", "Board fixing", "Jointing & finish"],
    faqs: [
      { q: "What is the difference between a false ceiling and a gypsum ceiling?", a: "A false ceiling is mainly technical. It hides services. A decorative gypsum ceiling is designed to be looked at. Most villas need both, built as one system." },
      { q: "How much height will we lose?", a: "Only as much as the services need. We look for places to keep the centre high and drop only the perimeter." },
      { q: "Can you work around our AC contractor?", a: "Yes. We coordinate levels, grille positions and access panels with the appointed MEP team." },
    ],
    related: ["gypsum-ceiling-dubai", "lighting-integration", "partition-works"],
    cta: "Book a ceiling site visit",
    image: "work",
  },
  {
    slug: "lighting-integration",
    title: "Lighting Integration",
    h1: "Hidden lighting that makes the room glow",
    seoTitle: "Concealed Cove & Ceiling Lighting in Dubai",
    seoDescription:
      "Cove lighting, shadow-gap LEDs and wall-wash details built into gypsum ceilings and panels: warm, glare-free light for Dubai villas.",
    group: "Walls & Light",
    short: "Coves, downlights and LED lines planned before the ceiling closes.",
    lead: "Often the light makes a room look finished, not the furniture. We plan it before the ceiling is closed.",
    body: [
      "Hotels rarely light a room from one bright point in the middle of the ceiling. The light comes from coves, wall-washes and small accents, all hidden. We build those details into the gypsum and panels so the source disappears and only the glow remains.",
      "We plan colour temperature with you, usually a warm 2700K–3000K for living areas, and coordinate the decorative side with your licensed electrical contractor.",
    ],
    includes: ["Cove lighting details", "Shadow-gap LED lines", "Wall-wash and grazing light", "Recessed spotlight layout", "Lighting scenes planning", "Coordination with electrical team"],
    process: ["Lighting intent", "Ceiling & wall coordination", "Position planning", "Profile preparation", "Installation interface", "Night-time review"],
    faqs: [
      { q: "Do you do the electrical work?", a: "We build the decorative details and coordinate positions. Electrical connections are done by a licensed electrical contractor, which we can coordinate with." },
      { q: "Warm or cool light?", a: "For homes we usually recommend warm white (around 2700K–3000K). Cool light tends to make villas feel like offices." },
      { q: "Can lighting be added to an existing ceiling?", a: "Sometimes. A site check confirms depth and access before we recommend it." },
    ],
    related: ["gypsum-ceiling-dubai", "decorative-wall-panels", "custom-ceiling-design"],
    cta: "Discuss your lighting",
    image: "coveline",
  },
  {
    slug: "decorative-wall-panels",
    title: "Decorative Wall Panels",
    h1: "Wall panels that give a plain wall a purpose",
    seoTitle: "Decorative Wall Panels & TV Walls in Dubai",
    seoDescription:
      "Fluted, gypsum and cladded wall panels, feature TV walls and bedheads for Dubai villas: layered surfaces with concealed light.",
    group: "Walls & Light",
    short: "Fluted, framed and backlit panels for TV walls, bedheads and halls.",
    lead: "The TV wall and the bedhead are the two walls you look at most. They deserve a design of their own.",
    body: [
      "Wall panels quietly change the character of a room. We compose rhythm, depth and material, fluted timber, gypsum reliefs, stone-look surfaces, and resolve every edge where the panel meets ceiling, floor and joinery.",
      "Concealed light can be built in to graze the surface, so texture becomes visible at night.",
    ],
    includes: ["Feature TV walls", "Bedhead walls", "Fluted and slatted panels", "Gypsum relief and niches", "Integrated shelves and openings", "Concealed light lines"],
    process: ["Wall survey", "Panel rhythm planning", "Material selection", "Substrate preparation", "Installation", "Edge & junction inspection"],
    faqs: [
      { q: "Can the panel hide TV cables?", a: "Yes. Cable routes, sockets and the TV bracket are planned inside the panel before boarding." },
      { q: "Which materials are available?", a: "Gypsum, MDF with lacquer or veneer, fluted profiles and stone-look finishes. We recommend based on the room and maintenance." },
      { q: "Can lighting be included?", a: "Yes, a grazing light makes texture visible at night while the source stays hidden." },
    ],
    related: ["lighting-integration", "interior-decoration", "renovation-finishing"],
    cta: "Design your feature wall",
    image: "bedroom",
  },
  {
    slug: "partition-works",
    title: "Partition Works",
    h1: "Partition walls that look like they were always there",
    seoTitle: "Gypsum Partitions & Drywall in Dubai",
    seoDescription:
      "Gypsum board partitions and drywall in Dubai for villas, offices and retail: straight, acoustic-ready walls with clean ceiling junctions.",
    group: "Complete Interiors",
    short: "New rooms, niches and arches with clean joints.",
    lead: "A partition should look like part of the original building, with straight joints and no visible patchwork.",
    body: [
      "Drywall partitions let you re-plan a villa or office without heavy construction. What separates a good partition from a temporary-looking one is alignment, straightness and the junction with the ceiling and floor.",
      "We set out by laser, coordinate services inside the wall and deliver paint-ready surfaces.",
    ],
    includes: ["Gypsum board partitions", "Insulated / acoustic-ready walls", "Door and opening preparation", "Service coordination inside walls", "Bulkheads and boxing", "Paint-ready finish"],
    process: ["Layout verification", "Laser setting-out", "Framework", "Service coordination", "Boarding & jointing", "Finish inspection"],
    faqs: [
      { q: "Can partitions include doors?", a: "Yes. Openings are framed to the approved door sizes." },
      { q: "Are they suitable for offices?", a: "Yes, partitions are a core part of our commercial fit-out work." },
      { q: "Can cables run inside the partition?", a: "Yes, services are coordinated before the second side is boarded." },
    ],
    related: ["interior-fit-out-dubai", "commercial-interiors-dubai", "false-ceiling-dubai"],
    cta: "Plan your partitions",
    image: "dining",
  },
  {
    slug: "luxury-villa-decoration-dubai",
    title: "Luxury Villa Decoration",
    h1: "Villa decoration, from the entrance to the last bedroom",
    seoTitle: "Luxury Villa Interior Decoration in Dubai",
    seoDescription:
      "Complete villa interiors in Dubai: ceilings, walls, lighting and finishing coordinated as one architectural language. TABASSAM since 2006.",
    group: "Complete Interiors",
    short: "Ceilings, walls and light designed as one villa.",
    lead: "A villa should feel like one idea from the front door to the most private room.",
    body: [
      "We coordinate ceilings, wall treatments, lighting and finishing as a single architectural language, shaped around how your family lives and entertains.",
      "One team, one standard of finish, one point of contact, from the first site visit to the final walk-through with the lights on.",
    ],
    includes: ["Whole-villa ceiling & lighting concept", "Majlis, living and dining", "Master suites and bedrooms", "Entrances and staircases", "Feature walls and finishes", "Coordinated handover"],
    process: ["Lifestyle consultation", "Villa site assessment", "Interior coordination", "Materials & finishes", "Craft-led execution", "Final inspection"],
    faqs: [
      { q: "Can you work on a newly handed-over villa?", a: "Yes, and it is the best moment. Planning ceilings and lighting before furniture arrives avoids paying twice." },
      { q: "Can the family stay in the villa during works?", a: "Often, yes, with phasing and protection. We review this at the site visit." },
      { q: "Do you work with our interior designer?", a: "Yes. We regularly execute against designer and consultant drawings." },
    ],
    related: ["residential-interiors", "gypsum-ceiling-dubai", "lighting-integration"],
    cta: "Request a villa consultation",
    image: "hall",
  },
  {
    slug: "residential-interiors",
    title: "Residential Interiors",
    h1: "Home interiors made for everyday life",
    seoTitle: "Residential Interior Works for Villas & Apartments | UAE",
    seoDescription:
      "Warm, enduring interiors for villas, townhouses and apartments across the UAE: ceilings, walls, lighting and finishing for everyday living.",
    group: "Complete Interiors",
    short: "Rooms that look good and still work with children, guests and storage.",
    lead: "A home should look special and still be easy to live in on an ordinary Tuesday.",
    body: [
      "We balance elegant detailing with the practical rhythm of family life, durable finishes, maintenance access, and light that works for both a quiet evening and a full house.",
      "Work can cover one room or the whole residence.",
    ],
    includes: ["Living, dining and bedrooms", "Kitchens and wet-area ceilings", "Townhouses and apartments", "Room-by-room upgrades", "Finish selection support", "Protected, phased works"],
    process: ["Home consultation", "Room-by-room review", "Scope coordination", "Finish selection", "Managed execution", "Handover review"],
    faqs: [
      { q: "Can you do just one room?", a: "Yes. Many clients start with the living room or majlis." },
      { q: "Do you work in apartments?", a: "Yes, subject to building management approvals, which we help coordinate." },
      { q: "How is our furniture protected?", a: "Furniture is covered, floors protected and the site cleaned daily." },
    ],
    related: ["luxury-villa-decoration-dubai", "renovation-finishing", "interior-decoration"],
    cta: "Plan your home interior",
    image: "villa",
  },
  {
    slug: "commercial-interiors-dubai",
    title: "Commercial Interiors",
    h1: "Commercial interiors that look like your brand",
    seoTitle: "Commercial Interiors in Dubai: Hospitality, Retail, Clinics",
    seoDescription:
      "Ceilings, partitions and feature walls for hotels, restaurants, salons, clinics and offices in Dubai, programmed around your opening date.",
    group: "Complete Interiors",
    short: "Offices, shops and receptions with a clear identity.",
    lead: "In a shop, office or reception, the ceiling is part of the brand, and the opening date is part of the brief.",
    body: [
      "Restaurants, salons, clinics, showrooms and offices must look right and open on time. We plan decorative work around circulation, brand character and the programme, and coordinate with your fit-out consultant and landlord.",
    ],
    includes: ["Hospitality and F&B", "Salons and clinics", "Retail and showrooms", "Offices and receptions", "Brand feature ceilings & walls", "Night / phased working where possible"],
    process: ["Business brief", "Site survey", "Programme & access", "Finish coordination", "Programmed execution", "Snagging & handover"],
    faqs: [
      { q: "Can you work to a consultant's drawings?", a: "Yes. We execute and coordinate against approved design packages." },
      { q: "Can work be done out of business hours?", a: "This can be discussed depending on the site, building rules and scope." },
      { q: "Do you help with landlord approvals?", a: "We provide the information and drawings our scope needs for approval submissions." },
    ],
    related: ["interior-fit-out-dubai", "partition-works", "decorative-wall-panels"],
    cta: "Discuss your commercial project",
    image: "reception",
  },
  {
    slug: "interior-fit-out-dubai",
    title: "Interior Fit-Out",
    h1: "Interior fit-out, from empty shell to handover",
    seoTitle: "Interior Fit-Out Company in Dubai & UAE",
    seoDescription:
      "Interior fit-out in Dubai from shell to handover: partitions, ceilings, wall finishes and lighting interfaces managed by one experienced team.",
    group: "Complete Interiors",
    short: "Every trade in the right order, from empty shell to handover.",
    lead: "Fit-out is a sequence. When each trade arrives at the right moment, the finish shows it.",
    body: [
      "We manage our scope, partitions, ceilings, decorative surfaces and finishing, with disciplined sequencing so every stage is checked before the next begins.",
      "Clear programmes, regular updates and structured snagging mean fewer surprises at handover.",
    ],
    includes: ["Shell & core to finished space", "Partitions and ceilings", "Wall finishes and panels", "Lighting interfaces", "Programme and progress updates", "Snagging and handover"],
    process: ["Scope definition", "Drawing review", "Programme", "Material approval", "Execution", "Snagging & handover"],
    faqs: [
      { q: "Do you work from consultant drawings?", a: "Yes, approved drawings and specifications guide our scope." },
      { q: "How do we follow progress?", a: "You receive regular photo updates and a programme you can check against." },
      { q: "How is quality checked?", a: "Stage inspections, then a final snagging walk-through before handover." },
    ],
    related: ["commercial-interiors-dubai", "partition-works", "false-ceiling-dubai"],
    cta: "Request a fit-out consultation",
    image: "fitout",
  },
  {
    slug: "interior-decoration",
    title: "Interior Decoration",
    h1: "Interior decoration that feels like one idea",
    seoTitle: "Interior Decoration Services in Dubai & UAE",
    seoDescription:
      "Interior decoration in Dubai that brings ceilings, walls, lighting and finishes together into one calm, consistent atmosphere.",
    group: "Walls & Light",
    short: "Surfaces, details and light chosen to belong together.",
    lead: "A room feels right when the walls, ceiling, materials and light all belong to the same idea.",
    body: [
      "We bring ceilings, walls, light and finishing into one composition so rooms feel complete, personal and calm, and remain elegant long after trends move on.",
    ],
    includes: ["Decorative concept alignment", "Ceiling, wall and light coordination", "Material and colour palette", "Feature elements", "Finishing and touch-up", "Final styling review"],
    process: ["Vision discussion", "Space review", "Concept alignment", "Material selection", "Implementation", "Finishing review"],
    faqs: [
      { q: "Can you work with our architect?", a: "Yes, we coordinate with appointed designers and consultants." },
      { q: "Can work be done in stages?", a: "Yes, phasing is planned around access and priorities." },
      { q: "Residential and commercial?", a: "Both, the approach adapts to how the space is used." },
    ],
    related: ["luxury-villa-decoration-dubai", "decorative-wall-panels", "lighting-integration"],
    cta: "Request an interior consultation",
    image: "entrance",
  },
  {
    slug: "renovation-finishing",
    title: "Renovation & Finishing",
    h1: "Renovation that gives your villa a second start",
    seoTitle: "Villa Renovation & Finishing in Dubai",
    seoDescription:
      "Villa renovation in Dubai focused on ceilings, walls, lighting and finishing, refresh a dated home without rebuilding it.",
    group: "Complete Interiors",
    short: "New ceilings, better light and a proper finish for older rooms.",
    lead: "Most older villas do not need to be rebuilt. They need a new ceiling, better light and a finish that is done properly.",
    body: [
      "Renovation is the art of deciding what to keep, what to improve and how to make every new detail look intentional next to the old. We survey conditions, protect the home and focus the budget where it changes the room most.",
    ],
    includes: ["Ceiling replacement and upgrade", "Water-stain and crack repair", "New lighting details", "Feature walls", "Repainting and finishing", "Protection of occupied homes"],
    process: ["Condition survey", "Priorities", "Protection plan", "Removal & preparation", "New works", "Finishing & review"],
    faqs: [
      { q: "Can we renovate only the main rooms?", a: "Yes. Focused upgrades to the living room, majlis or master suite often make the biggest difference." },
      { q: "What about old cracks and stains?", a: "We find the cause first: joint failure, moisture or movement, then repair or replace." },
      { q: "Can we stay at home?", a: "Often yes, with phasing and daily cleaning. Summer, when families travel, is also a popular time." },
    ],
    related: ["residential-interiors", "gypsum-ceiling-dubai", "decorative-wall-panels"],
    cta: "Discuss your renovation",
    image: "bath",
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);
export const SERVICE_GROUPS = ["Ceilings", "Walls & Light", "Complete Interiors"] as const;
