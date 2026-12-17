/** Sector pages. One entry = one /sectors/[slug] page. Rules: DESIGN.md §9. */

export type Sector = {
  slug: string;
  name: string;
  /** What someone types to find this page; shown in the hero search bar. */
  query: string;
  /** Short line for the homepage/index row. */
  line: string;
  clients: readonly string[];
  title: string;
  description: string;
  h1: string;
  /** Who it's for, as searched ("roofers"), used in the H2s. */
  kw: string;
  answer: string;
  /** What's different about winning search in this sector. */
  problems: readonly { name: string; body: string }[];
  /** Phrases customers type, for the strip under the hero. */
  searches: readonly string[];
  /** One big scrubbed line; **bold** gets the marker. */
  statement: string;
  explainer: readonly { h: string; p: string }[];
  faqs: readonly { q: string; a: string }[];
  services: readonly string[];
  work: readonly string[];
};

export const sectors: readonly Sector[] = [
  {
    slug: "roofing",
    kw: "roofers",
    query: "seo for roofers",
    name: "Roofers",
    line: "Roof repairs and new roofs are searched in a hurry. We make sure you're the number they ring.",
    clients: ["Roof King Bristol", "Wia Dakbeheer (NL)"],
    title: "SEO for Roofers · Local SEO for Roofing Companies",
    description:
      "SEO for roofers in the UK: websites, Google Business Profile, local SEO and Google Ads for roofing companies. Running Roof King Bristol's SEO for over a year.",
    h1: "SEO for roofers",
    answer:
      "SEO for roofers means being the roofing company Google shows first when someone searches “roof repair near me” or “roofers in [town]”, in the map pack and the results below it. We do it with a page for every roofing service, a fully managed Google Business Profile and local links. We've run Roof King Bristol's SEO for over a year.",
    problems: [
      { name: "Urgent searches", body: "Leaks and storm damage are searched on a phone and called within minutes. If you're not in the top three map results, you don't get the call." },
      { name: "One page, six services", body: "Flat roofs, slate, lead work, Velux, fascias, guttering. Each needs its own page to rank." },
      { name: "Lookalike competitors", body: "Every roofer says “quality and reliable”. Photos of real jobs and reviews that name the work are what separate you." },
      { name: "Seasonal swings", body: "Demand spikes after storms. Ads on standby plus strong SEO catch the surge without paying all year." },
    ],
    searches: ["roofers near me", "roof repair bristol", "flat roof replacement", "emergency roofer", "slate roof repair", "velux window installation", "guttering repair", "new roof cost"],
    statement: "When the ceiling's dripping, nobody reads ten websites. They ring **one of the first** roofers they see. Our job is to make sure **that can be you.**",
    explainer: [
      {
        h: "What we do for roofing companies",
        p: "We build or rebuild your site with a page per roofing service, optimise each for the searches homeowners use, set up and manage your Google Business Profile with real job photos, build roofing and local directory links, and run a Smart or Search campaign when you want calls faster. For Roof King Bristol that's meant 479K Google impressions and 1,020 clicks over 16 months, on searches like “roofers bristol” and “roof repair bristol”.",
      },
      {
        h: "Roofing in the Netherlands too",
        p: "We also run on-page SEO, Google Ads and the Business Profile for Wia Dakbeheer, a roofing company covering the whole of the Netherlands. The same playbook works across markets: service pages, trust signals, and a profile that shows real work.",
      },
      { h: "The pages a roofing website needs", p: "At the very least: roof repairs, new roofs, flat roofing, slate and tile, leadwork, chimneys, guttering and fascias, and roof windows if you fit them. Each should show your own jobs, explain how you work, answer the cost question as plainly as you can, and make it easy to call. One page listing them all struggles against a rival who has a page for each." },
      { h: "Should you put prices on the page?", p: "Homeowners want to know what a new roof costs, and plenty of roofing sites dodge the question. You don't have to publish a fixed price. A realistic range, with what pushes it up or down (access, scaffolding, pitch, materials), answers the search and filters out people who were never going to buy." },
      { h: "Proving you're not a cowboy", p: "Homeowners are nervous about roofers. Show the things that calm them: a real address, the owner's name and face, insurance, guarantees, any trade memberships you hold, and photos from before, during and after. Reviews that mention the actual job, such as “replaced our valley lead”, say more than five stars with no words." },
      { h: "Being ready when the storm hits", p: "Emergency searches come after high winds, and it's too late to start SEO that morning. We get the emergency page and the profile ready in advance, and a small ad campaign can be switched on when the weather turns and off when you're full." },
      { h: "What Roof King Bristol looks like after a year", p: "We built the site, then took on the pages, links and Business Profile, and later a Smart campaign. Search Console shows 479K impressions and 1,020 clicks over 16 months. In owner Cory Simpson's own words: “They’ve also increased my leads for work!” You can read the full case study and visit the live site." },
    ],
    faqs: [
      { q: "How much does SEO for roofers cost?", a: "Our local SEO plan is £299 + VAT a month, rolling, including Business Profile management, links, website care and a monthly blog. A new roofing website is £1,000 + VAT." },
      { q: "How do roofers get more leads from Google?", a: "Be in the map pack for “roofer near me” searches: a fully optimised Google Business Profile, steady reviews, a page per service on your website, and local links. Add Google Ads for urgent work." },
      { q: "Should a roofer use Google Ads or SEO?", a: "Both, ideally. Ads bring urgent repair calls this week; SEO brings cheaper calls month after month. Roof King runs a Smart campaign alongside its SEO." },
      { q: "How long does SEO take for a roofing company?", a: "Profile improvements can show within weeks. Ranking for competitive searches like “roofers” in a city usually takes 3 to 6 months or more of steady work." },
      { q: "Do I need a page for every town I cover?", a: "No. Copied town pages rarely last. One strong page per service, real jobs from the places you work and a properly set service area do more." },
      { q: "Can you work with the website I already have?", a: "If it's fast and editable, yes. If it isn't, a rebuild is £1,000 + VAT, and we'll show you why before you decide." },
    ],
    services: ["local-seo", "google-business-profile", "google-ads", "web-design"],
    work: ["roof-king-bristol", "wia-dakbeheer"],
  },
  {
    slug: "taxi-private-hire",
    kw: "taxi firms",
    query: "taxi website with online booking",
    name: "Taxi & private hire",
    line: "Sites that take bookings, not just calls. We connect your dispatch system directly to your website.",
    clients: ["AA Taxis Bristol", "Zoom Cars", "Z Cars Bristol"],
    title: "Taxi Website Design & SEO · Online Booking",
    description:
      "Taxi website design, online booking and SEO for UK taxi and private hire firms. We built Z Cars Bristol's site and an iCabbi booking widget.",
    h1: "Taxi websites and SEO that take bookings",
    answer:
      "Taxi firms win on two things online: showing up when people search “taxi near me” or “airport taxi”, and letting them book in seconds. We build taxi websites with online booking connected to your dispatch system, and run the SEO and Google Ads behind them. For Z Cars Bristol we built a booking widget on the iCabbi API.",
    problems: [
      { name: "Booking friction", body: "If customers have to call, many won't. A quote-and-book form on the site wins the late-night and airport trips." },
      { name: "Route searches", body: "“Bristol to Heathrow taxi” and “airport transfer” are high-value searches that need their own pages." },
      { name: "Apps everywhere", body: "Ride-hail apps own the generic searches. Local firms win on airport, account and pre-booked work." },
      { name: "Dispatch integration", body: "Bookings re-typed into dispatch are mistakes waiting to happen. An API link removes the step." },
    ],
    searches: ["taxi bristol airport", "airport transfer quote", "bristol to heathrow taxi", "taxi near me", "book a taxi online", "private hire near me", "8 seater taxi", "corporate taxi account"],
    statement: "The big apps have the Friday-night crowd. **The airport run, the school contract and the business account** are still there to be won, by the firm that's **easiest to find and book.**",
    explainer: [
      {
        h: "What we built for Z Cars Bristol",
        p: "A full website rebuild, airport-transfer and route pages, and a booking widget built on the iCabbi API so customers enter pick-up, drop-off and time and the job lands in dispatch. We run their Google Search campaigns too.",
      },
      {
        h: "Which dispatch systems?",
        p: "We've built on iCabbi. If your system has an API, we can usually connect to it. Custom integrations are £400–£800 + VAT per project.",
      },
      { h: "The trips worth ranking for", p: "Short local hops are low value and the apps fight hard for them. Pre-booked work is different: airport transfers, long-distance runs, minibuses, wheelchair-accessible vehicles, school and business accounts. People plan those trips, compare a few firms and book ahead. Each deserves its own page, with the vehicle options and a clear way to get a price." },
      { h: "What makes a good booking form", p: "Ask for as little as possible: pick-up, drop-off, when, how many people and bags, name and number. Show a price or say exactly when they'll get one. Make it work one-handed on a phone. Every extra box risks losing someone who's standing outside Arrivals with a suitcase." },
      { h: "Route pages that aren't spam", p: "A page for “Bristol to Heathrow” is useful if it has the journey time, the terminals, meet and greet details, what happens when a flight is late and how to book. Fifty pages with only the town names changed are no use to anyone, and Google can tell. Better to build ten good ones first and let the data show which to add." },
      { h: "Trust signals for private hire", p: "Passengers want to know you're licensed and that a real person will turn up. Put your operator licence details, vehicle types, years of trading and reviews where people decide, not buried on an About page. For account customers, add how invoicing works." },
      { h: "Using ads without feeding the apps", p: "“Taxi near me” is a crowded search. Airport and long-distance searches are a better place to start, because one booking can be worth many clicks, and searches for driver jobs, licences and app support can be blocked. For Z Cars Bristol, the ads point at the pages that match the trip." },
    ],
    faqs: [
      { q: "How much is a taxi website with online booking?", a: "The website is £1,000 + VAT. Connecting it to your dispatch system's API is typically £400–£800 + VAT, depending on the system." },
      { q: "Can my website take bookings straight into iCabbi?", a: "Yes. We built exactly that for Z Cars Bristol." },
      { q: "How do taxi companies get more bookings from Google?", a: "Rank for airport and route searches with dedicated pages, keep your Business Profile active with reviews, and run Search ads on high-value routes." },
      { q: "Do you work with dispatch systems other than iCabbi?", a: "iCabbi is the one we've built on. If yours has an API and will give you access, we can usually connect to it. We'd check that before quoting." },
      { q: "How long does a taxi website take to build?", a: "Usually two to four weeks for the site. A dispatch connection can add time, depending on how quickly the provider sets up API access." },
      { q: "Can customers pay online?", a: "That depends on your dispatch or payment provider. If they support it, we can quote for it as custom work." },
      { q: "Will this replace our phone bookings?", a: "It doesn't have to. Plenty of regulars will always ring. Online booking catches the people who'd rather not." },
    ],
    services: ["web-design", "google-ads", "local-seo"],
    work: ["aa-taxis-bristol", "zoom-cars", "z-cars-bristol"],
  },
  {
    slug: "clinics-aesthetics",
    kw: "aesthetics clinics",
    query: "marketing for aesthetics clinics",
    name: "Clinics & aesthetics",
    line: "Treatments sell on trust and on Instagram. We run both the feed and the search.",
    clients: ["WoW Clinic, Wells Road"],
    title: "Marketing for Aesthetics Clinics · Social & SEO",
    description:
      "Marketing for aesthetics clinics and beauty salons in the UK: social media management, local SEO and Google Business Profile. We run WoW Clinic's social media.",
    h1: "Marketing for aesthetics clinics",
    answer:
      "Aesthetics clinics are chosen on trust: people find you on Instagram, check your Google reviews, then book. We run your social media and your local search together, so both look active and consistent at every step. We manage social media for WoW Clinic on Wells Road.",
    problems: [
      { name: "Trust before booking", body: "Clients research for days before a treatment. Reviews, real results and a consistent feed do the selling." },
      { name: "Treatment searches", body: "“Lip filler near me” and “laser hair removal [town]” need their own treatment pages." },
      { name: "Advertising rules", body: "Some treatments have strict UK ad rules. Organic search and social carry more of the load." },
    ],
    searches: ["aesthetics clinic near me", "lip filler near me", "laser hair removal", "skin clinic reviews", "microneedling near me", "chemical peel cost", "dermal filler consultation", "facial near me"],
    statement: "Few people book a treatment from a stranger. They **watch, read, check and wait.** Good clinic marketing is there at **every one of those steps.**",
    explainer: [
      {
        h: "What we do for clinics",
        p: "Monthly social content across Instagram and Facebook, treatment pages that rank locally, and a Google Business Profile with photos, services and reviews. Social is £200–£1,000 + VAT a month; local SEO is £299 + VAT a month.",
      },
      { h: "How a client really chooses", p: "Someone sees a reel, follows you, watches for a few weeks, searches your name, reads your Google reviews, looks for a price and only then sends a message. If the website is out of date or the last review is two years old, they go quiet and you never find out why. We look at the whole path, not just the feed." },
      { h: "Treatment pages that answer the awkward questions", p: "Each treatment needs its own page: what it is, who it isn't right for, how long it takes, how it feels, the downtime, the price or range, and who carries it out, with their qualifications. Being honest about risks is part of what makes people trust you." },
      { h: "Staying inside the advertising rules", p: "Prescription-only medicines, including botulinum toxin, can't be advertised to the public in the UK. That covers posts, stories, websites and paid ads. Cosmetic procedures also can't be aimed at under-18s. We plan your content around consultations, skin health and the treatments you can promote, and flag anything that needs your own professional judgement." },
      { h: "Reviews and before and after photos", p: "Both are powerful and both need care. Get written consent for photos, keep lighting and angles the same, and don't edit the results. For reviews, send a direct link once the client can see how the treatment has settled. Never offer a discount in exchange." },
      { h: "Local search for clinics", p: "“Near me” and “in [town]” searches often come from people who've already decided to have something done. The right categories on your Google profile, a full list of services, correct hours and recent photos all help you get seen at that moment." },
      { h: "Our clinic work so far", p: "We run social media for WoW Clinic on Wells Road, Bristol, at @wowclinicwellsroad. We haven't published numbers for it yet, so we won't quote any here. You're welcome to look at the feed and judge the work for yourself." },
    ],
    faqs: [
      { q: "How do aesthetics clinics get more clients?", a: "Be visible where people decide: an active Instagram, strong Google reviews, and a treatment page for each service so you rank for local treatment searches." },
      { q: "Do you create the content?", a: "Yes: the plan, the posts and the scheduling. We'll ask you for treatment photos and short clips from the clinic." },
      { q: "Can you advertise Botox for my clinic?", a: "No one legally can to the public in the UK, because it's a prescription-only medicine. We promote consultations and the concerns you help with instead." },
      { q: "How much does clinic marketing cost?", a: "Social media is £200–£1,000 + VAT a month depending on platforms and volume. Local SEO, including your Google profile, is £299 + VAT a month. Both are rolling." },
      { q: "Do I need a website if I have Instagram?", a: "We'd recommend one. Instagram brings attention, but people searching Google for a treatment need a page to land on, and you don't own your Instagram account the way you own a website." },
      { q: "Can you help us get more reviews?", a: "Yes. We set up a direct link and a short message your team can send, then reply to the reviews as they arrive." },
    ],
    services: ["social-media", "local-seo", "google-business-profile"],
    work: ["wow-clinic"],
  },
  {
    slug: "trades",
    kw: "tradesmen",
    query: "seo for tradesmen",
    name: "Trades & home services",
    line: "Plumbers, electricians, builders, driving schools. Local intent, high value, won on the map.",
    clients: ["SWHP Bristol", "SF Shopfront & Shutter", "A M School of Motoring"],
    title: "SEO for Tradesmen · Plumbers, Electricians & Builders",
    description:
      "SEO for tradesmen in the UK: local SEO for plumbers, electricians, builders and home services. Websites from £1,000 + VAT, local SEO £299 + VAT a month.",
    h1: "SEO for tradesmen",
    answer:
      "SEO for tradesmen gets plumbers, electricians, builders and other trades into Google's map pack and top results for the jobs they want, in the areas they cover. We do it with a page per service, a fully managed Google Business Profile, consistent directory listings and local links, for £299 + VAT a month.",
    problems: [
      { name: "Directory dependence", body: "Paying per lead on lead-gen sites gets expensive. Your own rankings are leads you don't pay for each time." },
      { name: "Thin websites", body: "One-page sites can't rank for boiler repair, rewires and extensions at once." },
      { name: "Service area", body: "You cover a radius, not just your postcode. Pages and profile settings need to reflect it." },
    ],
    searches: ["plumber near me", "emergency electrician", "eicr certificate cost", "boiler repair", "loft conversion builders", "ev charger installer", "bathroom fitter", "house extension builder"],
    statement: "You can keep **renting leads** from a directory and compete with other firms for each one. Or you can **own the place people look first.**",
    explainer: [
      {
        h: "SEO for plumbers",
        p: "Emergency plumber, boiler repair, bathroom fitting: each a separate search, each needing its own page and a Business Profile that lists it as a service. Emergency terms also suit a small Search campaign for out-of-hours calls.",
      },
      {
        h: "SEO for electricians",
        p: "Rewires, EICR certificates, EV charger installs and fault finding. Certificates and accreditations belong on the page and the profile; they're trust signals for both customers and Google.",
      },
      {
        h: "SEO for builders",
        p: "Extensions, loft conversions and renovations are high-value and researched for weeks. Project galleries with real photos and named locations do much of the ranking and the selling.",
      },
      {
        h: "Driving schools and other local services",
        p: "A M School of Motoring came to us struggling with their Google Business page. In their words: “They have helped me massively.” The same approach works for any service customers search for locally.",
      },
      { h: "Lead sites against your own rankings", p: "Directories have their place when you're starting out. The trouble is that the same enquiry often goes to several firms, and everything stops when you stop paying. A page that ranks sends people to you alone. You don't have to quit the lead sites on day one. Cut back as your own calls pick up." },
      { h: "One page per job", p: "A heating engineer might need boiler repair, boiler installation, servicing, landlord certificates and power flushing. Those are five searches from five different people. Give each its own page, with your photos, what's included, how long it takes and what affects the price, and you've got five chances to be found instead of one." },
      { h: "Accreditations people actually check", p: "Gas Safe, NICEIC, NAPIT, TrustMark, FENSA: if you hold them, show the badge, give your registration number and link to the register so people can check. If you don't, don't hint at it. It's an easy way to lose a job you'd nearly won." },
      { h: "SEO for landscapers, decorators and the rest", p: "The method is the same for any trade with local demand: find what people search, give each service a page, show real jobs and keep the profile active. What changes is the season and the length of the decision. Garden work can be planned for months; a broken lock is searched and booked within minutes." },
      { h: "If you're a one-person business", p: "You don't need to look like a national firm. Your name, your face and your own number are an advantage, because people want to know who's coming to the house. We keep the admin light: send photos from site and we'll do the writing and posting." },
      { h: "Answering the phone is part of marketing", p: "The best ranking in town is wasted if calls go to a full voicemail. If you're up a ladder all day, we can set the site up with a short form and a clear line on when you'll ring back. It's a small change that saves jobs." },
    ],
    faqs: [
      { q: "How much does SEO cost for a tradesman?", a: "£299 + VAT a month, rolling, including your Business Profile, links, website care and a monthly blog. Websites are £1,000 + VAT." },
      { q: "Is SEO worth it for a small trade business?", a: "Usually, if you want work you don't pay per lead for. Rankings keep bringing calls after the work's done; directory leads stop the day you stop paying." },
      { q: "Do you work with sole traders?", a: "Yes. Most of our clients are small, owner-run businesses." },
      { q: "Which trades do you work with?", a: "Any trade people search for locally: plumbers, electricians, builders, roofers, decorators, landscapers, locksmiths, driving schools and more. The approach is the same; the pages are different." },
      { q: "Can I choose the areas I get work from?", a: "Up to a point. We set your service area on Google and build your pages around the places you want to work. Google still favours businesses closer to the searcher, so nearby towns come first." },
      { q: "What if I only want the bigger jobs?", a: "Then we build the pages around those and leave the small stuff off. SEO is as much about the calls you don't get as the ones you do." },
      { q: "How long until I get calls?", a: "Profile fixes can bring calls within weeks. Competitive searches take 3 to 6 months. If you need work sooner, a small Google Ads campaign can cover the gap." },
    ],
    services: ["local-seo", "google-business-profile", "web-design", "google-ads"],
    work: ["swhp-bristol", "sf-shopfront-shutter", "roof-king-bristol"],
  },
  {
    slug: "ecommerce",
    kw: "small online shops",
    query: "ecommerce seo for small brands",
    name: "Shops & ecommerce",
    line: "Product pages that rank and stores that load fast. We built and grew our own to prove it.",
    clients: ["Rallyn (our own brand)"],
    title: "Ecommerce SEO for Small UK Brands · Shopify SEO",
    description:
      "Ecommerce and Shopify SEO for small UK brands: product and collection page SEO, technical fixes and content. Tested on our own brand, Rallyn.",
    h1: "Ecommerce SEO for small brands",
    answer:
      "Ecommerce SEO gets your product and collection pages found when people search for what you sell. We tested our approach on our own Shopify brand, Rallyn: from a brand-new domain to 23.7K Google impressions and 376 clicks, averaging position 17.6.",
    problems: [
      { name: "Duplicate pages", body: "Variants, tags and filters create near-identical URLs that compete with each other." },
      { name: "Thin product copy", body: "Manufacturer descriptions rank nowhere. Products need original, specific copy." },
      { name: "New domain", body: "Small brands start with no authority, so the on-page work has to be precise." },
    ],
    searches: ["pickleball paddles uk", "best pickleball paddle for beginners", "shopify seo", "gifts for runners", "small brand skincare", "handmade homeware uk", "shopify store setup", "ecommerce seo uk"],
    statement: "We didn't only read about ecommerce SEO. We **registered a domain, built a store** and found out what it takes to be seen **starting from nothing.**",
    explainer: [
      {
        h: "What we learned from Rallyn",
        p: "Rallyn is our own pickleball paddle brand on Shopify. We built the store and did the product-page SEO ourselves. The search side worked: tens of thousands of impressions from nothing. It taught us what really moves a new store, and what doesn't.",
      },
      { h: "Collections do the heavy lifting", p: "People search for types of product far more often than for a product name nobody's heard of yet. That makes the collection page one of your most important. It needs a useful introduction, sensible filters, real buying advice and links to the products that matter, not just a grid of thumbnails." },
      { h: "Product pages worth ranking", p: "Write for the person deciding between two tabs: what it's for, who it suits, size, weight, materials, delivery, returns and what's different about it. Add your own photos and genuine reviews. Product schema then helps Google show details like price and stock with your result." },
      { h: "Getting Shopify out of its own way", p: "Shopify is a good platform with a few habits to manage: several addresses for one product, thin tag pages, apps that slow every page down, and product pages left behind when stock runs out. We tidy these up early, because fixing fifty products is easier than fixing five hundred." },
      { h: "Guides that bring buyers", p: "A new shop rarely beats the big retailers for “buy” searches straight away. It can win the questions around them: how to choose, what size, which is best for a beginner. Answer those properly and link to the product. It's a realistic way for a small brand to earn its first visitors." },
      { h: "Traffic isn't sales", p: "Rankings get people to the shop. Price, photos, delivery cost, trust and timing decide whether they buy. We'll tell you if the real problem is the offer rather than the SEO, because sending more visitors to a page that doesn't convert won't fix it." },
      { h: "Before you order stock", p: "Look at how many people search for the product in the UK, what they can already buy and at what price, and whether you can realistically get seen. An afternoon of checking can save you a garage full of boxes." },
    ],
    faqs: [
      { q: "Do you work with Shopify stores?", a: "Yes. Rallyn, our own brand, runs on Shopify." },
      { q: "How much is ecommerce SEO?", a: "Our £299 + VAT monthly plan suits small stores. Larger catalogues are quoted after the free audit." },
      { q: "How long does SEO take for a new online shop?", a: "Longer than for a local business, because you're competing nationally from zero. Expect several months before search brings steady visitors, and plan other channels for launch." },
      { q: "Can you build the store as well?", a: "Yes. Websites are £1,000 + VAT. If you need custom features or integrations, those are £400–£800 + VAT per project." },
      { q: "Do you write the product descriptions?", a: "Yes, for small ranges. For larger catalogues we agree which products matter most and start there." },
      { q: "Can you help with Google Shopping?", a: "Ask us in the audit. Our ads work so far is in Search and Smart campaigns, and we'd rather be upfront about that." },
    ],
    services: ["local-seo", "web-design"],
    work: ["rallyn"],
  },
];

export const sectorBySlug = (slug: string) => sectors.find((s) => s.slug === slug);
