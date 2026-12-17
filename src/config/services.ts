/**
 * Service pages. One entry = one /services/[slug] page.
 * Copy rules: DESIGN.md §9 (answer first, real numbers only, + VAT).
 */

export type Service = {
  slug: string;
  name: string;
  /** The service as a searched phrase, used in the page's H2s. */
  kw: string;
  /** What someone types to find this page; shown in the hero search bar. */
  query: string;
  /** <title> — primary keyword first. */
  title: string;
  description: string;
  h1: string;
  /** 2–3 sentence answer to the main query. */
  answer: string;
  price: string;
  includes: readonly { name: string; body: string }[];
  /** Phrases customers type, for the strip under the hero. */
  searches: readonly string[];
  /** One big scrubbed line; **bold** gets the marker. */
  statement: string;
  steps: readonly { step: string; time: string; body: string }[];
  /** Long-form explainer, one paragraph per entry. h = subheading. */
  explainer: readonly { h: string; p: string }[];
  forWho: string;
  faqs: readonly { q: string; a: string }[];
  sectors: readonly string[];
  work: readonly string[];
};

export const services: readonly Service[] = [
  {
    slug: "local-seo",
    kw: "local SEO",
    query: "local seo services uk",
    name: "Local SEO",
    title: "Local SEO Services UK · Map Pack & Organic Rankings",
    description:
      "Local SEO services for UK trades and local businesses: website, on-page SEO, Google Business Profile, citations and backlinks. £299 + VAT a month, rolling.",
    h1: "Local SEO services that get UK businesses into the map pack",
    answer:
      "Local SEO gets your business shown when people nearby search for what you do: in the Google map pack, on Google Maps and in the organic results underneath. We handle all of it: your website, every page's on-page SEO, your Google Business Profile, local citations and backlinks. One monthly fee, rolling.",
    price: "£299 + VAT a month",
    includes: [
      { name: "On-page SEO", body: "Titles, headings, internal links and copy rewritten around what your customers actually type." },
      { name: "Service pages", body: "A page for every service you offer, so each one can rank on its own." },
      { name: "Google Business Profile", body: "Categories, services, photos, posts and reviews managed every month." },
      { name: "Citations", body: "Your name, address and phone made consistent across UK directories." },
      { name: "Foundation backlinks", body: "Local and industry links that build trust with Google." },
      { name: "Schema", body: "LocalBusiness, Service and FAQ markup so Google and AI search understand you." },
      { name: "Monthly blog", body: "One useful article a month, written to answer a question your customers ask." },
      { name: "Plain-English report", body: "Your Search Console and profile numbers, and what we did, every month." },
    ],
    searches: ["roofer near me", "emergency plumber bristol", "electrician in bath", "driving lessons near me", "taxi to heathrow", "loft conversion company", "boiler repair today", "best aesthetics clinic near me"],
    statement: "Three businesses get shown on the map. Everyone else gets **scrolled past.** Local SEO is the work that moves you into those three, and **keeps you there.**",
    steps: [
      { step: "Audit", time: "Week 1", body: "We record where you rank today for each service and town, and take apart the three competitors above you: their pages, categories, reviews and links." },
      { step: "Fix", time: "Weeks 2–4", body: "Technical faults, page titles, missing service pages and your Business Profile. The things holding you back go first." },
      { step: "Build", time: "Month 2 on", body: "Citations, local links, reviews and a useful article every month. Each adds to the trust Google uses to choose between you and the firm next door." },
      { step: "Report", time: "Monthly", body: "Impressions, clicks, calls and directions from Google's own tools, what we did, and what we're doing next." },
    ],
    explainer: [
      {
        h: "How local rankings actually work",
        p: "Google ranks local businesses on three things: relevance (does your page and profile match the search), distance (how close you are to the searcher) and prominence (how trusted you look: reviews, links, mentions). You can't move your address, so we work the other two hard: pages that match every service you offer, and a profile and link footprint that make you the obvious choice.",
      },
      {
        h: "Why the website and the SEO belong together",
        p: "Most agencies sell SEO on top of whatever website you already have. If that site is slow, has one page for six services or can't be edited, the SEO money is wasted. Our local SEO covers the site itself: we fix it or rebuild it, then keep it improving. That's why our clients' monthly fee includes website care.",
      },
      {
        h: "What changes first",
        p: "Business Profile changes usually show first, within weeks: more calls, direction requests and website clicks from Maps. Organic rankings build over three to six months as pages, links and content add up. You'll see both in your monthly report, taken straight from Google's own tools.",
      },
      {
        h: "Built for AI search too",
        p: "Google's AI Overviews and assistants like ChatGPT quote pages that answer clearly and are backed by structured data and real reviews. Every page we write opens with a plain answer, carries schema and links to proof, so you're the business those answers cite.",
      },
      { h: "What you get for the monthly fee", p: "The plan covers your Google Business Profile, on-page SEO, citations, foundation backlinks, website updates and one blog post a month. If your site needs rebuilding first, that's a separate one-off of £1,000 + VAT, and we'll tell you honestly in the audit whether it does." },
      { h: "Service pages: the part most sites miss", p: "Google ranks pages, not businesses. If you fit kitchens, bathrooms and bedrooms but only have one page called “Services”, you're asking that page to win three different searches, and it usually wins none. We give every service its own page, with its own title, photos and questions, then link them together so Google can see how they relate." },
      { h: "Covering more than one town", p: "You don't need an office in every town, and you don't need fifty copied pages with the place name swapped. Google treats those as doorway pages and can ignore the lot. We make your service area clear in your profile and on your site, show real jobs from the places you've worked, and build relevance from that. It takes longer than copy and paste, and it lasts." },
      { h: "Links and citations, without the junk", p: "A citation is your name, address and phone number on another site, such as a directory. A backlink is another site linking to yours. Both help when they're real and consistent. We correct the listings you already have, add the UK directories that matter, and build links from local and trade sources. We don't buy bulk links, because cleaning them up costs more than they ever bring." },
      { h: "How to judge whether it's working", p: "Ignore any report that only shows rankings for your own business name. The numbers that matter are non-brand impressions (people who didn't know you seeing you), clicks, calls from your profile, and enquiries. For Roof King Bristol we track searches like “roofers bristol”, which has shown the site 11.6K times. That's a stranger looking for a roofer, not a customer looking for Roof King." },
      { h: "When local SEO is the wrong choice", p: "If you need the phone to ring this week, start with Google Ads. If nobody searches for what you sell, social media will do more. And if you're already fully booked with work you like, keep your money. We'd rather say that in a free audit than three months into a plan." },
    ],
    forWho: "Trades, clinics, taxi firms and local services across the UK who want more calls from Google without paying for every click.",
    faqs: [
      { q: "How much do local SEO services cost in the UK?", a: "Our local SEO is £299 + VAT a month, rolling. It includes Google Business Profile management, foundation backlinks, website care and a monthly blog. Most UK agencies charge £199–£600 a month, often without the website work." },
      { q: "How long does local SEO take?", a: "Google Business Profile improvements often show within weeks. Organic rankings typically build over 3 to 6 months, longer in very competitive towns or trades." },
      { q: "What's the difference between local SEO and normal SEO?", a: "Local SEO targets searches with local intent, like “roofer near me” or “taxi Bristol”, and includes the map pack and your Google Business Profile. National SEO targets searches where location doesn't matter." },
      { q: "Can you guarantee first place on Google?", a: "No one honest can. We guarantee the work: every page optimised, your profile managed, links built and a clear monthly report so you can judge the results yourself." },
      { q: "Do I need a new website for local SEO?", a: "Not always. If your site is fast, editable and has a page per service, we optimise it. If not, a rebuild (£1,000 + VAT) is usually cheaper than working around it." },
      { q: "What is the Google map pack?", a: "It's the box of three local businesses with a map that Google shows for searches like “plumber near me”. Getting into it depends on your Google Business Profile, your website, your reviews and how close you are to the searcher." },
      { q: "Do you need access to my website and Google account?", a: "Yes. We ask to be added as a manager on your Google Business Profile and given a login to your website. You stay the owner of both." },
      { q: "Can I do local SEO myself?", a: "Some of it. Asking every customer for a review, adding photos and keeping your opening hours right costs nothing and helps. The service pages, technical fixes and links are where most owners run out of time." },
      { q: "What happens if I stop?", a: "You keep the website, the pages and the profile. Rankings don't vanish overnight, but competitors who keep working will gradually catch up." },
    ],
    sectors: ["roofing", "trades", "taxi-private-hire"],
    work: ["roof-king-bristol", "aa-taxis-bristol", "wia-dakbeheer"],
  },
  {
    slug: "google-ads",
    kw: "Google Ads management",
    query: "google ads management for small business",
    name: "Google Ads",
    title: "Google Ads Management UK · Search & Smart Campaigns",
    description:
      "Google Ads management for UK local businesses: Search and Smart campaigns, conversion tracking and weekly optimisation. £300–£800 + VAT a month.",
    h1: "Google Ads management for UK local businesses",
    answer:
      "Google Ads puts you at the top of Google today, while SEO builds for tomorrow. We set up and run Search and Smart campaigns, track every call and form, and cut the wasted searches weekly. Our fee is £300–£800 + VAT a month depending on your ad budget, and your ad spend goes straight to Google.",
    price: "£300–£800 + VAT a month",
    includes: [
      { name: "Account build", body: "Campaigns, ad groups and ads built around the jobs you actually want." },
      { name: "Search campaigns", body: "Keyword-level control for high-intent searches like “emergency roofer”." },
      { name: "Smart campaigns", body: "Simpler, automated campaigns for smaller budgets, set up properly." },
      { name: "Conversion tracking", body: "Calls, forms and bookings tracked so you know your cost per lead." },
      { name: "Negative keywords", body: "Weekly search-term reviews so you stop paying for jobs you don't do." },
      { name: "Landing pages", body: "Ads pointed at pages that convert, not your homepage." },
      { name: "Business Profile link", body: "Location and call extensions tied to your Google profile." },
      { name: "Monthly report", body: "Spend, leads and cost per lead in plain English." },
    ],
    searches: ["emergency roofer", "airport taxi bristol", "24 hour plumber", "roof leak repair", "electrician call out", "taxi quote", "boiler breakdown", "gutter repair near me"],
    statement: "Plenty of small ad accounts don't need a bigger budget. They need to **stop paying** for searches that were **never going to become a job.**",
    steps: [
      { step: "Plan", time: "Week 1", body: "We agree which jobs are worth paying for, which areas you'll travel to, and what a lead can cost before it stops making sense." },
      { step: "Launch", time: "Week 2", body: "Campaigns, ads and call tracking built in your own account, with a daily budget you've agreed." },
      { step: "Trim", time: "Weekly", body: "We read the actual searches people typed and block the ones you'd never want: vacancies, DIY, training, the wrong town." },
      { step: "Scale", time: "Monthly", body: "Money moves towards the services and areas that bring enquiries. If a campaign isn't earning its keep, we'll say so." },
    ],
    explainer: [
      {
        h: "Search or Smart campaigns?",
        p: "Search campaigns give full control over keywords, bids and ads: best when you have a clear list of profitable jobs and a budget to match. Smart campaigns let Google automate most of it: quicker to run and fine for smaller budgets, with less control. We run both. Roof King Bristol is on a Smart campaign; Z Cars Bristol runs Search.",
      },
      {
        h: "What we charge, and what Google charges",
        p: "Our management fee is £300–£800 + VAT a month, scaled to how much you spend and how many campaigns we run. Your ad spend is separate and paid directly to Google on your own account, so you always own the account and the data.",
      },
      {
        h: "Ads and SEO together",
        p: "Ads are the tap you can turn on today; local SEO is the free traffic that builds underneath. Running both lets you buy leads now while your organic rankings grow, then rebalance spend as SEO takes over the cheaper clicks.",
      },
      { h: "Where the money usually leaks", p: "An account left on default settings can show your ads to people interested in your area rather than in it, match loosely related searches, and run through the night when nobody answers the phone. None of that shows up as an error. It just spends. The first thing we do with an existing account is check locations, match types, schedules and search terms." },
      { h: "Tracking calls, not just clicks", p: "For a trade, the phone call is the result. Without tracking, Google only knows somebody clicked, so it looks for more people who click. We set up call and form tracking so you can see the cost of an enquiry, and so the bidding learns from real leads." },
      { h: "Why the landing page matters", p: "Someone who searches “flat roof repair” and lands on a homepage about everything will go back and try the next ad. We point each ad at the page that answers that search, with the phone number in reach of a thumb. If that page doesn't exist, we'll tell you before you spend on the clicks." },
      { h: "Setting a budget you can live with", p: "Click prices vary a lot between trades and towns, so any figure quoted before looking is a guess. In the audit we look up the going rate for your own keywords, then work backwards: how many clicks you can afford, how many might call, and whether the job value covers it. If the sums don't work, we'll tell you not to run ads." },
      { h: "What we won't do", p: "We won't run ads in an account you can't see, or bid on your own business name and call it new work. It's your account and your login, and the search terms report is there whenever you want it." },
    ],
    forWho: "Local businesses that need calls this week: taxi firms, roofers, trades, clinics.",
    faqs: [
      { q: "How much does Google Ads management cost?", a: "Our management fee is £300–£800 + VAT a month depending on ad budget and campaign count. Ad spend is paid separately, directly to Google." },
      { q: "What's a sensible starting ad budget?", a: "It depends on your trade and area. We'll look at real cost-per-click data for your keywords in the free audit and give you a figure before you commit." },
      { q: "Who owns the Google Ads account?", a: "You do. We work inside your account, so the history and data stay with you if you ever leave." },
      { q: "Smart campaign or Search campaign?", a: "Smart suits smaller budgets and simpler services. Search suits businesses that want control over exactly which searches they pay for. We'll recommend one after the audit." },
      { q: "How quickly do Google Ads work?", a: "Ads can show as soon as Google approves them, often within a day or so. Expect the first few weeks to be about learning which searches turn into calls, then improving from there." },
      { q: "Can you take over my existing account?", a: "Yes, and it's often better than starting again, because the history is useful. We check the settings, tracking and wasted searches first and show you what we find." },
      { q: "Do I need a website to run ads?", a: "For Search campaigns, yes, and a good landing page makes a real difference. If you don't have one, our websites are £1,000 + VAT." },
      { q: "Will ads improve my organic rankings?", a: "No. Google keeps the two separate. What ads do give you is fast evidence of which searches bring work, which helps decide what to target with SEO." },
    ],
    sectors: ["taxi-private-hire", "roofing", "trades"],
    work: ["z-cars-bristol", "roof-king-bristol"],
  },
  {
    slug: "web-design",
    kw: "website design",
    query: "website design for trades",
    name: "Website design",
    title: "Websites for Trades & Local Businesses · From £1,000",
    description:
      "SEO-ready websites for UK trades and local businesses. New builds and rebuilds from £1,000 + VAT, with booking systems and API integrations available.",
    h1: "Website design for trades and local businesses, built to rank",
    answer:
      "We build fast, SEO-ready websites for trades and local businesses: a page for every service, set up to rank from day one and built to turn visitors into calls. A new site or a full rebuild is £1,000 + VAT. You own it outright, domain included.",
    price: "£1,000 + VAT one-off",
    includes: [
      { name: "Strategy first", body: "We map the services and searches that bring you the best work before designing anything." },
      { name: "Page per service", body: "Separate pages so each service can rank on its own search." },
      { name: "Mobile-first", body: "Most local searches are on phones. We design for thumbs first." },
      { name: "Speed", body: "Compressed images, lean code, good Core Web Vitals." },
      { name: "On-page SEO", body: "Titles, headings, schema and internal links built in, not bolted on." },
      { name: "Conversion", body: "Click-to-call, short forms and trust signals where people decide." },
      { name: "Google Business Profile", body: "Set up and linked so the site and the map listing support each other." },
      { name: "You own it", body: "Your site, your domain, your logins." },
    ],
    searches: ["website for roofers", "taxi booking website", "web design for tradesmen", "small business website cost", "website for plumbers", "shopify store design", "website redesign uk", "clinic website"],
    statement: "A website that looks good and never rings is **an expensive business card.** We start with the searches and the phone call, then **design the page around them.**",
    steps: [
      { step: "Plan", time: "Week 1", body: "A call about the work you want more of. We turn that into a list of pages, each one matched to a search your customers make." },
      { step: "Design", time: "Week 2", body: "You see how it looks on a phone and on a desktop, and tell us what to change." },
      { step: "Build", time: "Weeks 2–4", body: "Every service page built, loaded with your photos, made fast, and set up with titles, schema, forms and click-to-call." },
      { step: "Launch", time: "Go-live", body: "Old addresses redirected, Search Console connected, Business Profile linked. Then we check Google can find every page." },
    ],
    explainer: [
      {
        h: "Custom development when you need it",
        p: "Some businesses need more than pages. For Z Cars Bristol we built a booking widget on the iCabbi API, so customers book a taxi on the website and it lands straight in dispatch. Integrations, plugins and booking systems like that are £400–£800 + VAT per project.",
      },
      {
        h: "Rebuild or redesign?",
        p: "If your current site is slow, thin or on a platform you can't edit, a rebuild usually costs less than fighting it. If the foundations are good, we keep it and improve it as part of local SEO.",
      },
      {
        h: "After launch",
        p: "Websites stop working when they stop changing. Our £299 + VAT monthly plan keeps the site updated, adds a blog post a month and manages your Google Business Profile, so the site keeps climbing.",
      },
      { h: "What's in the £1,000", p: "The design, the build, a page for each service, on-page SEO, schema, contact forms, mobile layout and your Google Business Profile set up and linked. Either a new site or a rebuild of the one you have. What costs extra is custom software, such as a booking engine or a link to another system, and we'd quote that before starting." },
      { h: "Copy that sounds like you", p: "Most trade websites read the same: quality, reliable, competitive. Customers skip it, and Google has seen it countless times. We ask how you actually do the job, what goes wrong when others do it and what people ask you on the phone, then put that on the page. It's more useful to the reader, and it's hard for a competitor to copy." },
      { h: "Fast on a phone with two bars of signal", p: "Your customer may be standing under a leak with a weak connection. Heavy sliders and oversized photos lose them before the number loads. We compress every image, keep the code lean and design for mobile first, with the call button always in reach." },
      { h: "Moving from an old site without losing rankings", p: "A rebuild can wipe out years of progress if the old page addresses simply disappear. Before launch we list the addresses Google knows about, keep the ones that perform, and redirect the rest to the closest new page. Afterwards we watch Search Console for errors." },
      { h: "Who owns what", p: "The site, the domain and the content are yours outright. We don't rent websites, and your site doesn't get switched off if you stop the monthly plan. If you'd like us to look after it, that's part of the £299 + VAT monthly plan, and it's optional." },
      { h: "Real photos beat stock photos", p: "Customers can spot a stock photo of a smiling man in a clean hard hat. A slightly wonky phone picture of your own van and your own finished job does more for trust, and it gives Google something original. We'll tell you which shots to take." },
    ],
    forWho: "Businesses with no website, an outdated one, or one that looks fine but never brings in work.",
    faqs: [
      { q: "How much does a website for a small business cost?", a: "Our websites are £1,000 + VAT for a new build or a full rebuild. Custom features like booking systems or API integrations are £400–£800 + VAT per project." },
      { q: "How long does a website take?", a: "Usually two to four weeks from the kick-off call, depending on how quickly we get your content and photos." },
      { q: "Do I own the website?", a: "Yes, outright, including the domain. If you ever leave, it goes with you." },
      { q: "Can you connect my booking or dispatch system?", a: "Usually, if it has an API. We built a booking widget on the iCabbi API for Z Cars Bristol." },
      { q: "Will my website rank on Google straight away?", a: "It'll be built to rank, but new pages need time and trust. Less competitive searches can move within weeks; competitive ones usually need ongoing SEO, links and reviews." },
      { q: "Can I update the site myself?", a: "Tell us in the first call if you'd like to, and we'll plan for it. If you'd rather not, updates are included in the monthly plan." },
      { q: "What do you need from me to start?", a: "Your logo if you have one, photos of real work, your list of services, the areas you cover and some of your time for the first call." },
      { q: "Do you redesign existing websites?", a: "Yes. A full rebuild is £1,000 + VAT, the same as a new site, and we redirect your old pages to protect the rankings you've earned." },
    ],
    sectors: ["taxi-private-hire", "roofing", "ecommerce"],
    work: ["z-cars-bristol", "roof-king-bristol", "rallyn"],
  },
  {
    slug: "google-business-profile",
    kw: "Google Business Profile management",
    query: "google business profile management",
    name: "Google Business Profile",
    title: "Google Business Profile Management & Optimisation UK",
    description:
      "Google Business Profile optimisation and monthly management for UK local businesses: categories, services, posts, photos and reviews. Included in local SEO.",
    h1: "Google Business Profile management and optimisation",
    answer:
      "Your Google Business Profile is what appears in the map pack and on Google Maps, and for most local businesses it brings more calls than the website. We set it up properly, optimise every field, post to it and keep reviews coming in. It's included in our £299 + VAT monthly local SEO plan.",
    price: "Included in local SEO",
    includes: [
      { name: "Setup & verification", body: "New profiles created and verified; old ones claimed and fixed." },
      { name: "Categories", body: "Primary and secondary categories chosen from what ranks in your area." },
      { name: "Services & products", body: "Every service listed with a description." },
      { name: "Photos", body: "Real, named photos of your work uploaded regularly." },
      { name: "Posts", body: "Regular updates, offers and project posts." },
      { name: "Reviews", body: "A simple system to ask happy customers, and replies to every review." },
      { name: "Hours & links", body: "Opening hours, bank holidays, booking and website links kept right." },
      { name: "Insights", body: "Calls, direction requests and clicks reported monthly." },
    ],
    searches: ["roofers near me", "plumber open now", "plumber near me", "best rated electrician", "taxi near me", "driving instructor near me", "clinic near me", "emergency locksmith"],
    statement: "For most local firms, the Google profile is **the first thing a customer sees** and the last thing anyone looks after. It's often **the quickest win there is.**",
    steps: [
      { step: "Claim", time: "First", body: "We check who owns the profile, get you proper owner access if you don't have it, and look for duplicates competing with it." },
      { step: "Correct", time: "Week 1", body: "Name, categories, services, hours, service area and links, all matched to your website and to Google's rules." },
      { step: "Feed", time: "Monthly", body: "New job photos, posts and replies to reviews. An active profile gives customers a reason to choose you." },
      { step: "Protect", time: "Ongoing", body: "Anyone can suggest edits to your listing. We watch for wrong changes and deal with them before they cost you calls." },
    ],
    explainer: [
      {
        h: "Why profiles get stuck",
        p: "Wrong primary category, missing services, no photos for months and a handful of old reviews. Each one quietly drops you down the map pack. Most of our clients' first wins come from fixing exactly these.",
      },
      {
        h: "Suspended or locked out? We've fixed both",
        p: "A suspended profile disappears from Maps overnight, taking your calls with it. We got Wia Dakbeheer's suspended profile reinstated, and when they later lost access to it altogether, we recovered that too, keeping every review and its history.",
      },
      {
        h: "Reviews are a ranking factor",
        p: "Review count, rating and how recently people review you all feed into prominence. We set up a simple way to ask every happy customer, so reviews keep arriving instead of coming in bursts.",
      },
      { h: "Choosing the right primary category", p: "Your primary category is one of the strongest signals on the profile. A roofer listed as a “Construction company” is competing in the wrong race. We look at what the businesses in your local map pack use, pick the closest match to the work you want, and add secondary categories only for services you really offer." },
      { h: "Your name has to be your real name", p: "Adding keywords to your business name, like “Smith Roofing Best Roofers Bristol”, breaks Google's rules and can get a profile edited or suspended. We use the name on your van and put the keywords where they belong: services, posts and your website." },
      { h: "What to do if you've been suspended", p: "Don't open a second profile, and don't send appeal after appeal. Find out what broke the rules, fix it, gather proof that the business is real (registration, a utility bill, photos of the van or signage), and then appeal once, properly. Fixing the cause first is how we got Wia Dakbeheer's listing reinstated." },
      { h: "Working from home or on the road", p: "If customers don't visit you, your address should be hidden and a service area set instead. You can still rank. Showing an address where you don't serve customers is against the guidelines and is another route to suspension." },
      { h: "How reviews should be asked for", p: "Ask everyone, straight after the job, with a direct link. Don't offer money or discounts for reviews, don't ask only the happy ones, and never buy them. Fake reviews are banned under UK consumer law as well as by Google. A steady trickle of honest reviews beats twenty in one weekend." },
      { h: "Photos that earn their place", p: "Before and after shots, the team, the van, the finished job. Real photos help customers decide, and they show you're still trading. Send us a few pictures from your phone each month and we'll do the rest." },
    ],
    forWho: "Any business that takes calls from Google Maps: trades, taxis, clinics, driving schools.",
    faqs: [
      { q: "Is Google Business Profile management included?", a: "Yes. It's part of our £299 + VAT monthly local SEO plan." },
      { q: "My profile was suspended. Can you help?", a: "Yes. We got Wia Dakbeheer's suspended profile reinstated, and later recovered it when they lost access. Suspensions usually come down to name, address or category issues; we fix the cause and handle the reinstatement." },
      { q: "I've lost access to my Google Business Profile. Can you get it back?", a: "Usually. We recovered access for Wia Dakbeheer without losing the listing, its reviews or its history." },
      { q: "How do I get more Google reviews?", a: "Ask every happy customer at the moment the job's done, with a direct link. We'll set that link and a short message up for you." },
      { q: "Is a Google Business Profile free?", a: "Yes, the profile itself is free. What you pay us for is the setup, the monthly work and fixing problems." },
      { q: "How long does it take to show up on Google Maps?", a: "Once Google verifies the profile it can appear within days. Ranking in the top three takes longer and depends on your location, competition, reviews and website." },
      { q: "Can I have a profile without a website?", a: "Yes, but a website gives Google far more to match with searches, and it gives customers somewhere to check you out. The two work best together." },
      { q: "Can a bad review be removed?", a: "Only if it breaks Google's policies, for example if it's fake, abusive or about another business. We can report those. For the rest, a calm, factual reply does more good than trying to hide it." },
    ],
    sectors: ["trades", "roofing", "clinics-aesthetics"],
    work: ["roof-king-bristol", "wia-dakbeheer"],
  },
  {
    slug: "social-media",
    kw: "social media management",
    query: "social media management for clinics",
    name: "Social media",
    title: "Social Media Management for Clinics & Local Businesses",
    description:
      "Social media management for UK clinics and local businesses: content, posting and community. £200–£1,000 + VAT a month.",
    h1: "Social media management for clinics and local brands",
    answer:
      "For businesses that sell on trust, like aesthetics clinics, salons and personal brands, Instagram and Facebook are where customers decide. We plan, create and post your content and look after your community. £200–£1,000 + VAT a month depending on platforms and volume.",
    price: "£200–£1,000 + VAT a month",
    includes: [
      { name: "Content plan", body: "A monthly calendar built around your treatments, offers and seasons." },
      { name: "Creation", body: "Posts, reels and stories in your brand style." },
      { name: "Posting", body: "Scheduled at the times your audience is online." },
      { name: "Community", body: "Comments and messages answered, enquiries passed to you." },
      { name: "Reporting", body: "Reach, engagement and enquiries every month." },
      { name: "Search link-up", body: "Posts reused on your Google Business Profile for local SEO." },
    ],
    searches: ["aesthetics clinic near me", "lip filler before and after", "skin clinic reviews", "salon near me", "instagram for clinics", "laser hair removal near me", "facial near me", "beauty clinic bristol"],
    statement: "People find you on Instagram, then **search your name on Google** before they book. If one of them looks abandoned, **they hesitate.** We keep both alive.",
    steps: [
      { step: "Learn", time: "Week 1", body: "Your services, your prices, the questions clients ask and what you're comfortable showing. We also look at what's already worked on your page." },
      { step: "Plan", time: "Week 2", body: "A month of posts laid out on one calendar, so you can see what's coming and change it." },
      { step: "Post", time: "Weekly", body: "Reels, stories and posts in your style, with comments and messages answered or passed to you." },
      { step: "Review", time: "Monthly", body: "What reached people, what brought enquiries and what we'll drop. Next month's plan is built on that." },
    ],
    explainer: [
      {
        h: "Why we run social alongside search",
        p: "People see you on Instagram, then search your name on Google before they book. If both look active and consistent, they book. We run WoW Clinic on Wells Road's social media for exactly that reason.",
      },
      { h: "What we post, and why", p: "A good feed answers the questions people have before they spend money: what happens, does it hurt, how long does it last, who'll be doing it, what did others think? We mix short videos, real results where you have consent, the people behind the business and straight answers. Offers have a place, but a feed that's all offers trains people to wait for the next one." },
      { h: "What we need from you", p: "Phone clips are fine. A few minutes of footage a week, filmed while you work, usually gives enough for several posts. We'll tell you what to film so you're not staring at a camera wondering what to say." },
      { h: "Consent and the rules for clinics", p: "Before and after photos need the client's clear permission, and some treatments come with strict limits. Prescription-only medicines such as botulinum toxin can't be advertised to the public in the UK, and cosmetic procedures mustn't be aimed at under-18s. We plan around those rules, and we'd rather lose a post than put your page at risk." },
      { h: "Followers aren't the goal", p: "Ten thousand followers in another country won't book an appointment on your high street. We care about local reach, saves, messages and bookings. You'll see those in the report, alongside the numbers that look impressive and don't mean much." },
      { h: "How the price works", p: "It's £200–£1,000 + VAT a month. The lower end suits fewer platforms and fewer posts; the higher end covers more platforms, more content and more community work. We'll recommend a level after looking at your page, and the plan is rolling." },
      { h: "Making your posts work on Google too", p: "A post fades from a feed in a day or two. The same photo and caption on your Google Business Profile, or a question answered properly on your website, keeps working for far longer. Where you have both services with us, we reuse the good material in both places." },
    ],
    forWho: "Clinics, aesthetics, salons and personal brands.",
    faqs: [
      { q: "How much does social media management cost?", a: "£200–£1,000 + VAT a month, depending on how many platforms and how many posts a month." },
      { q: "Which platforms do you manage?", a: "Mainly Instagram and Facebook, plus TikTok where it fits your audience." },
      { q: "How long before social media brings in clients?", a: "Think in months rather than days. Consistent posting builds recognition first, then enquiries. If you need bookings this week, ads will be quicker." },
      { q: "Do I have to be on camera?", a: "No, though people do respond to faces. Hands at work, finished results, the room and the team can all carry a feed." },
      { q: "Will you reply to messages for us?", a: "We handle comments and general questions, and pass bookings and anything medical straight to you." },
      { q: "Is there a long contract?", a: "No. Monthly plans are rolling, and your accounts and content stay yours." },
    ],
    sectors: ["clinics-aesthetics"],
    work: ["wow-clinic"],
  },
  {
    slug: "custom-development",
    kw: "custom web development",
    query: "booking widget for taxi website",
    name: "Custom development",
    title: "Custom Web Development · Booking Widgets, Quote Forms & API Integrations",
    description:
      "Custom web development for small UK businesses: booking widgets, instant quote forms, API integrations and WordPress plugins. £400–£800 + VAT a project.",
    h1: "Custom web development: booking widgets, quote forms and integrations",
    answer:
      "When an off-the-shelf form can't do the job, we build the piece that can: a booking widget wired into your dispatch system, an instant quote calculator, or a link between your website and the software you already run. Most projects are £400–£800 + VAT, quoted up front.",
    price: "£400–£800 + VAT a project",
    includes: [
      { name: "Booking widgets", body: "Customers pick a time, a route or a job, and it lands in your system without a phone call." },
      { name: "Instant quote forms", body: "Your pricing rules turned into a form that gives a price on the spot." },
      { name: "API integrations", body: "Your website talking to the software you already use: dispatch, CRM, calendars, email." },
      { name: "WordPress plugins", body: "Small, single-purpose plugins instead of a stack of paid ones that fight each other." },
      { name: "Tracking built in", body: "Every booking and quote recorded as a conversion, so ads and SEO can learn from it." },
      { name: "Fast and accessible", body: "Built to load quickly on a phone and work with a keyboard and screen reader." },
    ],
    searches: ["taxi booking widget", "instant quote form", "icabbi website integration", "online booking for trades", "wordpress custom plugin", "website api integration"],
    statement: "Every extra phone call to book is **a customer who might not bother.** Let the website **take the job** while you're on another one.",
    steps: [
      { step: "Scope", time: "Day 1", body: "We map what has to happen, from the customer's first tap to the job landing in your system, and agree a fixed price." },
      { step: "Build", time: "1–2 weeks", body: "Built and tested on a copy of your site, against your real system, not a mock-up." },
      { step: "Launch", time: "Release day", body: "Switched on with tracking in place, and watched closely for the first bookings." },
      { step: "Support", time: "After", body: "If your provider changes their API, we update the integration. Websites on our monthly plan get this included." },
    ],
    explainer: [
      { h: "What counts as custom development", p: "Anything your website needs to do that a theme or a standard form can't: take a booking with real availability, calculate a price, or pass the job to another system. Most of our projects are one clear feature, done properly, rather than a large build." },
      { h: "Example: Z Cars Bristol", p: "Z Cars needed customers to book a cab online without phoning the office. We built a booking widget on the iCabbi API: the customer enters pick-up, drop-off and time, and the job goes straight into dispatch." },
      { h: "Why it helps your SEO and ads", p: "A page that takes the booking converts more of the visitors SEO and ads send it. And because each booking is tracked, Google Ads can bid towards real jobs rather than clicks." },
      { h: "Fixed price, before we start", p: "Most projects fall between £400 and £800 + VAT. We quote a fixed price after the scoping call, so the number doesn't move once work starts." },
    ],
    forWho: "Taxi firms, trades and clinics who want the website to take the booking, not just the enquiry.",
    faqs: [
      { q: "How much does custom web development cost?", a: "Most of our projects are £400–£800 + VAT, quoted as a fixed price after a short scoping call." },
      { q: "Can you connect my website to iCabbi or another dispatch system?", a: "Yes. We built the iCabbi booking widget for Z Cars Bristol. If your system has an API, we can usually connect to it." },
      { q: "Do you build WordPress plugins?", a: "Yes, small single-purpose plugins that do one job well, instead of piling up paid plugins that slow the site down." },
      { q: "Will it work on my existing website?", a: "Usually, yes. We'll check your site in the scoping call. If it can't support the feature properly, we'll say so before you spend anything." },
      { q: "Who owns the code?", a: "You do. It's built for your site and handed over with it." },
    ],
    sectors: ["taxi-private-hire", "trades", "clinics-aesthetics"],
    work: ["z-cars-bristol"],
  },
];

/** Old URLs from the previous site, permanently redirected. */
export const serviceRedirects = [
  { source: "/services/website-design-development", destination: "/services/web-design" },
  { source: "/services/ui-ux-branding", destination: "/services/web-design" },
  { source: "/services/saas-development", destination: "/services/custom-development" },
] as const;
