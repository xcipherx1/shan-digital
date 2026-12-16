/**
 * Agency content: the single source for the new site.
 *
 * Rule: everything here is real and attributable. Reviews are verbatim
 * from Google (captured 15 Dec 2026). Numbers name their source. If a
 * figure can't be evidenced, it doesn't go in.
 */

export const pricing = [
  {
    id: "website",
    name: "Website build",
    price: "£1,000",
    unit: "one-off",
    blurb: "A new site, or a rebuild of the one you've got.",
    includes: [
      "Designed around the jobs you want more of",
      "A page for every service you offer",
      "On-page SEO and schema from day one",
      "Fast on phones, ready to rank",
      "Google Business Profile set up and linked",
    ],
  },
  {
    id: "local-seo",
    name: "Local SEO & care",
    price: "£299",
    unit: "a month",
    blurb: "Everything that keeps you climbing, managed for you.",
    includes: [
      "Google Business Profile management",
      "Foundation backlinks and citations",
      "Website updates and hosting care",
      "A new blog post every month",
      "Monthly report in plain English",
    ],
    featured: true,
  },
  {
    id: "google-ads",
    name: "Google Ads",
    price: "£300–£800",
    unit: "a month",
    blurb: "Search and Smart campaigns. Fee scales with your ad budget.",
    includes: [
      "Campaign build and tracking",
      "Weekly search-term clean-up",
      "Call and form conversion tracking",
    ],
  },
] as const;

export const addOns = [
  {
    name: "Social media management",
    price: "£200–£1,000 a month + VAT",
    note: "Content, posting and community.",
  },
  {
    name: "Custom development",
    price: "£400–£800 a project + VAT",
    note: "API integrations, booking systems, plugins.",
  },
] as const;

/** Verbatim Google reviews. `when` is as Google showed it on 15 Dec 2026. */
export const reviews = [
  {
    name: "Jamshaid Dar",
    when: "8 months ago",
    text: "Working with Shan Digital Marketing was a positive experience. They created a website that suits our business perfectly located in Bristol both visually and technically. Also they are managing our Google business profile which started working well. Communication was prompt, clear, and very professional. Would happily recommend them to others.",
  },
  {
    name: "Zain Gillani",
    when: "a year ago",
    text: "Working with him was so easy. They explained what needed fixing, kept me updated throughout, and the difference after the changes was immediate. I started getting more enquiries through the site and even more calls through my Google Business Profile. Really happy with the whole experience and would gladly recommend them.",
  },
  {
    name: "Aqeel",
    when: "10 months ago",
    text: "Shan Digital Marketing did an excellent job with both our website design and Google Business Profile setup. They created a professional, fast-loading, and mobile-friendly website and also set up our Google Business Profile properly with all the correct details and optimization. Everything was explained clearly, communication was smooth, and the work was delivered on time. Highly recommended for businesses looking for reliable website design and Google marketing support.",
  },
  {
    name: "Cory Simpson",
    when: "a year ago",
    text: "They’ve built me a website from scratch which looks amazing. They’ve also increased my leads for work!",
  },
  {
    name: "Syed Shah",
    when: "8 months ago",
    text: "Really good experience working with Shan Digital Marketing. They helped improve my website and gave useful advice on my Google Business profile. Communication was clear and everything was done on time.",
  },
  {
    name: "A M School of Motoring",
    when: "a year ago",
    text: "What a service. Ive been struggling with my Google Business page. They have helped me massively. Would highly recommend.",
  },
  {
    name: "Muhammad Asim Bashir",
    when: "8 months ago",
    text: "I just want to take a moment to truly appreciate the amazing work you’ve done on our organization’s website. The design, layout, and overall feel are absolutely impressive — clean, professional, and very engaging.",
  },
] as const;

export const rating = { score: "5.0", count: 8, source: "Google" } as const;

/** Search Console figures, read off the reports on 15 Dec 2026. */
export const proof = [
  {
    value: "479K",
    label: "times Roof King Bristol appeared on Google",
    source: "Search Console · Aug 2025 – Dec 2026",
  },
  {
    value: "1,020",
    label: "clicks to Roof King from Google search",
    source: "Search Console · Aug 2025 – Dec 2026",
  },
  {
    value: "12+",
    label: "months running Roof King's SEO, links and Business Profile",
    source: "Ongoing client since 2025",
  },
  {
    value: "5.0",
    label: "from every client who has reviewed us",
    source: "Google · 8 reviews",
  },
] as const;

