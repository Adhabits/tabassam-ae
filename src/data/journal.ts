// Journal articles — written for Google search intent ("how much", "vs", "what to do").
// Body uses simple blocks so non-developers can add articles.
export type Block = { h?: string; p?: string; list?: string[] };
export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string; // ISO
  read: string;
  image: "hero" | "ceiling" | "villa" | "commercial" | "detail" | "salon";
  excerpt: string;
  body: Block[];
};

export const POSTS: Post[] = [
  {
    slug: "gypsum-ceiling-cost-dubai",
    title: "What decides the cost of a gypsum ceiling in Dubai",
    seoTitle: "Gypsum Ceiling Cost in Dubai: What Changes the Price",
    description: "The four things that decide what a gypsum ceiling costs in a Dubai villa — size, levels, lighting and access — and how to get an accurate quotation.",
    date: "2026-12-01",
    read: "5 min",
    image: "hero",
    excerpt: "Two ceilings of the same size can be priced very differently. Here are the four things that actually move the number.",
    body: [
      { p: "“How much per square foot?” is the first question almost every villa owner asks. It is a fair question — but the honest answer depends on four things that change the work far more than the area does." },
      { h: "1. The number of levels and curves", p: "A single flat false ceiling is the simplest build. Every additional tier, curve or circular feature adds framing, cutting, jointing and finishing time. A three-tier living-room ceiling with softened corners is a very different job from a flat ceiling of the same size." },
      { h: "2. Concealed lighting details", p: "Cove lighting needs a hidden step, an up-stand to hide the LED, and a smooth surface for the light to wash across. Shadow gaps and linear light lines need precise reveals. These details are what make a ceiling look expensive — and they take skill and time." },
      { h: "3. Height and access", p: "Double-height entrances and staircases need scaffolding and safe access. Rooms with heavy furniture, or homes where the family is still living, need protection and phasing." },
      { h: "4. What is above the ceiling", p: "AC ducts, drainage and existing services decide where the ceiling must drop and where access panels are needed. Coordinating with your MEP contractor early avoids surprises." },
      { h: "How to get an accurate number", list: ["Send photos of each room and your area on WhatsApp", "Tell us which rooms matter most to you", "Book a site visit so levels and services can be measured", "Ask for an itemised quotation, room by room"] },
      { p: "A good quotation should show the scope room by room, the materials, the lighting details and the programme — so you can compare like with like." },
    ],
  },
  {
    slug: "false-ceiling-vs-gypsum-ceiling",
    title: "False ceiling vs gypsum ceiling: what's the difference?",
    seoTitle: "False Ceiling vs Gypsum Ceiling — The Difference Explained",
    description: "A false ceiling hides services; a decorative gypsum ceiling is designed to be looked at. Most UAE villas need both. Here's how they work together.",
    date: "2026-11-20",
    read: "4 min",
    image: "ceiling",
    excerpt: "People use the words for the same thing. They aren't — and knowing the difference helps you brief your contractor.",
    body: [
      { p: "In the UAE, almost every ceiling hides something: air-conditioning ducts, cables, sprinklers. That is the job of a false ceiling. A decorative gypsum ceiling has a different job — to shape light and proportion." },
      { h: "The false ceiling: technical", p: "A false ceiling is suspended below the structural slab to conceal services. It needs to be level, accessible where maintenance is required, and coordinated with AC grilles and lights." },
      { h: "The gypsum ceiling: architectural", p: "A decorative gypsum ceiling adds tiers, curves, coves and shadow gaps. It is designed around the room — where people sit, where the eye lands, and how the room should feel at night." },
      { h: "Why most villas need both", p: "The best results come when both are planned as one system: drop the perimeter to hide the ducts, keep the centre high so the room breathes, and use the step between the two for warm cove light." },
      { h: "Questions to ask your contractor", list: ["Where will the AC grilles and access panels go?", "How much ceiling height will each room lose?", "Is moisture-resistant board used in kitchens and bathrooms?", "How are joints taped and finished to prevent cracks?"] },
    ],
  },
  {
    slug: "after-villa-handover-what-to-do-first",
    title: "Just got your villa keys? Plan the ceiling before the furniture",
    seoTitle: "New Villa Handover in Dubai: What to Upgrade First",
    description: "After a villa handover in Dubai, plan ceilings and lighting before buying furniture. Three common mistakes new owners make — and how to avoid paying twice.",
    date: "2026-11-05",
    read: "4 min",
    image: "villa",
    excerpt: "Three mistakes new villa owners make in the first month — and why the ceiling should come before the sofa.",
    body: [
      { p: "Handover day is exciting. The temptation is to start with furniture. But the order of work decides how much you pay — and how good the villa looks in the end." },
      { h: "Mistake 1: furnishing first", p: "Ceiling and lighting work is easier, cleaner and faster in an empty villa. Moving furniture out later adds cost and risk." },
      { h: "Mistake 2: keeping one bright light in the middle", p: "Builder-grade ceilings often have a single central light. Layered light — coves, wall-washes and a few accents — is what makes a home feel calm and expensive in the evening." },
      { h: "Mistake 3: fixing AC positions too late", p: "Grilles and access panels should be planned with the ceiling design, not around it." },
      { h: "A simple order that works", list: ["Site visit and measurements", "Ceiling and lighting concept per room", "Ceiling, panel and lighting works", "Painting and finishing", "Then: furniture, curtains, styling"] },
    ],
  },
];
export const postBySlug = (s: string) => POSTS.find((p) => p.slug === s);
