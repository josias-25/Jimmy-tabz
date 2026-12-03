export const SITE = {
  name: "DJ Jimmy Tabz",
  legalName: "Jimmy Tabura",
  tagline: "Turning every celebration into an unforgettable experience.",
  description:
    "Professional DJ serving Portland, Maine, Boston, Massachusetts, and surrounding New England communities. Afrobeats, Amapiano, hip-hop, R&B, Afro-house, dancehall and more for weddings, nightclubs, concerts and private events.",
  url: "https://djjimmytabz.com",
  phone: "+1-207-239-0331",
  phoneDisplay: "(207) 239-0331",
  instagram: "https://www.instagram.com/dj_jimmy_tabz/",
  instagramHandle: "@dj_jimmy_tabz",
  auraUrl: "https://auramaine.com/",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Performances", href: "#performances" },
  { label: "Services", href: "#services" },
  { label: "Music", href: "#music" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#experience" },
  { label: "Booking", href: "#booking" },
  { label: "Contact", href: "#contact" },
];

export type Genre = {
  name: string;
  color: string;
  glow: string;
  speed: number;
  blurb: string;
};

export const GENRES: Genre[] = [
  { name: "Afrobeats", color: "#22c55e", glow: "rgba(34,197,94,0.35)", speed: 1.1, blurb: "Lagos-to-Portland energy — Burna, Wizkid, Rema and the records that never let a floor sit down." },
  { name: "Amapiano", color: "#f59e0b", glow: "rgba(245,158,11,0.35)", speed: 0.8, blurb: "Deep log drums, rolling grooves and that unmistakable South African bounce." },
  { name: "Hip-Hop", color: "#e11d48", glow: "rgba(225,29,72,0.35)", speed: 1.0, blurb: "From golden-era classics to this week's chart-toppers, mixed with precision." },
  { name: "R&B", color: "#a855f7", glow: "rgba(168,85,247,0.35)", speed: 0.6, blurb: "Smooth vocals and slow-burn grooves for dinner hours, first dances and late nights." },
  { name: "Afro-House", color: "#06b6d4", glow: "rgba(6,182,212,0.35)", speed: 1.3, blurb: "Driving percussion and hypnotic builds that carry a crowd deep into the night." },
  { name: "Dancehall", color: "#eab308", glow: "rgba(234,179,8,0.35)", speed: 1.2, blurb: "Riddims, anthems and bashment heat from Kingston to New England." },
  { name: "Reggae", color: "#16a34a", glow: "rgba(22,163,74,0.35)", speed: 0.5, blurb: "Roots, rock, reggae — timeless vibes for daytime events and island-themed nights." },
  { name: "International Hits", color: "#3b82f6", glow: "rgba(59,130,246,0.35)", speed: 1.0, blurb: "Global sounds for multicultural crowds — Latin, French, Arabic, East African and beyond." },
  { name: "Top 40", color: "#ec4899", glow: "rgba(236,72,153,0.35)", speed: 1.1, blurb: "The songs everyone knows, sequenced so the whole room sings along." },
  { name: "Old School", color: "#f97316", glow: "rgba(249,115,22,0.35)", speed: 0.7, blurb: "Throwbacks, classics and nostalgia sets that bring every generation to the floor." },
  { name: "Custom Requests", color: "#22d3ee", glow: "rgba(34,211,238,0.35)", speed: 0.9, blurb: "Your event, your soundtrack — playlists built around your people and your moment." },
];

export type ServiceMotif = "rings" | "sun" | "dots" | "wave" | "stripes" | "orbit";

/**
 * Services, presented as a run of records in the cover flow. Each sleeve
 * has its own colour and motif; `includes` is the "tracklist" on the back.
 */
export const SERVICES: {
  title: string;
  short: string;
  more: string;
  includes: string[];
  color: string;
  ink: "light" | "dark";
  motif: ServiceMotif;
}[] = [
  {
    title: "Nightclubs & Concerts",
    short: "High-energy sets designed for nightlife, concerts, lounges, and packed dance floors.",
    more: "Peak-time mixing, seamless genre transitions and crowd reading honed at Portland's busiest rooms — including sets at AURA Maine and New Bujabelle.",
    includes: ["Peak-time and open-to-close sets", "Opening and support slots", "Afrobeats, Amapiano, hip-hop & more", "Plugs into house sound systems", "Promo-ready for your flyers"],
    color: "#b01e50",
    ink: "light",
    motif: "rings",
  },
  {
    title: "Weddings & Receptions",
    short: "Customized music planning, professional announcements, special dances, and an unforgettable reception experience.",
    more: "Full planning consultations, ceremony and cocktail-hour audio, MC services, and multicultural music programs tailored to both families.",
    includes: ["Planning consultation", "Ceremony & cocktail-hour music", "MC and announcements", "First dance & special moments", "Multicultural music programs"],
    color: "#f1d9c0",
    ink: "dark",
    motif: "sun",
  },
  {
    title: "Graduation Parties",
    short: "Energetic, age-appropriate music that celebrates an important achievement.",
    more: "Clean edits on request, all-ages programming, and the hype moments that make a milestone feel like a headline show.",
    includes: ["Clean edits on request", "All-ages programming", "Graduate shout-outs", "Indoor or outdoor setups", "Requests from the guests"],
    color: "#1f3350",
    ink: "light",
    motif: "dots",
  },
  {
    title: "Birthday Parties",
    short: "Customized playlists and crowd-focused entertainment for milestone birthdays and private celebrations.",
    more: "From intimate dinners to full-scale milestone blowouts — shout-outs, surprise moments and a soundtrack built around the guest of honor.",
    includes: ["Playlist built around the guest of honor", "Shout-outs & surprise moments", "Milestone birthday sets", "Dinner-to-dance-floor pacing", "Sound & lighting options"],
    color: "#e85a18",
    ink: "light",
    motif: "wave",
  },
  {
    title: "Corporate & Community Events",
    short: "Professional entertainment for company celebrations, cultural gatherings, fundraisers, and community events.",
    more: "Reliable, polished and on schedule — background ambience through awards segments to end-of-night dance floors.",
    includes: ["Background & networking music", "Awards and program segments", "Wireless microphones", "Cultural & community celebrations", "On-time, professional setup"],
    color: "#2b2b31",
    ink: "light",
    motif: "stripes",
  },
  {
    title: "Private Parties",
    short: "Music and entertainment customized around the host, audience, venue, and occasion.",
    more: "House parties, holiday gatherings, engagement celebrations and everything between — planned with you, delivered for your guests.",
    includes: ["House & holiday parties", "Engagement celebrations", "Set planned with the host", "Sized to your venue", "Guest requests welcome"],
    color: "#6b1d2f",
    ink: "light",
    motif: "orbit",
  },
];

export const VENUES = [
  { name: "AURA Maine", type: "Performance Highlight", detail: "Portland's premier concert venue and nightlife destination.", featured: true, href: SITE.auraUrl },
  { name: "New Bujabelle", type: "Performance Highlight", detail: "A cornerstone of Portland's international nightlife scene.", featured: true },
  { name: "Portland, Maine", type: "Home Base", detail: "Clubs, lounges and private venues across the city." },
  { name: "Boston, Massachusetts", type: "Regular Market", detail: "Nightlife and event bookings throughout Greater Boston." },
  { name: "Nightclubs", type: "Setting", detail: "Peak-hour residencies and guest sets." },
  { name: "Concerts", type: "Setting", detail: "Opening sets and full live-event support." },
  { name: "Community & Cultural Celebrations", type: "Setting", detail: "Multicultural festivals, fundraisers and gatherings." },
  { name: "Private Venues", type: "Setting", detail: "Halls, restaurants, rooftops and residences." },
  { name: "Wedding Venues", type: "Setting", detail: "Receptions and ceremonies across New England." },
];

export const EVENT_TYPES = [
  "Wedding",
  "Nightclub",
  "Concert",
  "Birthday party",
  "Graduation party",
  "Corporate event",
  "Community event",
  "Private party",
  "Other",
];

export const SERVICE_AREAS = [
  "Portland, Maine",
  "Greater Portland",
  "Southern Maine",
  "Boston, Massachusetts",
  "Greater Boston",
  "Other New England locations by request",
];

export const FAQS = [
  {
    q: "How far in advance should I book?",
    a: "For weddings and large events, 3–9 months ahead is ideal — popular dates fill quickly. Nightclub bookings and smaller private parties can often be arranged within a few weeks. When in doubt, send a request; last-minute availability sometimes opens up.",
  },
  {
    q: "Does DJ Jimmy Tabz travel outside Portland?",
    a: "Yes. DJ Jimmy Tabz regularly performs throughout Portland, Greater Portland, Southern Maine, Boston and Greater Boston, and is available for other New England locations by request. Travel details are confirmed during booking.",
  },
  {
    q: "Can clients request specific songs?",
    a: "Absolutely. Every private booking includes a music consultation where you can share must-play songs, do-not-play lists and special dedications. Guest requests at the event are welcomed and blended into the set whenever they fit the vibe.",
  },
  {
    q: "Does he provide sound and lighting equipment?",
    a: "Yes — professional sound systems, wireless microphones and dance-floor lighting are available and sized to your venue and guest count. If your venue already has a house system, he can plug straight in.",
  },
  {
    q: "How long are the DJ packages?",
    a: "Standard packages run from 2 to 6 hours, with extended and multi-part options (ceremony + cocktail hour + reception, or club open-to-close sets). Every package is quoted around your actual timeline.",
  },
  {
    q: "Is a deposit required?",
    a: "A deposit is required to lock in your date, with the balance due closer to the event. Exact terms are outlined clearly in your booking agreement before you commit.",
  },
  {
    q: "Can he provide music for multicultural weddings?",
    a: "Yes — this is a specialty. DJ Jimmy Tabz regularly blends Afrobeats, Amapiano, dancehall, international hits and American favorites so both sides of the family hear their music and the floor stays full all night.",
  },
  {
    q: "Does he perform at all-age events?",
    a: "Yes. Graduations, community celebrations and family events get energetic, age-appropriate sets with clean edits available on request.",
  },
  {
    q: "What information is needed for an accurate quote?",
    a: "The essentials: event type, date, start and end times, venue and location, expected guest count, and whether you need sound and lighting equipment. The booking form on this site collects everything needed for a fast, accurate quote.",
  },
];

export const TESTIMONIAL_PLACEHOLDERS = [
  {
    role: "Wedding Client",
    text: "Placeholder — a verified review from a wedding couple will appear here once provided.",
  },
  {
    role: "Birthday-Party Client",
    text: "Placeholder — a verified review from a birthday-party host will appear here once provided.",
  },
  {
    role: "Event Organizer",
    text: "Placeholder — a verified review from an event organizer will appear here once provided.",
  },
  {
    role: "Nightclub Guest",
    text: "Placeholder — a verified review from a nightclub guest will appear here once provided.",
  },
  {
    role: "Graduation-Party Host",
    text: "Placeholder — a verified review from a graduation-party host will appear here once provided.",
  },
];

/** Approved photos supplied by DJ Jimmy Tabz (public/images/photos). */
export type Photo = { base: string; widths: number[]; w: number; h: number; alt: string };

const photo = (base: string, widths: number[], w: number, h: number, alt: string): Photo => ({ base, widths, w, h, alt });

export const PHOTOS = {
  liveDecks: photo(
    "/images/photos/jimmy-live-decks",
    [640, 1080],
    1080,
    1620,
    "DJ Jimmy Tabz mixing on a DJ controller under red and blue club lights"
  ),
  portrait: photo(
    "/images/photos/jimmy-portrait-bw",
    [640, 1066],
    1066,
    1600,
    "Black-and-white portrait of DJ Jimmy Tabz in a white cap and sunglasses"
  ),
  backstage: photo(
    "/images/photos/jimmy-backstage",
    [640, 1200],
    1200,
    1468,
    "DJ Jimmy Tabz backstage with a friend, both smiling for the camera"
  ),
};

export type GalleryItem = { label: string; caption?: string; photo?: Photo; hue?: string; icon?: string };

// Real photos lead; the remaining frames wait for approved media.
export const GALLERY_ITEMS: GalleryItem[] = [
  { label: "Behind the decks", caption: "Live set", photo: PHOTOS.liveDecks },
  { label: "Portrait", caption: "Studio session", photo: PHOTOS.portrait },
  { label: "Backstage", caption: "Between sets", photo: PHOTOS.backstage },
  { label: "Live Crowd Reactions", hue: "from-rose-600/70 to-purple-900/80", icon: "🙌" },
  { label: "Weddings", hue: "from-amber-500/50 to-rose-900/80", icon: "💍" },
  { label: "Birthday Celebrations", hue: "from-pink-600/60 to-purple-950/80", icon: "🎂" },
  { label: "Graduation Parties", hue: "from-emerald-600/60 to-slate-950/80", icon: "🎓" },
  { label: "Concert Appearances", hue: "from-red-700/60 to-black/80", icon: "🎤" },
];
