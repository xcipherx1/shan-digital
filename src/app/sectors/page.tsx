import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import Section from "@/components/site/Section";
import VelocityText from "@/components/home/VelocityText";
import { AuditBand, PageHero, RowList, Statement, WorkCards } from "@/components/site/blocks";
import { work } from "@/config/agency";
import { sectors } from "@/config/sectors";

export const metadata: Metadata = {
  title: "SEO for Roofers, Taxis, Trades & Clinics",
  description: "Local SEO, websites and Google Ads for roofers, taxi firms, tradesmen, aesthetics clinics and small ecommerce brands across the UK.",
  alternates: { canonical: "/sectors" },
};

export default function SectorsPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ name: "Sectors", href: "/sectors" }]}
        query="seo agency for my trade"
        title="SEO and websites for roofers, taxi firms, trades and clinics"
        answer="We work with businesses across the UK, but in a handful of sectors where we've done the work and can show it: roofing, taxi and private hire, trades, clinics and small ecommerce brands."
      />
      <Section title="Industries we work with">
        <RowList rows={sectors.map((s) => ({ title: s.name, body: s.line, meta: s.clients.join(" · "), href: `/sectors/${s.slug}` }))} />
      </Section>
      <Statement
        text="A roofer needs the phone to ring in a storm. A taxi firm needs the booking **without the call.** A clinic needs trust first. **Same Google, different job.**"
      />
      <Section title="Live client websites" more={{ href: "/work", label: "All case studies" }}>
        <WorkCards items={work} />
      </Section>
      <VelocityText />
      <AuditBand />
    </SiteShell>
  );
}
