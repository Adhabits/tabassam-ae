// ─────────────────────────────────────────────────────────────
//  TABASSAM Decoration LLC — single source of truth.
//  Change a phone number, email or address here and it updates
//  on every page, in the schema (SEO) and in the footer.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: "TABASSAM Decoration LLC",
  shortName: "TABASSAM",
  tagline: "Building Elegant Interiors Since 2006",
  founded: 2006,
  // Shown in titles & descriptions. Keep under ~155 characters.
  description:
    "Luxury villa interiors, sculpted gypsum ceilings, concealed lighting and interior fit-out across Dubai and the UAE. Crafted by TABASSAM since 2006.",
  // ⚠ Replace with a domain email when available (e.g. info@tabassamdecoration.ae)
  email: "Tabassamdecorerak@gmail.com",
  phones: [
    { label: "Main", display: "+971 50 530 0753", tel: "+971505300753" },
    { label: "Projects", display: "+971 55 530 0753", tel: "+971555300753" },
    { label: "Office", display: "+971 54 407 2055", tel: "+971544072055" },
  ],
  whatsapp: "971505300753",
  whatsappText:
    "Hello TABASSAM, I would like to discuss an interior project and book a site visit.",
  address: {
    // ⚠ Add the exact street / building when confirmed by the client.
    street: "",
    locality: "Ras Al Khaimah",
    region: "Ras Al Khaimah",
    country: "AE",
    countryName: "United Arab Emirates",
  },
  // ⚠ Paste the Google Maps share link of the office once the Google Business Profile is live.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=TABASSAM+Decoration+LLC+Ras+Al+Khaimah",
  // ⚠ Paste the "write a review" link from Google Business Profile.
  googleReviewUrl: "",
  // ⚠ Confirm working hours with the client. Empty = hidden.
  hours: "",
  social: {
    // ⚠ Fill in once the handles are created. Empty = hidden.
    instagram: "",
    tiktok: "",
    facebook: "",
    youtube: "",
    linkedin: "",
  },
  areasServed: [
    "Dubai",
    "Abu Dhabi",
    "Sharjah",
    "Ajman",
    "Ras Al Khaimah",
    "Umm Al Quwain",
    "Fujairah",
  ],
} as const;

export const yearsOfCraft = () => new Date().getFullYear() - SITE.founded;

export const waLink = (text: string = SITE.whatsappText) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

/** Prefix an internal path with the deploy base (GitHub Pages sub-folder safe). */
export const u = (path = "/") => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${base}${p}`;
};

export const IMG = {
  hero: "/images/cinematic-villa-hero",
  ceiling: "/images/sculpted-ceiling-detail",
  villa: "/images/serene-villa-living",
  commercial: "/images/commercial-interior",
  detail: "/images/material-craft-detail",
  salon: "/images/evening-salon-cta",
} as const;
export type ImgKey = keyof typeof IMG;

export const IMG_ALT: Record<ImgKey, string> = {
  hero: "Villa living room at dusk with a three-tier gypsum ceiling and warm concealed cove lighting",
  ceiling: "Double-height entrance with a sculpted circular gypsum ceiling feature and layered light",
  villa: "Bright villa living room with a stepped gypsum ceiling, cove lighting and garden views",
  commercial: "Hospitality reception with curved gypsum ceiling, timber wall cladding and brass details",
  detail: "Close-up of a fluted timber wall panel meeting stone, with a concealed LED line above",
  salon: "Open-plan villa salon with a flowing curved gypsum ceiling and warm indirect light",
};

export const IMG_SIZE: Record<ImgKey, [number, number]> = {
  hero: [2048, 1143],
  ceiling: [1529, 2048],
  villa: [2048, 1529],
  commercial: [1529, 2048],
  detail: [2048, 1529],
  salon: [2048, 1143],
};

export const NAV = [
  { label: "Services", href: "/services/" },
  { label: "Projects", href: "/projects/" },
  { label: "Process", href: "/process/" },
  { label: "Areas", href: "/areas/" },
  { label: "About", href: "/about/" },
  { label: "Journal", href: "/journal/" },
];