export type Stat = { value: string; label: string; source: string };

export type Work = {
  slug: string;
  client: string;
  sector: string;
  sectorSlug: string;
  /** The phrase the site was built to be found for. */
  search?: string;
  url: string;
  /** No image: the tile is drawn from `jump` or `handle` instead. */
  image?: string;
  jump?: { from: number; to: number };
  handle?: string;
  /** Service slugs. Empty until the scope is confirmed; nothing is claimed on the page. */
  services: readonly string[];
  did: readonly string[];
  outcome: string;
  story: readonly { h: string; p: string }[];
  quote?: { text: string; by: string };
  gsc?: { image: string; alt: string; url: string; stats: readonly Stat[] };
};

export const work: readonly Work[] = [
  {
    slug: "roof-king-bristol", search: "roofers bristol",
    url: "https://roofkingbristol.co.uk",
    services: ["local-seo", "google-business-profile", "google-ads", "web-design"],
    sectorSlug: "roofing",
    gsc: { image: "/proof/gsc-roofking.webp", alt: "Search Console for roofkingbristol.co.uk: 1.02K clicks, 479K impressions, Aug 2025 to Dec 2026", url: "search.google.com/search-console · roofkingbristol.co.uk", stats: [
      { value: "479K", label: "times shown on Google", source: "Search Console · Aug 2025 – Dec 2026" },
      { value: "1,020", label: "clicks from Google search", source: "Search Console · Aug 2025 – Dec 2026" },
      { value: "11.6K", label: "times shown for “roofers bristol”", source: "Search Console · same period" },
    ] },
    story: [
      { h: "The brief", p: "Roof King Bristol, run by owner Cory Simpson, needed a proper website and a steady flow of roofing enquiries from Google." },
      { h: "What we did", p: "We built the website from scratch, then took on the SEO: service pages, on-page optimisation, foundation backlinks and full Google Business Profile management. That's been running for over a year. For the last six months we've also run a Google Smart campaign." },
      { h: "Results", p: "Over 16 months Search Console shows 479K impressions and 1,020 clicks. Non-brand searches are growing: “roofers bristol” alone has shown the site 11.6K times." },
    ],
    client: "Roof King Bristol",
    sector: "Roofing",
    image: "/work/roofking.webp",
    did: ["Website built and managed", "SEO, backlinks and Google Business Profile for over a year", "Google Smart campaign for the last 6 months"],
    outcome: "479K Google impressions and 1,020 clicks in 16 months.",
    quote: { text: "They’ve also increased my leads for work!", by: "Cory Simpson, owner" },
  },
  {
    slug: "aa-taxis-bristol",
    url: "https://www.aataxibristol.co.uk",
    services: ["local-seo"],
    sectorSlug: "taxi-private-hire",
    jump: { from: 4, to: 1 },
    story: [
      { h: "The brief", p: "AA Taxis is a Bristol taxi firm whose website was sitting on the fourth page of Google, where almost nobody looks." },
      { h: "What we did", p: "We ran a full SEO audit of the site, listed what was holding it back in order of importance, and then made the fixes." },
      { h: "What happened", p: "The website moved from page four to page one." },
    ],
    client: "AA Taxis Bristol",
    sector: "Taxi & private hire",
    did: ["Full SEO audit", "Fixes made from the audit"],
    outcome: "From page four of Google to page one, after our audit and fixes.",
  },
  {
    slug: "zoom-cars", search: "bristol airport taxi",
    url: "https://zoomcars.org",
    services: [],
    sectorSlug: "taxi-private-hire",
    story: [
      { h: "The business", p: "Zoom Cars is a Bristol taxi firm running around the clock, and the official taxi partner of Bristol Airport." },
      { h: "What the site has to do", p: "Take a booking before the customer reaches for an app. The booking form sits in the first screen, with call and WhatsApp buttons that stay in reach on a phone." },
      { h: "Built around routes", p: "Airport and city journeys have their own pages, from Heathrow and Gatwick to Bath and Cardiff, so each can answer the search for that trip." },
    ],
    client: "Zoom Cars",
    sector: "Taxi & private hire",
    image: "/work/zoomcars.webp",
    did: [],
    outcome: "Bristol Airport's official taxi partner, with booking in the first screen and a page for each route.",
  },
  {
    slug: "swhp-bristol", search: "plumber bristol",
    url: "https://swhpbristol.co.uk",
    services: [],
    sectorSlug: "trades",
    story: [
      { h: "The business", p: "South West Household Plumbing is a Bristol plumber with Gas Safe engineers and more than 13 years of hands-on experience." },
      { h: "What the site has to do", p: "Plumbing is often urgent, so the first screen offers two things: an emergency callout and an enquiry. The phone number is always at the top." },
      { h: "Local by design", p: "The site is clear about where the team works, from Bedminster and Clifton to Keynsham, Portishead and Bath." },
    ],
    client: "SWHP Bristol",
    sector: "Plumbing",
    image: "/work/swhp.webp",
    did: [],
    outcome: "A Bristol plumber's site that puts the emergency callout first.",
  },
  {
    slug: "sf-shopfront-shutter", search: "shopfronts london",
    url: "https://shopfrontsinlondon.co.uk",
    services: [],
    sectorSlug: "trades",
    story: [
      { h: "The business", p: "SF Shopfront & Shutter designs, installs and repairs shopfronts, roller shutters, glass and signage across London." },
      { h: "What the site has to do", p: "Win two very different customers: the owner planning a new shopfront, and the one whose shutter has just jammed. A quote form and a 24 hour emergency line share the first screen." },
      { h: "Ready for search", p: "Services and the areas covered each have their own place on the site, so customers and Google can both see what's on offer and where." },
    ],
    client: "SF Shopfront & Shutter",
    sector: "Shopfronts & shutters · London",
    image: "/work/shopfronts.webp",
    did: [],
    outcome: "Quote requests and 24 hour emergencies, handled from one first screen.",
  },
  {
    slug: "wia-dakbeheer", search: "dakdekker",
    url: "https://wiadakbeheer.nl",
    services: ["local-seo", "google-ads", "google-business-profile"],
    sectorSlug: "roofing",
    story: [
      { h: "The brief", p: "Wia Dakbeheer is a roofing company working across the whole of the Netherlands, competing nationally for Dutch roofing searches." },
      { h: "What we did", p: "Full on-page SEO across the site: titles, headings, service pages and structure for Dutch search. We've since started their Google Ads and Google Business Profile management." },
      { h: "Google Business Profile rescue", p: "Their Google Business Profile was suspended. We fixed the cause and got it reinstated. Two months ago they lost access to the profile altogether, and we recovered that too, so the listing, its reviews and its history stayed theirs." },
      { h: "Ongoing", p: "Ads are new, so results are still building. We'll publish the numbers when there's enough data to be honest about." },
    ],
    client: "Wia Dakbeheer",
    sector: "Roofing · Netherlands",
    image: "/work/wiadakbeheer.webp",
    did: ["Full on-page SEO", "Suspended Google Business Profile reinstated", "Google Ads"],
    outcome: "A national roofing site rebuilt page by page for Dutch search.",
  },
  {
    slug: "wow-clinic",
    url: "https://www.instagram.com/wowclinicwellsroad",
    services: ["social-media"],
    sectorSlug: "clinics-aesthetics",
    handle: "@wowclinicwellsroad",
    story: [
      { h: "The brief", p: "WoW Clinic is on Wells Road in Bristol. Clinics are chosen on trust, and trust is built on Instagram well before anyone books." },
      { h: "What we do", p: "We manage the clinic's social media. There's no website project here: the feed is the shop window." },
      { h: "Results", p: "We haven't published numbers for this one, so we won't hint at any. Have a look at the page and judge the work." },
    ],
    client: "WoW Clinic",
    sector: "Aesthetics clinic",
    did: ["Social media management"],
    outcome: "Social media management for an aesthetics clinic on Wells Road, Bristol.",
  },
  {
    slug: "z-cars-bristol", search: "taxi bristol airport",
    url: "https://zcarsbristol.co.uk",
    services: ["web-design", "google-ads"],
    sectorSlug: "taxi-private-hire",
    story: [
      { h: "The brief", p: "Z Cars Bristol needed a website that matched a modern taxi firm, and a way for customers to book online without phoning the office." },
      { h: "What we built", p: "A full rebuild with airport-transfer, local-ride and city-to-city pages, and a booking widget built on the iCabbi API: customers enter pick-up, drop-off and time, and the job goes straight into dispatch." },
      { h: "Ongoing", p: "We run Google Search campaigns targeting airport and local taxi searches, pointed at the matching pages." },
    ],
    client: "Z Cars Bristol",
    sector: "Taxi & private hire",
    image: "/work/zcars.webp",
    did: ["Full website rebuild", "Booking widget built on the iCabbi API", "Google Search campaigns"],
    outcome: "Customers book a cab on the site and it lands straight in dispatch.",
  },
  {
    slug: "rallyn", search: "pickleball paddles uk",
    url: "https://erallyn.co.uk",
    services: ["web-design", "local-seo"],
    sectorSlug: "ecommerce",
    gsc: { image: "/proof/gsc-erallyn.webp", alt: "Search Console for erallyn.co.uk: 376 clicks, 23.7K impressions, average position 17.6", url: "search.google.com/search-console · erallyn.co.uk", stats: [
      { value: "23.7K", label: "times shown on Google", source: "Search Console · since launch" },
      { value: "376", label: "clicks from Google search", source: "Search Console · since launch" },
      { value: "17.6", label: "average position", source: "Search Console · since launch" },
    ] },
    story: [
      { h: "Why we built it", p: "Rallyn is Shan Digital Marketing's own brand: branded pickleball paddles for the UK. We wanted to test our ecommerce SEO on a store where we owned every decision." },
      { h: "What we did", p: "Built the Shopify store and wrote and optimised every product and collection page from a brand-new domain with no history." },
      { h: "What happened", p: "From zero to 23.7K Google impressions and 376 clicks at an average position of 17.6. The lesson we bring to clients: rankings bring the visitors; product pages, price and reviews turn them into sales." },
    ],
    client: "Rallyn",
    sector: "Ecommerce · our own brand",
    image: "/work/erallyn.webp",
    did: ["Shopify store, built in-house", "Product-page SEO from a brand-new domain", "Launched our own paddle range"],
    outcome: "23.7K Google impressions and 376 clicks for a new brand, average position 17.6.",
  },
];

