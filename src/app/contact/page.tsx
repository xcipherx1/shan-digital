import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import AuditForm from "@/components/site/AuditForm";
import Section from "@/components/site/Section";
import { PageHero, RowList, Statement } from "@/components/site/blocks";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact · Free Local SEO Audit",
  description: `Contact Shan Digital Marketing, 7 Salcombe Road, Bristol BS4 1AH. Call ${site.phone} or request a free local SEO audit.`,
  alternates: { canonical: "/contact" },
};

const rows = [
  { title: "Call", body: site.phone, meta: "The quickest way to get an answer", href: `tel:${site.phoneHref}` },
  { title: "Email", body: site.email, meta: "Reply within 1 working day", href: `mailto:${site.email}` },
  { title: "Visit", body: `${site.address.street}, ${site.address.city} ${site.address.postcode}`, meta: "Please ring first", href: site.address.mapUrl },
];

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact" }]}
        query="free local seo audit"
        aside={<AuditForm />}
        title="Get your free audit"
        answer="Tell us your business and the town you cover. Within one working day we'll send where you rank, who's beating you and what we'd fix first. Or just call."
      />
      <Section title="Other ways to reach us">
        <RowList rows={rows} />
      </Section>
      <Statement
        text="We look at your site, your Google profile and **the three competitors beating you.** You get a plain answer on what to fix first, **whether or not you hire us.**"
      />
    </SiteShell>
  );
}
