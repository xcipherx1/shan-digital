import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import Section from "@/components/site/Section";
import { AuditBand, FaqList, JsonLd, PageHero, PricingCards, RowList, Statement, faqJsonLd } from "@/components/site/blocks";
import { addOns, pricing } from "@/config/agency";

export const metadata: Metadata = {
  title: "Local SEO Pricing UK · £299 a Month + VAT",
  description: "Published prices: websites £1,000 + VAT, local SEO £299 + VAT a month, Google Ads £300–£800 + VAT a month. Rolling monthly plans.",
  alternates: { canonical: "/pricing" },
};

const faqs = [
  { q: "Do your prices include VAT?", a: "No. All prices are shown + VAT." },
  { q: "Is there a minimum contract?", a: "No. Monthly plans are rolling, with no long-term contract." },
  { q: "Is Google Ads spend included in the management fee?", a: "No. The £300–£800 + VAT fee is for managing your campaigns. Ad spend is paid directly to Google from your own account." },
  { q: "Who owns the website when it's finished?", a: "You do, outright, including the domain." },
  { q: "What does the free audit include?", a: "Where you rank now, who's beating you and why, and the first things we'd fix. No obligation." },
];

const start = [
  { if: "You have no website, or one you can't edit", then: "Start with the website at £1,000 + VAT. It's built to rank, so the SEO that follows isn't fighting it." },
  { if: "Your site is fine but nobody finds it", then: "Go straight to local SEO at £299 + VAT a month. If the free audit shows the site is holding you back, we'll say so then." },
  { if: "You need calls this week", then: "Google Ads, £300–£800 + VAT a month plus your ad spend. Start local SEO alongside it if you can, so you rely on ads less over time." },
  { if: "Your customers decide on Instagram", then: "Social media management, £200–£1,000 + VAT a month. Clinics often add local SEO, because people check Google before they book." },
];

export default function PricingPage() {
  return (
    <SiteShell>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        crumbs={[{ name: "Pricing", href: "/pricing" }]}
        query="how much does local seo cost uk"
        title="Local SEO and website pricing, on the page"
        answer="A website is £1,000 + VAT. Local SEO with Google Business Profile management, backlinks, website care and a monthly blog is £299 + VAT a month. Google Ads management is £300–£800 + VAT a month. Monthly plans are rolling."
      />
      <Section title="Website, SEO and Google Ads prices">
        <PricingCards plans={pricing} />
      </Section>
      <Statement
        text="You shouldn't need a sales call to find out **what something costs.** Every price is here, plus VAT. Plans are rolling, and **the site and domain are yours.**"
      />
      <Section title="Add-on services">
        <RowList rows={addOns.map((a) => ({ title: a.name, body: a.note, meta: a.price }))} />
      </Section>
      <Section tone="surface" title="Which service to start with">
        <dl className="border-t border-line">
          {start.map((x) => (
            <div key={x.if} data-fade className="grid gap-4 border-b border-line py-8 md:grid-cols-2 md:gap-12">
              <dt className="font-display text-2xl font-bold md:text-3xl">{x.if}</dt>
              <dd className="text-lg leading-relaxed ">{x.then}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Local SEO pricing FAQs">
        <FaqList items={faqs} />
      </Section>
      <AuditBand />
    </SiteShell>
  );
}
