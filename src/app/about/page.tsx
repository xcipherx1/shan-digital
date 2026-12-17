import type { Metadata } from "next";
import Image from "next/image";
import SiteShell from "@/components/site/SiteShell";
import Section from "@/components/site/Section";
import VelocityText from "@/components/home/VelocityText";
import { AuditBand, FeatureGrid, Guide, PageHero, ReviewGrid, StatBand, Statement } from "@/components/site/blocks";
import { proof, reviews, team } from "@/config/agency";

export const metadata: Metadata = {
  title: "About Us · Bristol Local SEO Agency",
  description: "Shan Digital Marketing is a small Bristol local SEO agency founded by Syed Attique, with co-founder Syed Uzair. Rated 5.0 on Google.",
  alternates: { canonical: "/about" },
};

const values = [
  { name: "Proof over promises", body: "We show Search Console graphs, not mock-ups. If we can't evidence a number, we don't use it." },
  { name: "Prices on the page", body: "Everything we sell has a published price, plus VAT. No “call for a quote”." },
  { name: "You own it", body: "Your website, your domain, your ad account. Rolling monthly plans, no lock-in." },
  { name: "Plain English", body: "Monthly reports you can read in five minutes, from the people who did the work." },
];

const story = [
  { h: "Two founders, no layers", p: "Shan Digital Marketing was founded by Syed Attique, with co-founder Syed Uzair. When you ring, you speak to one of the people working on your site, your profile or your ads." },
  { h: "Website and SEO, together", p: "We sell them together because one without the other rarely works. SEO on a site that can't be fixed is wasted money, and a lovely site nobody finds is an ornament." },
  { h: "We tested it on ourselves", p: "We built and ranked our own Shopify brand, Rallyn, to try our ecommerce SEO on a store where we owned every decision. It went from a new domain to 23.7K Google impressions, and it taught us that rankings alone don't make sales. We pass that lesson on." },
  { h: "Based in Bristol, working UK-wide", p: "Our office is on Salcombe Road in BS4. Local SEO is done remotely, so we work with businesses across the UK, and with a roofing company covering the whole of the Netherlands." },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ name: "About", href: "/about" }]}
        query="local seo agency bristol"
        cta={{ href: "/contact", label: "Get in touch" }}
        title="About Shan Digital, a Bristol local SEO agency"
        answer="Shan Digital Marketing is a local SEO agency in Bristol, working with businesses across the UK and the Netherlands. We build websites, run local SEO, Google Business Profiles, Google Ads and social media for trades, taxi firms, clinics and small brands."
        aside={
          <div className="grid grid-cols-2 gap-4">
            {team.map((t) => (
              <figure key={t.photo}>
                <Image src={t.photo} alt={`${t.name}, ${t.role}, Shan Digital Marketing`} width={720} height={720} priority className="aspect-square w-full rounded-3xl object-cover" />
                <figcaption className="mt-3">
                  <span className="block font-display text-xl font-bold">{t.name}</span>
                  <span className="text-lg">{t.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        }
      />
      <Statement
        text="Good local businesses keep **losing work to worse competitors** who are simply easier to find on Google. **We fix that.**"
      />
      <Section title="What you can hold us to">
        <FeatureGrid items={values} cols={4} />
      </Section>
      <Section tone="surface" title="Why we do it this way">
        <Guide items={story} />
      </Section>
      <Section title="Proof, with its source" tone="night" more={{ href: "/work", label: "See the work" }}>
        <StatBand items={proof} />
      </Section>
      <VelocityText />
      <Section title="Client reviews" more={{ href: "/reviews", label: "Every review" }}>
        <ReviewGrid items={reviews.slice(0, 3)} />
      </Section>
      <AuditBand />
    </SiteShell>
  );
}
