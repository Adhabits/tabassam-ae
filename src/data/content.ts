import type { ImgKey } from "./site";
import type { Faq } from "./services";

// ─────────────────────────────────────────────────────────────
//  PROJECTS
//  The current entries are design studies (visualisations of the
//  TABASSAM design language). When real project photos arrive,
//  add them here with `kind: "Completed project"` and put the
//  photos in /public/images/projects/<slug>/.
// ─────────────────────────────────────────────────────────────
export type Project = {
  slug: string;
  title: string;
  kind: "Design study" | "Completed project";
  category: "Villa" | "Commercial" | "Detail";
  location: string;
  image: ImgKey;
  gallery: ImgKey[];
  summary: string;
  brief: string;
  approach: string[];
  scope: string[];
  details: { k: string; v: string }[];
};

export const PROJECTS: Project[] = [
  {
    slug: "villa-of-three-light-tiers",
    title: "The Villa of Three Light Tiers",
    kind: "Design study",
    category: "Villa",
    location: "Villa living room · UAE",
    image: "hero",
    gallery: ["hero", "villa", "salon"],
    summary: "A living room where the ceiling becomes the evening light source: three softened tiers, each with its own warm cove.",
    brief: "Make a large open-plan living room feel intimate after sunset, without a single visible light fitting in the middle of the ceiling.",
    approach: [
      "Three rounded tiers step up toward the centre, so the room gets taller where people stand and lower where they sit.",
      "Each tier hides a warm LED cove. Switched one by one, they create three moods from one ceiling.",
      "A single sculptural pendant marks the seating area, the only visible light in the room.",
    ],
    scope: ["Stepped gypsum ceiling", "Three-tier cove lighting", "Perimeter AC concealment", "Shadow-gap detailing"],
    details: [
      { k: "Ceiling", v: "Three rounded gypsum tiers" },
      { k: "Light", v: "Warm-white concealed coves" },
      { k: "Finish", v: "Smooth matt, paint-ready" },
    ],
  },
  {
    slug: "hospitality-arrival",
    title: "Hospitality Arrival",
    kind: "Design study",
    category: "Commercial",
    location: "Reception & lounge · UAE",
    image: "commercial",
    gallery: ["commercial", "detail", "salon"],
    summary: "A guest arrival sequence of curved ceiling transitions, timber rhythm and restrained brass.",
    brief: "Balance professional circulation with a warm, sophisticated first impression in a guest-facing space.",
    approach: [
      "Curved gypsum transitions lead the eye from the entrance to the reception desk.",
      "Vertical timber cladding gives rhythm and acoustic softness to the long walls.",
      "Light grazes the timber from above so the texture is visible at night.",
    ],
    scope: ["Curved ceiling bulkheads", "Timber wall rhythm", "Integrated grazing light", "Reception feature wall"],
    details: [
      { k: "Ceiling", v: "Curved gypsum transitions" },
      { k: "Walls", v: "Vertical timber rhythm" },
      { k: "Accent", v: "Brushed brass details" },
    ],
  },
  {
    slug: "the-precise-junction",
    title: "The Precise Junction",
    kind: "Design study",
    category: "Detail",
    location: "Material study",
    image: "detail",
    gallery: ["detail", "ceiling", "hero"],
    summary: "A close study of the junctions that define quality: timber, stone, gypsum and light meeting with discipline.",
    brief: "Show how quiet transitions create a stronger sense of luxury than added ornament.",
    approach: [
      "The fluted timber stops a precise distance below the ceiling, leaving a shadow line that hides an LED strip.",
      "Stone and timber meet on a clean vertical line without a cover strip.",
      "The light washes down the flutes, turning the wall into a texture at night.",
    ],
    scope: ["Fluted wall panel", "Shadow gap with LED", "Stone-to-timber junction", "Finish alignment"],
    details: [
      { k: "Gap", v: "Shadow line with concealed LED" },
      { k: "Materials", v: "Timber, stone, gypsum" },
      { k: "Principle", v: "No cover strips" },
    ],
  },
  {
    slug: "the-circular-entrance",
    title: "The Circular Entrance",
    kind: "Design study",
    category: "Villa",
    location: "Double-height entrance · UAE",
    image: "ceiling",
    gallery: ["ceiling", "salon", "villa"],
    summary: "A double-height entrance crowned by concentric gypsum rings that frame a chandelier.",
    brief: "Give a tall entrance a single memorable gesture that welcomes guests and frames the chandelier.",
    approach: [
      "Concentric rings break the circle at one point, so the eye travels around it.",
      "Each ring is lit from behind, giving depth without glare.",
      "The wall below stays calm so the ceiling carries the moment.",
    ],
    scope: ["Circular feature ceiling", "Layered ring lighting", "Chandelier coordination", "Double-height access works"],
    details: [
      { k: "Form", v: "Broken concentric rings" },
      { k: "Height", v: "Double-height space" },
      { k: "Light", v: "Back-lit ring edges" },
    ],
  },
];
export const projectBySlug = (s: string) => PROJECTS.find((p) => p.slug === s);

