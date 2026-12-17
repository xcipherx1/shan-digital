import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/site/SiteShell";
import Section from "@/components/site/Section";
import { AuditBand, FaqList, FeatureGrid, Guide, JsonLd, PageHero, RowList, SearchStrip, Statement, WorkCards, faqJsonLd } from "@/components/site/blocks";
import { site } from "@/config/site";
import { work } from "@/config/agency";
import { sectors } from "@/config/sectors";
import { services } from "@/config/services";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return sectors.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = sectors.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: { absolute: `${s.title} | Shan Digital` }, description: s.description, alternates: { canonical: `/sectors/${s.slug}` } };
}

export default async function SectorPage({ params }: Props) {
  const { slug } = await params;
  const s = sectors.find((x) => x.slug === slug);
  if (!s) notFound();
  const cases = work.filter((w) => s.work.includes(w.slug));
  const svc = services.filter((x) => s.services.includes(x.slug));

  return (
    <SiteShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.h1,
          serviceType: "Local SEO and web design",
          description: s.description,
          audience: { "@type": "BusinessAudience", name: s.name },
          areaServed: { "@type": "Country", name: "United Kingdom" },
          provider: { "@id": `${site.url}/#business` },
        }}
      />
      <JsonLd data={faqJsonLd(s.faqs)} />
      <PageHero
        crumbs={[{ name: "Sectors", href: "/sectors" }, { name: s.name, href: `/sectors/${s.slug}` }]}
        query={s.query}
        title={s.h1}
        answer={<p>{s.answer}</p>}
      />
      <SearchStrip terms={s.searches} />
      <Statement text={s.statement} />
      <Section title={`Why ${s.kw} lose work on Google`}>
        <FeatureGrid items={s.problems} cols={s.problems.length === 4 ? 4 : 3} />
      </Section>
      <Section tone="surface" title={`How we get ${s.kw} found on Google`}>
        <Guide items={s.explainer} />
      </Section>
      <Section title={`Marketing services for ${s.kw}`}>
        <RowList rows={svc.map((x) => ({ title: x.name, body: x.answer.split(". ")[0] + ".", meta: x.price, href: `/services/${x.slug}` }))} />
      </Section>
      {cases.length > 0 && (
        <Section tone="surface" title={`Case studies: ${s.kw}`} more={{ href: "/work", label: "All case studies" }}>
          <WorkCards items={cases} />
        </Section>
      )}
      <Section title={`SEO for ${s.kw}: FAQs`}>
        <FaqList items={s.faqs} />
      </Section>
      <AuditBand />
    </SiteShell>
  );
}