export const process = [
  { step: "Audit", time: "Week 1", body: "We check your site, your Google profile and the three competitors beating you, and show you exactly why." },
  { step: "Build", time: "Weeks 2–4", body: "A new or rebuilt site, a page for every service, and your Business Profile set up properly." },
  { step: "Climb", time: "Month 2 on", body: "Links, reviews, posts and a blog every month. You'll watch your search rankings rise in your report." },
  { step: "Grow", time: "Ongoing", body: "Add Google Ads or social when the foundations are earning. Monthly rolling, no lock-in." },
] as const;

export const faqs = [
  {
    q: "What does a local SEO agency actually do?",
    a: "We get your business into the Google map pack and the top organic results for the searches your customers make, like “roofer near me”. That means a fast website with a page per service, a fully optimised Google Business Profile, consistent listings across UK directories, local backlinks and a steady flow of reviews.",
  },
  {
    q: "How much does local SEO cost in the UK?",
    a: "Our website build is £1,000 + VAT one-off, and ongoing local SEO with website care is £299 + VAT a month. That covers Google Business Profile management, foundation backlinks, website updates and a blog post every month. Most UK agencies charge £199 to £600 a month for SEO alone.",
  },
  {
    q: "How long does local SEO take to work?",
    a: "Business Profile changes usually show first, within weeks. Organic rankings build over 3 to 6 months. Competitive towns and trades take longer. You'll see it in your monthly Search Console report, not just take our word for it.",
  },
  {
    q: "Do I need a new website?",
    a: "Not always. If your site is fast, has a page per service and you can edit it, we'll optimise it. If it's slow, thin or built on something you can't change, a rebuild is usually cheaper than fighting it.",
  },
  {
    q: "Am I tied into a contract?",
    a: "No. Monthly plans are rolling, with no long-term contract. You own your website and your domain outright.",
  },
  {
    q: "Do you only work in Bristol?",
    a: "No. We're based in Bristol and work with businesses across the UK, plus clients in the Netherlands. Local SEO is done remotely; we come to you only if it helps.",
  },
] as const;

export const team = [
  { name: "Syed Attique", role: "Founder", photo: "/team/founder-b.webp" },
  { name: "Syed Uzair", role: "Co-founder", photo: "/team/founder-a.webp" },
] as const;

/** All prices exclude VAT. */
export const VAT_NOTE = "+ VAT";