// ─────────────────────────────────────────────────────────────
//  AREAS — location pages for local SEO
// ─────────────────────────────────────────────────────────────
export type Area = {
  slug: string;
  name: string;
  emirate: string;
  intro: string;
  homes: string;
  focus: string[];
};

export const AREAS: Area[] = [
  {
    slug: "dubai",
    name: "Dubai",
    emirate: "Dubai",
    intro: "From established villa neighbourhoods to newly handed-over communities, Dubai homes ask for ceilings and light that feel calm, generous and quietly expensive.",
    homes: "We work across Dubai's villa communities, townhouses, apartments and commercial spaces — new handovers, renovations of older villas and complete fit-outs.",
    focus: ["Gypsum and feature ceilings", "Concealed cove lighting", "Majlis and living rooms", "Villa renovation", "Commercial fit-out"],
  },
  {
    slug: "dubai-hills-estate",
    name: "Dubai Hills Estate",
    emirate: "Dubai",
    intro: "Contemporary villas with open plans, tall glazing and generous living rooms — ideal for layered ceilings that let the centre of the room breathe.",
    homes: "Many owners here upgrade the builder's flat ceiling soon after handover, adding cove lighting, a raised central field and feature TV walls before furnishing.",
    focus: ["Post-handover ceiling upgrades", "Cove and shadow-gap lighting", "TV and feature walls", "Majlis ceilings"],
  },
  {
    slug: "arabian-ranches",
    name: "Arabian Ranches",
    emirate: "Dubai",
    intro: "One of Dubai's established villa communities, where many homes are ready for a calm, contemporary refresh of ceilings and light.",
    homes: "Typical work here is renovation: replacing dated ceilings, repairing old cracks and stains, and introducing warm concealed light.",
    focus: ["Ceiling replacement", "Crack and stain repair", "Warm lighting upgrades", "Living and majlis refresh"],
  },
  {
    slug: "damac-hills",
    name: "DAMAC Hills",
    emirate: "Dubai",
    intro: "Golf-side villas and townhouses where views and natural light deserve ceilings that frame rather than compete.",
    homes: "Owners often ask for refined perimeter ceilings, concealed AC and evening lighting that keeps the outdoor view the hero.",
    focus: ["Perimeter ceilings", "AC concealment", "View-framing light", "Townhouse interiors"],
  },
  {
    slug: "palm-jumeirah",
    name: "Palm Jumeirah",
    emirate: "Dubai",
    intro: "Sea-facing villas and residences where light changes from bright midday to long golden evenings.",
    homes: "We focus on precise, minimal ceilings and light that complements the sea view, with moisture-aware detailing close to the water.",
    focus: ["Minimal shadow-line ceilings", "Evening light scenes", "Moisture-aware detailing", "Luxury residences"],
  },
  {
    slug: "emirates-hills",
    name: "Emirates Hills",
    emirate: "Dubai",
    intro: "Large, individually designed residences where every room deserves its own ceiling concept.",
    homes: "Work here is usually bespoke: majlis domes, double-height entrances and coordinated lighting across the whole residence, often alongside the owner's architect.",
    focus: ["Bespoke feature ceilings", "Double-height entrances", "Architect coordination", "Whole-residence lighting"],
  },
  {
    slug: "jumeirah",
    name: "Jumeirah & Umm Suqeim",
    emirate: "Dubai",
    intro: "Independent family villas on generous plots — many with large majlis and formal living rooms.",
    homes: "We often renovate ceilings in older villas and design majlis ceilings that are generous enough for family gatherings.",
    focus: ["Majlis ceilings", "Older villa renovation", "Formal living rooms", "Wall panels"],
  },
  {
    slug: "al-barsha",
    name: "Al Barsha",
    emirate: "Dubai",
    intro: "Family villas close to the city, where practical comfort matters as much as elegance.",
    homes: "Typical work: living-room and bedroom ceilings, concealed AC, durable finishes and warmer light.",
    focus: ["Living & bedroom ceilings", "AC concealment", "Durable finishes", "Lighting upgrades"],
  },
  {
    slug: "mirdif",
    name: "Mirdif",
    emirate: "Dubai",
    intro: "A well-loved family area with many villas ready for a contemporary refresh.",
    homes: "We help owners replace tired ceilings, fix old cracks and introduce warm, glare-free light — room by room or across the villa.",
    focus: ["Room-by-room renovation", "Ceiling replacement", "Warm lighting", "Feature walls"],
  },
  {
    slug: "tilal-al-ghaf",
    name: "Tilal Al Ghaf",
    emirate: "Dubai",
    intro: "Newer lagoon-side villas where owners plan their interiors from day one.",
    homes: "The best moment to plan ceilings and lighting is before the furniture arrives — we visit right after handover.",
    focus: ["Post-handover planning", "Ceiling & light concept", "Feature walls", "Majlis design"],
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    emirate: "Abu Dhabi",
    intro: "Villas, palaces and commercial spaces across the capital, where formal majlis and grand entrances are part of daily life.",
    homes: "We take on villa ceilings, majlis designs and commercial fit-out projects in Abu Dhabi, planned around a site visit and a clear programme.",
    focus: ["Majlis and formal spaces", "Grand entrances", "Villa ceilings", "Commercial fit-out"],
  },
  {
    slug: "sharjah",
    name: "Sharjah",
    emirate: "Sharjah",
    intro: "Family villas and growing commercial districts with a strong demand for durable, elegant interiors.",
    homes: "Work includes villa ceilings, majlis, partitions and commercial interiors.",
    focus: ["Villa ceilings", "Majlis", "Partitions", "Commercial interiors"],
  },
  {
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    emirate: "Ras Al Khaimah",
    intro: "Our home since 2006. Our workshop and team are based here, and so are many of our longest client relationships.",
    homes: "Villas, residences, hospitality and commercial spaces across Ras Al Khaimah — from single rooms to complete fit-outs.",
    focus: ["Villa interiors", "Hospitality", "Commercial fit-out", "Renovation"],
  },
];
export const areaBySlug = (s: string) => AREAS.find((a) => a.slug === s);

