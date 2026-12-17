import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import Section from "@/components/site/Section";
import VelocityText from "@/components/home/VelocityText";
import { AuditBand, PageHero, StatBand, WorkCards } from "@/components/site/blocks";
import { proof, work } from "@/config/agency";

export const metadata: Metadata = {
  title: "Our Work · Local SEO & Website Case Studies",
  description: "Work for Roof King Bristol, AA Taxis Bristol, Zoom Cars, SWHP Bristol, SF Shopfront & Shutter, Wia Dakbeheer and WoW Clinic, with sourced numbers.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ name: "Work", href: "/work" }]}
        query="local seo case studies"
        title="Local SEO and website case studies"
        answer="Roofers, taxi firms, a plumber, a shopfitter, a clinic. Every project links to the real thing, so you can check it. Where we quote search numbers, they come straight from that site's Google Search Console. Where it's too early to have any, we say so."
      />
      <Section tone="surface" title="Client websites and campaigns">
        <WorkCards items={work} />
      </Section>
      <Section title="Results, with the source">
        <StatBand items={proof} />
      </Section>
      <VelocityText />
      <AuditBand />
    </SiteShell>
  );
}
