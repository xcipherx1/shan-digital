import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import Section from "@/components/site/Section";
import ProcessStack from "@/components/home/ProcessStack";
import VelocityText from "@/components/home/VelocityText";
import { AuditBand, PageHero, PricingCards, RowList, Statement } from "@/components/site/blocks";
import { pricing } from "@/config/agency";
import { services } from "@/config/services";

export const metadata: Metadata = {
  title: "Local SEO, Google Ads & Website Services",
  description:
    "Local SEO, Google Business Profile, Google Ads, websites and social media for UK local businesses. Websites £1,000 + VAT, local SEO £299 + VAT a month.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }]}
        query="local seo and website services"
        title="Local SEO, web design and Google Ads services"
        answer="Five services, one goal: more calls and bookings from local search. Most clients start with a website and our monthly local SEO plan, then add Google Ads or social once the foundations are earning."
      />
      <Section title="Our digital marketing services">
        <RowList rows={services.map((s) => ({ title: s.name, body: s.answer.split(". ")[0] + ".", meta: s.price, href: `/services/${s.slug}` }))} />
      </Section>
      <Statement
        text="The website gives Google **something worth ranking.** The profile puts you on the map. SEO builds the calls you don't pay per click for, and ads **fill the gap until it does.**"
      />
      <Section title="How our local SEO process works">
        <ProcessStack />
      </Section>
      <VelocityText />
      <Section title="Website, SEO and Google Ads prices" more={{ href: "/pricing", label: "Full pricing" }}>
        <PricingCards plans={pricing} />
      </Section>
      <AuditBand />
    </SiteShell>
  );
}