// ─────────────────────────────────────────────────────────────
//  PROCESS
// ─────────────────────────────────────────────────────────────
export const PROCESS = [
  { n: "01", t: "Conversation", d: "A call or WhatsApp to understand the space, your priorities and timing. Send photos and we can already share first thoughts." },
  { n: "02", t: "Site visit", d: "We measure, check levels and services, photograph the space and listen to how you live in it." },
  { n: "03", t: "Concept & quotation", d: "A clear proposal: ceiling and lighting concept, scope, materials, programme and a transparent quotation." },
  { n: "04", t: "Preparation", d: "Materials approved, protection installed, services coordinated with your MEP or electrical team." },
  { n: "05", t: "Craft", d: "Framework, boards, joints, details and finish — each stage checked before the next one starts." },
  { n: "06", t: "Lights on", d: "A final inspection with low-angle light, snagging, cleaning and a walk-through with you at night." },
];

// ─────────────────────────────────────────────────────────────
//  GENERAL FAQ
// ─────────────────────────────────────────────────────────────
export const FAQS: Faq[] = [
  { q: "Do you work in Dubai?", a: "Yes. TABASSAM is based in Ras Al Khaimah and works on villas, residences and commercial spaces across Dubai and the rest of the UAE." },
  { q: "How do we start?", a: "Send a WhatsApp message with a few photos of the space and your area. We reply with first thoughts and arrange a site visit." },
  { q: "How much does a gypsum ceiling cost?", a: "It depends on four things: the size, the number of levels or curves, the lighting details and access. After a site visit you receive a written, itemised quotation." },
  { q: "Can you work while we live in the villa?", a: "Often, yes. We phase the work, protect furniture and floors, and clean the site daily." },
  { q: "Do you work with interior designers and architects?", a: "Yes. We regularly execute decorative and fit-out scope against approved design packages." },
  { q: "Do you handle commercial projects?", a: "Yes — hospitality, salons, clinics, retail and offices, planned around your opening date." },
  { q: "Will my new ceiling crack?", a: "Most ceiling cracks come from skipped steps at the joints or weak framing. We build to avoid them and inspect every ceiling with a low-angle light before handover." },
];

// ─────────────────────────────────────────────────────────────
//  REVIEWS — add ONLY real reviews, with the client's permission.
//  Leave empty and the section shows a "Read our Google reviews" panel.
// ─────────────────────────────────────────────────────────────
export type Review = { name: string; area: string; text: string; rating: 5 | 4; source: "Google" | "WhatsApp" | "Direct" };
export const REVIEWS: Review[] = [];

// Marquee words on the home page
export const CRAFT_WORDS = ["Gypsum ceilings", "Cove lighting", "Majlis", "Shadow gaps", "Wall panels", "Fit-out", "Partitions", "Renovation"];
