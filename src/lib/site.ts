export const site = {
  name: "Randy's Brush & Junk Removal Services",
  shortName: "Randy's Brush & Junk Removal",
  // No phone captured for this business — Facebook Messenger is the primary CTA.
  phone: "Message us on Facebook",
  phoneHref: "#",
  facebookUrl: "#", // placeholder — confirm real Facebook page URL
  email: "info@randysbrushjunk.com", // placeholder — confirm with client
  address: "Serving Chattanooga & Rossville, TN",
  mapsHref: "https://maps.google.com/?q=Rossville,+GA",
  hours: "Same-day service available — message us to check today's availability",
  tagline: "Brush, junk & yard debris removal for Chattanooga & Rossville — gone same day.",
  serving: "Junk removal, brush hauling & lawn service for Chattanooga, Rossville & Hamilton County",
  city: "Chattanooga",
  region: "Hamilton County", // broader service region, used in narrative copy
  license: "", // e.g. "Lic. #1043718" — leave blank if not applicable, shows nowhere if empty

  // ── Logo ──────────────────────────────────────────────────────────────
  // "image" = real logo file at /images/logo.png. "wordmark" = CSS text logo
  // (business name + rule lines), used when the client has no vector logo.
  logo: {
    mode: "wordmark" as "image" | "wordmark",
    tagline: "Junk Removal · Brush · Lawn Care", // only shown in wordmark mode
  },

  // ── Header green strip ───────────────────────────────────────────────
  headerTag: "Randy's Brush & Junk Removal — Chattanooga & Rossville, TN",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "Brush and junk removal, yard debris hauling, property cleanouts and lawn service for homeowners and landlords across Chattanooga, Rossville and Hamilton County. Message Randy on Facebook and it's usually gone the same day.",
  footerVisitLine: "Message us on Facebook to schedule",
  footerAreaSuffix: "and surrounding Hamilton County, Tennessee communities.",

  // ── CTA band (bottom of every page) ─────────────────────────────────
  ctaHeading: "Got a pile to clear?",
  ctaHeadingAccent: "We'll haul it off today.",
  ctaSub:
    "Send us a message on Facebook with a photo of what needs to go — brush, junk, yard debris, whatever it is — and we'll get you a price and a time.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to Randy's Brush & Junk Removal. What can we help with?",
    quick: [
      { key: "stock", label: "🧹 Junk or brush removal" },
      { key: "account", label: "🌱 Lawn service" },
      { key: "order", label: "🏚️ Property cleanout" },
      { key: "visit", label: "📍 Service area & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      stock: "Junk or brush removal",
      account: "Lawn service",
      order: "Property cleanout",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what needs to go, or what's the property address?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "Randy's Brush & Junk Removal Services | Chattanooga & Rossville, TN",
      description:
        "Randy's Brush & Junk Removal Services clears brush, junk, yard debris and full property cleanouts across Chattanooga & Rossville, TN, plus lawn mowing. Same-day service — message us on Facebook.",
      keywords: [
        "junk removal Chattanooga TN",
        "brush removal Rossville GA",
        "yard debris removal Chattanooga",
        "junk hauling Hamilton County TN",
        "property cleanout Chattanooga",
        "lawn mowing Rossville",
        "same day junk removal Chattanooga",
        "tree limb removal Chattanooga TN",
      ],
    },
    services: {
      title: "Services | Randy's Brush & Junk Removal — Chattanooga & Rossville, TN",
      description:
        "Brush & tree limb removal, junk hauling, yard debris removal, lawn mowing, property cleanouts and same-day service across Chattanooga & Rossville, TN.",
    },
    contact: {
      title: "Contact | Randy's Brush & Junk Removal — Chattanooga & Rossville, TN",
      description:
        "Message Randy's Brush & Junk Removal Services on Facebook to schedule brush removal, junk hauling, yard cleanup or lawn service in Chattanooga & Rossville, TN.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=Rossville,+GA", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "Brush & Tree Limb Removal",
  "Junk Removal",
  "Yard Debris Removal",
  "Lawn Mowing",
  "Property Cleanout",
  "Same-Day Service",
  "Something Else",
];
export const contactFormButtonLabel = "Request a Free Quote";

// Green icon strip directly under the hero
export const serviceStrip = [
  { label: "Brush & Limb Removal", icon: "warehouse" },
  { label: "Junk Removal", icon: "boxes" },
  { label: "Yard Debris Hauling", icon: "store" },
  { label: "Lawn Mowing", icon: "wrench" },
];

// "Tired of…" pain points
export const painPoints = [
  "Messaging three haulers and hearing nothing back",
  "A quoted price that changes once the truck shows up",
  "Brush piles sitting in the yard for weeks",
  "Waiting all week for a lawn crew that never comes",
  "Junk stacked in the garage with nowhere to take it",
  "Cleanout jobs too big to handle alone",
];

// 2x2 value grid
export const valueProps = [
  {
    icon: "warehouse",
    title: "Same-Day Hauling",
    desc: "Message us with a photo and most brush, junk and yard debris jobs get scheduled and cleared the same day.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "One clear price before we load a single thing — you'll never get a bigger number once the truck's already there.",
  },
  {
    icon: "store",
    title: "We Take It All",
    desc: "Brush, limbs, yard waste, furniture, appliances, cleanout debris — if it needs to go, we'll haul it.",
  },
  {
    icon: "boxes",
    title: "Local & Family-Run",
    desc: "A hometown crew serving Chattanooga and Rossville — not a call center. Straight answers from Randy, every time.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "Same-day and next-day scheduling most weeks",
  "Upfront pricing before any work begins",
  "Brush, junk, yard debris and full cleanouts handled",
  "Lawn mowing add-on for regular upkeep",
  "Residential and rental-property jobs, done right",
];

// Honest trust strip
export const trustBadges = [
  "Upfront Pricing",
  "Same-Day Service",
  "Locally Owned",
  "Fully Insured",
  "Residential & Rental",
  "Family-Run",
];

// What We Do (image cards)
export const services = [
  {
    title: "Brush & Tree Limb Removal",
    desc: "Storm debris, overgrown brush and cut tree limbs cleared from your yard and hauled away — no burn pile left behind.",
    img: "/images/brush-removal.jpg",
  },
  {
    title: "Junk Removal",
    desc: "Old furniture, appliances, mattresses and general junk loaded up and hauled off in one trip, inside or outside the house.",
    img: "/images/hauling-truck.jpg",
  },
  {
    title: "Yard Debris Removal",
    desc: "Leaves, grass clippings, fallen limbs and general yard waste cleared out so your property looks like it's actually been kept up.",
    img: "/images/curbside-pile.jpg",
  },
  {
    title: "Lawn Mowing",
    desc: "Regular mowing, trimming and edging for homeowners and rental properties who'd rather not spend the weekend behind a mower.",
    img: "/images/lawn-mowing.jpg",
  },
  {
    title: "Property Cleanout",
    desc: "Full-property cleanouts for moves, estates and rental turnovers — garage, shed, yard and all, cleared out and hauled off.",
    img: "/images/cleanout-boxes.jpg",
  },
  {
    title: "Same-Day Service",
    desc: "Message us with what needs to go and, most weeks, we can have it scheduled and cleared before the day's out.",
    img: "/images/trimming.jpg",
  },
];

export const reasons = [
  {
    title: "Same-Day, Most Weeks",
    desc: "Message Randy a photo of what's going on and, most weeks, we can get it scheduled and cleared the same day.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before we start loading. No surprise numbers once the truck's already in the driveway.",
  },
  {
    title: "One Crew, Every Job Size",
    desc: "A single armchair or a full property cleanout — same crew, same straight answers, every time.",
  },
  {
    title: "Hometown, Not a Franchise",
    desc: "A local, family-run crew serving Chattanooga and Rossville — you're talking to Randy, not a call center.",
  },
];

export const steps = [
  {
    title: "Message Us on Facebook",
    desc: "Tell us what's going on — brush, junk, a cleanout, or a lawn that needs mowing. A photo helps us quote it fast.",
  },
  {
    title: "We Quote It Upfront",
    desc: "We look at the photos or come take a quick look in person and give you one clear price before anything starts.",
  },
  {
    title: "We Schedule the Truck",
    desc: "Most jobs get scheduled same-day or next-day — we'll confirm a time that works for you.",
  },
  {
    title: "We Load & Haul It Off",
    desc: "Our crew shows up, does the work, and clears everything out — brush, junk, debris, all of it.",
  },
  {
    title: "Your Property, Cleared",
    desc: "Yard's clear, junk's gone, and the property looks the way it should. That's the whole job.",
  },
];

export const testimonials = [
  {
    name: "Karen T.",
    area: "Rossville, TN",
    text: "Had a brush pile from a storm sitting in my yard for a month. Randy's crew messaged back same day, quoted it fair, and had it hauled off before I even got home from work.",
  },
  {
    name: "Marcus D.",
    area: "Chattanooga, TN",
    text: "I manage a couple rental properties and Randy's my go-to for cleanouts between tenants. Fast, upfront price, and they get the whole yard looking right, not just the inside.",
  },
  {
    name: "Ellen S.",
    area: "East Ridge, TN",
    text: "Started with a one-time junk pickup and now they mow my lawn every other week too. Easy to reach on Facebook and they actually show up when they say they will.",
  },
];

export const areas = [
  "Chattanooga",
  "Rossville",
  "East Ridge",
  "Red Bank",
  "Signal Mountain",
  "Soddy-Daisy",
  "Collegedale",
  "Hixson",
  "Ooltewah",
  "Lookout Mountain",
  "Fort Oglethorpe",
  "Ringgold",
];

export const faqs = [
  {
    q: "How do I get a quote?",
    a: "Message us on Facebook with a description or a photo of what needs to go — brush, junk, yard debris, or a lawn that needs mowing — and we'll get you an upfront price.",
  },
  {
    q: "How fast can you come out?",
    a: "Most jobs get scheduled same-day or next-day. Message us what's going on and we'll give you a real time, not a runaround.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. You'll get a clear, upfront price before we load anything — no surprise numbers once the truck's in the driveway.",
  },
  {
    q: "What kind of junk and debris do you take?",
    a: "Brush, tree limbs, yard waste, furniture, appliances, mattresses, general household junk and full property cleanout debris. If you're not sure, just ask.",
  },
  {
    q: "Do you do full property cleanouts?",
    a: "Yes — garage, shed, yard and house, cleared out for moves, estates, and rental turnovers between tenants.",
  },
  {
    q: "Do you offer regular lawn mowing, or just one-time jobs?",
    a: "Both. We do one-time junk and brush pickups as well as ongoing lawn mowing for homeowners and rental properties.",
  },
  {
    q: "Do you charge extra for heavy or bulky items?",
    a: "We factor size and weight into the upfront quote we give you before starting, so there's no surprise add-on once we're there.",
  },
  {
    q: "Do you serve rental and commercial properties, not just homes?",
    a: "We do. We regularly work with landlords and property managers on cleanouts and lawn service across Chattanooga and Rossville.",
  },
];

export const gallery = [
  { img: "/images/hauling-truck.jpg", title: "Junk loaded & hauled off" },
  { img: "/images/curbside-pile.jpg", title: "Yard debris cleared" },
  { img: "/images/brush-removal.jpg", title: "Brush & limb removal" },
  { img: "/images/cleanout-boxes.jpg", title: "Property cleanouts" },
  { img: "/images/lawn-mowing.jpg", title: "Lawn mowing" },
  { img: "/images/trimming.jpg", title: "Trimming & edging" },
  { img: "/images/hauling-truck.jpg", title: "Same-day service" },
  { img: "/images/curbside-pile.jpg", title: "Before & after cleanups" },
];
