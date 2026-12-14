# Shan Digital Marketing — Full Agency Website Plan

> Goal: rank organically across the UK for our services and the sectors we
> work in (roofing, taxi, clinics, trades), and turn that traffic into enquiries.
> Built in the **Next.js repo** (`shan-digital`) — it is the live site on the
> custom domain. The Vite folder stays archived.
> Written 15 Dec 2026.

---

## 1. What the competitors do (first-pass research)

| Competitor | What ranks | Pattern worth copying |
|---|---|---|
| **Web Tonic** (webtonic.io) | `/locations/bristol-google-ads`, `/locations/bristol-seo` | **Service × city pages** (~1,500 words, local FAQ, review count up top). Also a blog listicle *"Bristol Google Ads agencies ranked"* that lists 19 competitors and puts itself first. |
| **Outrank** (outrank.co.uk) | `/seo-for-roofers` | **Industry page per trade**, ~2,500 words, **public pricing** (£300 / £500 / £750 + VAT pm), 6-question FAQ, "296 reviews" badge. |
| **OneLittleWeb** | `/seo-agency/bristol/` | City page with a short form ("free strategy") high on the page and a 4-step process. |
| Clickslice, Bird, Fly High Media, Reboot | `seo-for-roofers`, `seo-for-tradesmen`, `/roofing` | Same industry-page pattern. |

**The common formula:** service pages → service × location pages → industry
("SEO for roofers") pages → case studies with numbers → reviews count → FAQ →
blog listicles and guides.

**Where they are weak, and where we win:**
- Outrank's roofing page uses a **bedding company** as its case study. We have a
  **real roofer (Roof King Bristol)** and a **real Netherlands roofer (Via Dak)**.
  Our proof matches the page; theirs does not.
- Big agencies talk about "growth marketing". Trades want *"more calls from
  Google"*. Plain language + real local proof beats them.
- Nobody shows a **real Search Console screenshot** next to the claim.

### Live UK SERPs (google.co.uk, checked 15 Dec 2026)

| Keyword | Who ranks | Read |
|---|---|---|
| seo for roofers | roofingseoservices.co.uk, tradesgetonline, rankandreach, lucentdigital, optisearch | **Small specialist sites with plain-English guides**, several published Oct–Dec 2026. No giants. Beatable with a better page + real roofer proof. |
| seo for taxi companies | PeoplePerHour listing, a 2017 case study, a LinkedIn post, taxibutler blog | **Wide open.** Nobody owns it. Z Cars (revamp + iCabbi booker + ads) is exactly the proof this page needs. |
| seo for tradesmen | tjcreative, bwebsites, scaletradesonline, anchorwebagency (£199/mo shown) | Price-transparent pages win the AI Overview citations. |
| local seo agency uk | Map pack: tiny agencies with **4–6 reviews**. Organic: listicles ("Top 10 local SEO services"), pricing pages ("£99–£599/mo") | Reviews are a cheap lever. ~15 genuine Google reviews would beat that map pack. Listicles and price guides rank. |

**AI Overviews sit above everything** on all four keywords and cite short,
direct guide answers. Every page needs a 2–3 sentence answer up top, written to
be quoted (AEO/GEO).

### Search Console

- **shandigitalmarketing.com is not in your Search Console** (neither domain
  nor URL-prefix property). It must be verified (DNS TXT record at Vercel)
  before anything else: no data, no sitemap, no indexing requests without it.
- Roof King's property is there (141 clicks in 3 months, 62 pages indexed,
  review snippets valid): case-study material, with their OK.

Still to do in your Chrome: search volumes from the **Rank SEO, AEO and GEO**
extension (its DR/DA columns hadn't loaded during this pass).

---

## 2. Site structure (the sitemap)

```
/                                   Home — trimmed, targets "local SEO agency UK" + brand
/about                              Story, team, how we work, Bristol base
/contact                            Form, phone, WhatsApp, map, NAP

/services                           Hub
  /services/local-seo               Local SEO Complete Package (website + on-page +
                                    imagery + foundation backlinks + GBP)
  /services/google-ads              Search, Smart and Performance Max campaigns
  /services/web-design              Websites (incl. custom booking builds, e.g. iCabbi)
  /services/google-business-profile GBP setup + management
  /services/social-media            Social media management (Vow Clinic)

(No location pages — decision 15 Dec: national focus. Bristol appears only as
the business address: footer NAP, About, Contact, LocalBusiness schema.)

/sectors                            Hub — the NATIONAL SEO layer
  /sectors/roofing                  "SEO for roofers"            ← Roof King, Via Dak
  /sectors/taxi-private-hire        "SEO for taxi companies"     ← Z Cars Bristol
  /sectors/clinics-aesthetics       "marketing for clinics"      ← Vow Clinic
  /sectors/trades                   "SEO for tradesmen" (plumbers, electricians,
                                    builders: sections on one strong page,
                                    split out later only if each earns traffic)
  /sectors/ecommerce                add once sfshoppers has results

/work                               Portfolio hub
  /work/roof-king-bristol           Case study: Smart campaign + SEO, GSC screenshots
  /work/z-cars-bristol              Revamp + custom iCabbi web booker + Search ads
  /work/via-dak                     NL roofing: on-page SEO, ads, GBP
  /work/vow-clinic                  Social media
/reviews                            Real Google Business Profile reviews
/pricing                            Packages from £X pm (Outrank shows prices; it converts)
/blog                               + /blog/[slug], /blog/category/[cat]
/free-audit                         Lead magnet (existing audit form)
/privacy  /terms  /sitemap.xml  /robots.txt
```

**Homepage:** keep it, but cut to ~8 sections: hero with form → proof
(real numbers) → services → sectors → case studies → reviews → process →
FAQ + CTA. Everything else moves to its own page, where it can rank for its
own keyword instead of padding one long page.

**Internal linking rule:** every sector page links to its case study, its
service page and 3 blog posts; every blog post links up to one service or
sector page. Breadcrumbs + schema on all.

---

## 3. Content and proof assets

| Asset | Source | Rule |
|---|---|---|
| GSC screenshots | Client GSC accounts in your Chrome | **Get each client's OK first** (it's their data). Crop to the graph + date range. |
| Ads results | Google Ads accounts | Same. Show CTR, leads, cost per lead. |
| Reviews | Your Google Business Profile | **Verbatim, real names, linked to GBP.** No edits, no invented ones (CMA/ASA risk). No star `Review` schema on your own business — Google ignores self-serving review markup. |
| Client names/logos | Roof King, Z Cars, Via Dak, Vow Clinic | Permission line in an email is enough. |
| sfshoppers.co.uk | Not started | **Not a case study yet.** Add when there's a result. |

