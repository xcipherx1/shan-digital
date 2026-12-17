import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteShell from "@/components/site/SiteShell";
import Section from "@/components/site/Section";
import ProcessStack from "@/components/home/ProcessStack";
import { AuditBand, FaqList, FeatureGrid, Guide, JsonLd, PageHero, RowList, SearchStrip, Statement, TextLinks, WorkCards, faqJsonLd } from "@/components/site/blocks";
import { site } from "@/config/site";
import { work } from "@/config/agency";
import { sectorBySlug } from "@/config/sectors";
import { services } from "@/config/services";
import ServiceDemo from "@/components/demos/ServiceDemo";

const cap = (t: string) => t[0].toUpperCase() + t.slice(1);

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: { absolute: `${s.title} | Shan Digital` }, description: s.description, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  const cases = work.filter((w) => s.work.includes(w.slug));
  const sectorLinks = s.sectors.map(sectorBySlug).filter((x) => x !== undefined);
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <SiteShell>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.description,
          areaServed: { "@type": "Country", name: "United Kingdom" },
          provider: { "@id": `${site.url}/#business` },
          offers: { "@type": "Offer", description: s.price, priceCurrency: "GBP" },
        }}
      />
      <JsonLd data={faqJsonLd(s.faqs)} />
      <PageHero
        crumbs={[{ name: "Services", href: "/services" }, { name: s.name, href: `/services/${s.slug}` }]}
        query={s.query}
        title={s.h1}
        aside={<ServiceDemo slug={s.slug} />}
        answer={<p>{s.answer}</p>}
      />
      <SearchStrip terms={s.searches} />
      <Statement text={s.statement} />
      <Section title={`What our ${s.kw} includes`} lede={s.forWho}>
        <FeatureGrid items={s.includes} cols={s.includes.length % 4 === 0 ? 4 : 3} />
      </Section>
      <Section tone="surface" title={`How ${s.kw} works`}>
        <Guide items={s.explainer} />
      </Section>
      <Section title={`Our ${s.kw} process`}>
        <ProcessStack items={s.steps} />
      </Section>
      {cases.length > 0 && (
        <Section tone="surface" title={`${cap(s.kw)} case studies`} more={{ href: "/work", label: "All case studies" }}>
          <WorkCards items={cases} />
        </Section>
      )}
      <Section title={`${cap(s.kw)} FAQs`}>
        <FaqList items={s.faqs} />
      </Section>
      <Section title="Related services">
        <RowList rows={others.map((o) => ({ title: o.name, body: o.forWho, meta: o.price, href: `/services/${o.slug}` }))} />
        <div className="mt-12">
          <h3 className="mb-4 text-xl font-bold">{cap(s.kw)} by industry</h3>
          <TextLinks links={sectorLinks.map((x) => ({ label: x.name, href: `/sectors/${x.slug}` }))} />
        </div>
      </Section>
      <AuditBand />
    </SiteShell>
  );
}
