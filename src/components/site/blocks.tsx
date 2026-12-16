/**
 * The site's building blocks. Pages compose these and nothing else;
 * a new pattern gets added here first.
 */
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight, Plus, Search } from "lucide-react";
import { VAT_NOTE, type Stat, type Work } from "@/config/agency";
import { site } from "@/config/site";
import RankBoard from "@/components/map/RankBoard";
import WorkTile from "@/components/map/WorkTile";
import Split from "@/components/motion/Split";
import AnimatedText from "@/components/ui/AnimatedText";
import MagneticButton from "@/components/ui/MagneticButton";
import AuditForm from "./AuditForm";
import { btn, wrap } from "./Section";

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export const faqJsonLd = (faqs: readonly { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

export const breadcrumbJsonLd = (trail: readonly { name: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: `${site.url}${t.href}` })),
});

type Crumb = { name: string; href: string };

/**
 * Top of every inner page, set out like the search that leads to it: the query,
 * then the answer. `answer` is the 2 or 3 sentence reply to the page's main query.
 */
export function PageHero({
  crumbs,
  query,
  title,
  answer,
  aside,
  cta = { href: "#audit", label: "Get your free audit" },
}: {
  crumbs: Crumb[];
  query: string;
  title: string;
  answer: ReactNode;
  aside?: ReactNode;
  cta?: { href: string; label: string };
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="overflow-hidden bg-ground pb-20 pt-32 md:pb-28 lg:pt-40">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <div className={`${wrap} grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-20`}>
        <div>
          <nav aria-label="Breadcrumb" className="font-medium">
            {trail.map((c, i) => (
              <span key={c.href}>
                {i > 0 && <span className="mx-2">/</span>}
                {i < trail.length - 1 ? (
                  <Link href={c.href} className="underline-offset-4 hover:underline">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page">{c.name}</span>
                )}
              </span>
            ))}
          </nav>
          <p className="mt-6 flex max-w-[640px] items-center gap-4 rounded-2xl border-2 border-fg px-5 py-4 text-lg font-semibold md:text-xl" aria-hidden>
            <Search className="size-6 shrink-0" strokeWidth={2.4} />
            <span className="type-in" style={{ "--n": query.length } as React.CSSProperties}>
              {query}
            </span>
          </p>
          <Split as="h1" text={title} className="mt-8 font-display text-[clamp(2.6rem,5.7vw,5.75rem)] font-bold leading-[0.96] tracking-[-0.04em] text-balance" />
          <div data-fade className="mt-7 max-w-[56ch] text-lg leading-relaxed md:text-xl">
            {answer}
          </div>
          <div data-fade className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <MagneticButton href={cta.href} className={btn}>
              {cta.label}
            </MagneticButton>
            <a href={`tel:${site.phoneHref}`} className="text-lg font-semibold underline decoration-2 underline-offset-4">
              {site.phone}
            </a>
          </div>
        </div>
        <div>{aside ?? <RankBoard seed={query.length} className="mx-auto max-w-[560px]" />}</div>
      </div>
    </section>
  );
}