Remove any remaining placeholder/fabricated stats, reviews or testimonials in
`site.ts` (the file itself says they are placeholders).

---

## 4. Blog without WordPress

**How publishing works:** each post is one `.mdx` file in `content/blog/`.
Add file → commit → Vercel redeploys → live in ~1 minute. I can write the
post, add it and push; you approve the draft.

Optional later: **Keystatic** (free, git-based admin panel at `/keystatic`)
if you want to type posts in a browser instead of through me.

**Cadence:** 2–3 strong posts a week beats a thin daily post. Google's
helpful-content and spam updates punish mass-produced AI pages.

**Clusters (each points up to one money page):**
1. **Local SEO for trades** — "SEO for roofers: 2027 guide", "How plumbers get
   in the map pack", "GBP for taxi firms" → sector pages
2. **Google Ads costs** — "How much do Google Ads cost for a roofer in the UK",
   "Smart vs Search campaigns for trades" → `/services/google-ads`
3. **Google Business Profile** — setup, reviews, suspensions, categories → GBP service
4. **Comparison + pricing** — "Local SEO prices UK (2027)", "Best local SEO
   agencies for trades" listicle (the Web Tonic play, done honestly) → `/pricing`
5. **Case-study posts** — the story behind each `/work` page

Every post: answer in the first 2 lines, one real example or number, FAQ,
author box, `BlogPosting` schema, date updated.

---

## 5. Clean-up (delete what we don't use)

Delete: `/landing`, `/dialer`, old `/dashboard` (leads board), Twilio API
routes and package, `Call` + `Lead` Prisma models, `AppSwitcher`.
**First:** export the `Lead` table from Neon to CSV — those are real enquiries.

**Decision needed:** the `/agency` client dashboard we built in November —
keep (private admin tool) or delete too?

**Also:** Vercel Hobby is non-commercial; an agency site should be on Vercel
Pro, or Cloudflare Pages / Netlify.

---

## 6. The plan, in order

### Phase 1 — Research (needs your Chrome) · ~1 day
- [x] **Verified shandigitalmarketing.com in Search Console** (DNS TXT at Vercel, 15 Dec)
- [x] Keyword volumes for 19 terms → `research/KEYWORDS.md`
- [x] Design direction → `DESIGN-DIRECTION.md`
- [x] UK SERPs for the main national keywords (see §1)
- [ ] UK keyword volumes via your Chrome SEO extension for: local SEO agency
      UK, SEO for roofers, SEO for taxi companies, SEO for tradesmen, marketing
      for clinics, Google Ads management UK, GBP management, local SEO prices
- [ ] Top 10 UK results for each → which competitor pages rank, word count,
      what's on them
- [ ] Output: keyword map (one main keyword per URL, no two pages competing)

### Phase 2 — Clean-up + skeleton · ~1–2 days
- [ ] Lead CSV export, then delete unused routes/models/deps
- [ ] Shared page template, nav, footer, breadcrumbs, schema helpers
- [ ] Trim homepage; build About, Contact, Services hub, Pricing

### Phase 3 — Money pages · ~1 week
- [ ] 5 service pages (rewrite existing + add GBP, social)
- [ ] 4 case studies with screenshots (after client OK)
- [ ] Reviews page from GBP
- [ ] Sector pages: roofing, taxi & private hire, clinics first (real proof), then trades

### Phase 4 — Blog engine · ~1–2 days
- [ ] MDX blog: list, post, category pages, RSS, sitemap entries, schema
- [ ] First 6 posts (one per cluster + 2 case-study stories)

### Phase 5 — Technical + launch · ~1 day
- [ ] Sitemap, robots, canonical tags, 301s from deleted routes
- [ ] Core Web Vitals check (mobile), image compression, alt text
- [ ] Submit sitemap in GSC; request indexing of money pages
- [ ] GBP: link to homepage, add services, post weekly

### Phase 6 — Ongoing (weekly)
- [ ] 2–3 blog posts
- [ ] Grow sector pages with new proof as clients land
- [ ] Ask every happy client for a Google review
- [ ] Monthly: GSC review → update pages that sit at positions 5–20

---

## 7. What I need from you

1. **Go-ahead to use your Chrome** for GSC + the SEO extension (tell me its
   exact name — I couldn't match "Lancashire AEO" to a known extension).
2. **Client permission** to show names + screenshots (Roof King, Z Cars, Via
   Dak, Vow Clinic).
3. **Decision:** keep or delete the `/agency` dashboard.
4. **Services to drop?** The site currently also sells UI/UX & branding and
   SaaS development. If you don't sell them now, they go.
5. **Your prices**, if you want a pricing page.
