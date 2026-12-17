import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import AuditForm from "@/components/site/AuditForm";
import CallBack from "@/components/site/CallBack";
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
        title="Contact us for a free local SEO check"
        answer="Tap through the check and see your score straight away. Leave an email or number and within one working day we'll send where you actually rank and what we'd fix first. Or book a call-back below."
      />
      <Section title="Book a call-back or reach us directly">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <CallBack />
          <RowList rows={rows} />
        </div>
      </Section>
      <Statement
        text="We look at your site, your Google profile and **the three competitors beating you.** You get a plain answer on what to fix first, **whether or not you hire us.**"
      />
    </SiteShell>
  );
}