/** The phrases customers type, drifting under the hero. */
export function SearchStrip({ terms }: { terms: readonly string[] }) {
  const row = (copy: boolean) => (
    <ul className="flex shrink-0 gap-4 pr-4" aria-hidden={copy || undefined}>
      {terms.map((t) => (
        <li key={t} className="flex items-center gap-3 whitespace-nowrap rounded-2xl bg-lime px-6 py-4 text-xl font-semibold text-black md:text-2xl">
          <Search className="size-5" strokeWidth={2.6} aria-hidden />
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <div className="night overflow-hidden py-8 dark:bg-surface" role="group" aria-label="Searches we target">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** One scrubbed statement per page. **Marked** words get the highlighter. */
export function Statement({ text }: { text: string }) {
  return (
    <section className="bg-ground py-24 md:py-40">
      <div className={wrap}>
        <AnimatedText text={text} className="max-w-[24ch] font-display text-[clamp(2rem,4.7vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.035em]" />
      </div>
    </section>
  );
}

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Long-form guide: the contents stay put while the chapters scroll past. */
export function Guide({ items, children }: { items: readonly { h: string; p: string }[]; children?: ReactNode }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.9fr] lg:gap-20">
      <nav aria-label="On this page" className="hidden lg:sticky lg:top-32 lg:block lg:self-start">
        <ol className="space-y-1 border-l-2 border-fg">
          {items.map((e) => (
            <li key={e.h}>
              <a href={`#${anchor(e.h)}`} className="block py-1.5 pl-6 text-lg font-medium underline-offset-4 hover:underline">
                {e.h}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div>
        {items.map((e) => (
          <article key={e.h} id={anchor(e.h)} data-fade className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
            <h3 className="font-display text-3xl font-bold leading-tight tracking-[-0.03em] md:text-[2.6rem]">{e.h}</h3>
            <p className="mt-5 max-w-[66ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">{e.p}</p>
          </article>
        ))}
        {children}
      </div>
    </div>
  );
}

/** Big numbers that count up. Every number names its source. */
export function StatBand({ items }: { items: readonly Stat[] }) {
  return (
    <dl className={`grid gap-4 sm:grid-cols-2 ${items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {items.map((p) => {
        const m = p.value.match(/^([^\d]*)([\d,.]+)(.*)$/);
        return (
          <div key={p.label} data-fade className="flex flex-col border-t-4 border-lime pt-6">
            <dt className="order-2 mt-4 text-lg font-semibold">{p.label}</dt>
            <dd className="font-display text-6xl font-bold tracking-[-0.04em] text-hot md:text-7xl">
              <span data-countup={(m?.[2] ?? "0").replace(/,/g, "")} data-prefix={m?.[1] ?? ""} data-suffix={m?.[3] ?? ""}>
                {p.value}
              </span>
            </dd>
            <dd className="order-3 mt-2">{p.source}</dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Cards that turn lime under the cursor. */
export function FeatureGrid({ items, cols = 3 }: { items: readonly { name: string; body: string }[]; cols?: 2 | 3 | 4 }) {
  return (
    <ul className={`grid gap-4 sm:grid-cols-2 ${{ 2: "", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" }[cols]}`}>
      {items.map((p) => (
        <li key={p.name} data-fade>
          <div className="flex h-full flex-col rounded-3xl bg-surface p-8 transition-colors duration-500 hover:bg-lime hover:text-black">
            <h3 className="font-display text-[1.75rem] font-bold leading-[1.08] tracking-[-0.03em]">{p.name}</h3>
            <p className="mt-4 text-lg leading-relaxed">{p.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Big-type rows: title, body, meta (optional link). Linked rows fill with lime. */
export function RowList({ rows }: { rows: readonly { title: string; body: string; meta?: string; href?: string }[] }) {
  const cls = "grid gap-3 py-8 md:grid-cols-[1.3fr_1.4fr_auto] md:items-center md:gap-10 md:py-10";
  return (
    <ul className="border-t-2 border-fg">
      {rows.map((r) => {
        const inner = (
          <>
            <h3 className="font-display text-3xl font-bold tracking-[-0.035em] md:text-[2.75rem] md:leading-none">{r.title}</h3>
            <span>
              <span className="block text-lg leading-relaxed">{r.body}</span>
              {r.meta && <span className="mt-1 block text-lg font-bold">{r.meta}</span>}
            </span>
            {r.href && <ArrowUpRight className="hidden size-10 transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1 md:block" aria-hidden />}
          </>
        );
        return (
          <li key={r.title} data-fade className="border-b border-line">
            {r.href ? (
              <Link
                href={r.href}
                className={`group -mx-5 bg-[linear-gradient(var(--lime),var(--lime))] bg-[length:100%_0%] bg-bottom bg-no-repeat px-5 transition-[background-size,color] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:bg-[length:100%_100%] hover:text-black md:-mx-8 md:px-8 ${cls}`}
              >
                {inner}
              </Link>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** Projects, staggered in two columns. */
export function WorkCards({ items }: { items: readonly Work[] }) {
  return (
    <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
      {items.map((w, i) => (
        <article key={w.slug} data-fade className={i % 2 ? "md:mt-24" : ""}>
          <Link href={`/work/${w.slug}`} className="group block">
            <span className="block overflow-hidden rounded-3xl border border-line">
              <WorkTile w={w} className="aspect-[16/11] w-full transition-transform duration-700 group-hover:scale-[1.04]" />
            </span>
            <h3 className="mt-6 font-display text-4xl font-bold leading-none tracking-[-0.035em] md:text-5xl">
              {w.client}{" "}
              <ArrowUpRight className="inline size-[0.75em] align-baseline transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
            </h3>
          </Link>
          <p className="mt-3 text-lg font-semibold">{w.sector}</p>
          <p className="mt-2 max-w-[48ch] text-lg leading-relaxed">{w.outcome}</p>
          {w.did.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {w.did.map((d) => (
                <li key={d} className="rounded-lg border border-line px-3 py-1.5 font-medium">
                  {d}
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </div>
  );
}

type Plan = { id: string; name: string; price: string; unit: string; blurb: string; includes: readonly string[]; featured?: boolean };

export function PricingCards({ plans }: { plans: readonly Plan[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {plans.map((p) => (
        <div key={p.id} data-fade className={`flex flex-col rounded-3xl p-7 xl:p-10 ${p.featured ? "lime" : "bg-surface"}`}>
          <h3 className="font-display text-3xl font-bold tracking-[-0.03em]">{p.name}</h3>
          <p className="mt-3 text-lg leading-relaxed">{p.blurb}</p>
          <p className="mt-8">
            <span className="block font-display whitespace-nowrap text-[clamp(2.5rem,2.9vw,3rem)] font-bold leading-none tracking-[-0.045em]">{p.price}</span>
            <span className="mt-2 block text-lg font-semibold">
              {p.unit} {VAT_NOTE}
            </span>
          </p>
          <ul className="mt-8 flex-1">
            {p.includes.map((x) => (
              <li key={x} className="border-t border-line py-3 text-lg">
                {x}
              </li>
            ))}
          </ul>
          <Link href="#audit" className={`${btn} mt-8`}>
            Start with a free audit
          </Link>
        </div>
      ))}
    </div>
  );
}

export function ReviewGrid({ items }: { items: readonly { name: string; when: string; text: string }[] }) {
  return (
    <div className="gap-4 md:columns-2 xl:columns-3">
      {items.map((r) => (
        <figure key={r.name} data-fade className="mb-4 break-inside-avoid rounded-3xl bg-surface p-8">
          <blockquote className="text-xl leading-relaxed">“{r.text}”</blockquote>
          <figcaption className="mt-5 text-lg">
            <span className="font-bold">{r.name}</span>, Google, {r.when}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function FaqList({ items }: { items: readonly { q: string; a: string }[] }) {
  return (
    <div className="border-t-2 border-fg">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-7 [&::-webkit-details-marker]:hidden">
            <h3 className="text-xl font-bold tracking-[-0.015em] md:text-[1.75rem] md:leading-tight">{f.q}</h3>
            <Plus className="mt-1 size-7 shrink-0 transition-transform duration-300 group-open:rotate-45" strokeWidth={2.4} aria-hidden />
          </summary>
          <p className="max-w-[66ch] pb-8 text-lg leading-relaxed md:text-xl md:leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function TextLinks({ links }: { links: readonly { label: string; href: string }[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} className="inline-block rounded-xl border-2 border-fg px-5 py-2.5 text-lg font-semibold transition-colors duration-200 hover:bg-lime hover:text-black">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** The finish on every page: position one, and the form. */
export function AuditBand({ title = "You scrolled to number one. Your turn." }: { title?: string }) {
  return (
    <section className="lime py-24 md:py-36">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-20`}>
        <div>
          <h2 className="font-display text-[clamp(2.75rem,7vw,6.5rem)] font-bold leading-[0.94] tracking-[-0.04em] text-balance">{title}</h2>
          <p className="mt-8 max-w-[44ch] text-xl font-medium leading-relaxed">
            Tell us your business and the town you cover. We&apos;ll show you where you rank, who&apos;s above you and what to fix first. It&apos;s
            free.
          </p>
        </div>
        <AuditForm />
      </div>
    </section>
  );
}
