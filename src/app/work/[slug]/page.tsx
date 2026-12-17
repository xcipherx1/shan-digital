import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import SiteShell from "@/components/site/SiteShell";
import Section, { link } from "@/components/site/Section";
import { AuditBand, FeatureGrid, Guide, PageHero, RowList, SearchStrip, StatBand, TextLinks, WorkCards } from "@/components/site/blocks";
import WorkTile from "@/components/map/WorkTile";
import { work } from "@/config/agency";
import { sectorBySlug } from "@/config/sectors";
import { services } from "@/config/services";

const audit = [
  { name: "Where you rank", body: "Your position today for the searches that bring work in your area." },
  { name: "Who's beating you", body: "The competitors above you, and what they have that you don't." },
  { name: "What to fix", body: "The first changes we'd make, in order, whether or not you hire us." },
  { name: "What it would cost", body: "A straight price, plus VAT, with nothing to sign." },
];

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  if (!w) return {};
  return {
    title: `${w.client} · ${w.sector}`,
    description: [w.did.join(", "), w.outcome].filter(Boolean).join(". "),
    alternates: { canonical: `/work/${w.slug}` },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const w = work.find((x) => x.slug === slug);
  if (!w) notFound();
  const sector = sectorBySlug(w.sectorSlug);
  const svc = services.filter((s) => w.services.includes(s.slug));
  const more = work.filter((x) => x.slug !== w.slug).slice(0, 2);
  const { gsc, quote } = w;

  return (
    <SiteShell>
      <PageHero
        crumbs={[{ name: "Work", href: "/work" }, { name: w.client, href: `/work/${w.slug}` }]}
        query={w.search ?? w.client.toLowerCase()}
        title={`${w.client} case study`}
        answer={<p>{w.outcome}</p>}
        aside={
          <div>
            <WorkTile w={w} className="aspect-[16/11] w-full rounded-3xl border border-line" />
            <a href={w.url} target="_blank" rel="noopener" className={`${link} mt-5 inline-block text-lg`}>
              {w.handle ? `See ${w.handle} on Instagram` : "Visit the live site"}
            </a>
          </div>
        }
      />
      <SearchStrip terms={[...(w.search ? [w.search] : []), ...(sector?.searches ?? [])]} />
      <Section tone="surface" title={`What we did for ${w.client}`}>
        <Guide items={w.story}>
          {quote && (
            <blockquote data-fade className="night rounded-3xl p-8 md:p-12">
              <p className="font-display text-3xl font-bold leading-tight md:text-5xl">“{quote.text}”</p>
              <footer className="mt-6">{quote.by}, on Google</footer>
            </blockquote>
          )}
        </Guide>
      </Section>
      {gsc && (
        <Section title="Results from Google Search Console">
          <StatBand items={gsc.stats} />
          <div data-unveil className="mt-6">
            <Image src={gsc.image} alt={gsc.alt} width={1365} height={575} className="h-auto w-full rounded-2xl border border-line" />
          </div>
        </Section>
      )}
      {svc.length > 0 && (
        <Section title="What we delivered">
        <RowList rows={svc.map((x) => ({ title: x.name, body: x.forWho, meta: x.price, href: `/services/${x.slug}` }))} />
        {sector && (
          <div className="mt-10">
            <TextLinks links={[{ label: `More on ${sector.name.toLowerCase()}`, href: `/sectors/${sector.slug}` }, { label: "All case studies", href: "/work" }]} />
          </div>
        )}
        </Section>
      )}
      <Section tone="surface" title="More case studies">
        <WorkCards items={more} />
      </Section>
      <Section title="Get the same for your business">
        <FeatureGrid items={audit} cols={4} />
      </Section>
      <AuditBand />
    </SiteShell>
  );
}
