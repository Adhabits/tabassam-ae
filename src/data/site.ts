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
  villa: "/images/serene-villa-living",
  commercial: "/images/commercial-interior",
  detail: "/images/material-craft-detail",
  boards: "/images/study-gypsum-boards",
  light: "/images/study-cove-light",
  fitout: "/images/study-fit-out",
  hall: "/images/study-villa-hall",
  bath: "/images/study-bathroom",
  cove: "/images/study-cove-ceiling",
  arch: "/images/study-arch-wall",
  living: "/images/photo-living",
  entrance: "/images/photo-entrance",
  majlis: "/images/photo-majlis",
  bedroom: "/images/photo-bedroom",
  reception: "/images/photo-reception",
  work: "/images/photo-work",
  coveline: "/images/photo-coveline",
  visit: "/images/photo-visit",
  dining: "/images/photo-dining",
} as const;
export type ImgKey = keyof typeof IMG;

export const IMG_ALT: Record<ImgKey, string> = {
  villa: "Bright villa living room with a stepped gypsum ceiling, cove lighting and garden views",
  commercial: "Hospitality reception with curved gypsum ceiling, timber wall cladding and brass details",
  detail: "Close-up of a fluted timber wall panel meeting stone, with a concealed LED line above",
  boards: "Gypsum boards with taped joints forming a stepped tray ceiling",
  light: "Finished tray ceiling with warm cove light and linear lights over an unfinished room",
  fitout: "Villa hall with marble floor, sheer curtains, wall panels and a lit tray ceiling",
  hall: "Furnished villa hall at sunset with cream sofas under a lit tray ceiling",
  bath: "Bathroom with deep red marble walls, a lit shower niche and wall lights",
  cove: "Two-level tray ceiling with warm cove light and slim linear lights",
  arch: "Fluted wall panels with light lines beside an LED-lit arch",
  living: "Villa living room with a stepped gypsum ceiling, warm cove light and a travertine TV wall",
  entrance: "Villa entrance hall with a round lit ceiling recess, fluted wood wall and curved staircase",
  majlis: "Majlis with a rectangular gypsum ceiling recess, carved border and warm cove light",
  bedroom: "Bedroom with a fluted oak panel wall and one warm light line",
  reception: "Clinic reception with a curved gypsum ceiling and cove light over the desk",
  work: "Half-finished gypsum ceiling with steel channels, taped boards and a scaffold tower",
  coveline: "Close-up of a gypsum ceiling corner with a hidden LED strip and a black shadow gap",
  visit: "Laser measure, tape and floor plan on a table in an empty villa room",
  dining: "Gypsum partition with an opening and two niches between dining and living areas",
};

export const IMG_SIZE: Record<ImgKey, [number, number]> = {
  villa: [2048, 1529],
  commercial: [1529, 2048],
  detail: [2048, 1529],
  boards: [1700, 956],
  light: [1700, 956],
  fitout: [1700, 956],
  hall: [1700, 956],
  bath: [1272, 716],
  cove: [1400, 784],
  arch: [1400, 1120],
  living: [1800, 1150],
  entrance: [1800, 1150],
  majlis: [1800, 1150],
  bedroom: [1800, 1150],
  reception: [1800, 1150],
  work: [1800, 1150],
  coveline: [1800, 1150],
  visit: [1800, 1150],
  dining: [1800, 1150],
};

export const NAV = [
  { label: "Services", href: "/services/" },
  { label: "Projects", href: "/projects/" },
  { label: "Process", href: "/process/" },
  { label: "Areas", href: "/areas/" },
  { label: "About", href: "/about/" },
  { label: "Journal", href: "/journal/" },
];
