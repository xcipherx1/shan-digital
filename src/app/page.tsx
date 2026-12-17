import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Megaphone, MapPinned, MessageCircle, PanelsTopLeft, Store } from "lucide-react";
import SiteShell from "@/components/site/SiteShell";
import { AuditBand, JsonLd, faqJsonLd, FaqList, ReviewGrid } from "@/components/site/blocks";
import { h2, link, wrap } from "@/components/site/Section";
import Split from "@/components/motion/Split";
import Journey from "@/components/map/Journey";
import Widen from "@/components/map/Widen";
import WorkMap from "@/components/map/WorkMap";
import { addOns, faqs, pricing, rating, reviews, team, work } from "@/config/agency";
import { services } from "@/config/services";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** What each service moves, in Google's own three terms. */
const serviceKey: Record<string, { icon: typeof Store; moves: string }> = {
  "local-seo": { icon: MapPinned, moves: "The pages, links and listings that decide where you rank." },
  "google-business-profile": { icon: Store, moves: "The listing people see on Maps before they ever see your site." },
  "web-design": { icon: PanelsTopLeft, moves: "A page for every service, so each one can be found." },
  "google-ads": { icon: Megaphone, moves: "The top of the page now, while the rankings build." },
  "social-media": { icon: MessageCircle, moves: "Proof you're busy, for people who check before they call." },
};

const sectorLinks = [
  ["roofers", "roofing"],
  ["taxi firms", "taxi-private-hire"],
  ["clinics", "clinics-aesthetics"],
  ["trades", "trades"],
  ["online shops", "ecommerce"],
] as const;

const guide = [
  { h: "What is local SEO?", p: "Local SEO gets your business shown when people nearby search for what you do: the three-business map pack on Google, Google Maps itself, and the organic results underneath. For a roofer, plumber or taxi firm, that is where most new customers now start." },
  { h: "How does Google rank local businesses?", p: "Google weighs three things: relevance (does your page and profile match the search), distance (how close you are to the searcher) and prominence (how trusted you look, from reviews, links and mentions). You can't move your address, so we win the other two." },
  { h: "Why do the website and the SEO belong together?", p: "A slow site with one page for six services can't rank for any of them. We build or rebuild the site with a page for every service you want work for, then keep improving it every month. That is why one team does both." },
];

export default function Home() {
  return (
    <SiteShell>
      <JsonLd data={faqJsonLd(faqs)} />
      <div className="bg-ground">
        <Journey />

        {/* Roof King: one real search, told at full size */}
        <section className="night overflow-hidden py-24 md:py-36">
          <div className={wrap}>
            <h2 className="font-display font-bold tracking-[-0.04em]">
              <span className="block text-xl font-semibold tracking-normal md:text-2xl">A real one. Somebody in Bristol types</span>
              <Widen className="mt-4 text-[clamp(2.6rem,11.2vw,11rem)] leading-[0.95]">roofers bristol</Widen>
            </h2>
            <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
              <div>
                <p className="max-w-[34ch] text-2xl font-medium leading-snug md:text-[1.75rem]">
                  Roof King Bristol has been shown for that search 11,600 times. Across every search, it&apos;s 479,000 times and 1,020 clicks
                  in 16 months.
                </p>
                <figure className="mt-10 max-w-[36ch]">
                  <blockquote className="text-lg leading-relaxed">“{reviews[3].text}”</blockquote>
                  <figcaption className="mt-3 font-semibold">Cory Simpson, owner, Roof King Bristol</figcaption>
                </figure>
                <Link href="/work/roof-king-bristol" className={`${link} mt-10 inline-block`}>
                  Read how we did it
                </Link>
              </div>
              <figure>
                <Image
                  data-unveil
                  src="/proof/gsc-roofking.webp"
                  alt="Google Search Console for roofkingbristol.co.uk: 1.02K clicks and 479K impressions over 16 months"
                  width={1365}
                  height={575}
                  className="h-auto w-full rounded-2xl"
                />
                <figcaption className="mt-4 text-sm">Roof King&apos;s own Google Search Console, August 2025 to December 2026.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="py-24 md:py-36">
          <div className={wrap}>
            <div className="max-w-[900px]">
              <Split text="Search for our work. It's all live." className={h2} />
              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed md:text-xl">
                Roofers, taxis, plumbers, shopfronts and a clinic. Each one starts with what their customers type into Google.
              </p>
            </div>
            <div className="mt-8 lg:mt-12">
              <WorkMap items={work.slice(0, 7)} />
            </div>
          </div>
        </section>

        {/* Services: a map key */}
        <section id="services" className="scroll-mt-16 bg-surface py-24 md:py-36">
          <div className={`${wrap} grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-20`}>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <Split text="The key to the map" className={h2} />
              <p className="mt-6 max-w-[42ch] text-lg leading-relaxed">
                Google weighs how relevant you are, how close you are and how well known you are. You can&apos;t move your address. Everything
                here moves the other two.
              </p>
              <Link href="/services" className={`${link} mt-8 inline-block`}>
                All services
              </Link>
            </div>
            <ul className="border-t-2 border-fg">
              {services.map((s) => {
                const { icon: Icon, moves } = serviceKey[s.slug] ?? { icon: MapPinned, moves: s.forWho };
                return (
                  <li key={s.slug} className="border-b border-line">
                    <Link href={`/services/${s.slug}`} className="group grid grid-cols-[3.5rem_1fr] items-start gap-x-5 py-7 md:grid-cols-[4.5rem_1fr] md:gap-x-8 md:py-9">
                      <span data-drop className="grid size-14 place-items-center rounded-full bg-btn text-btn-ink transition-colors duration-300 group-hover:bg-lime group-hover:text-black md:size-[4.5rem]">
                        <Icon className="size-6 md:size-7" strokeWidth={1.9} aria-hidden />
                      </span>
                      <span>
                        <span className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
                          <span className="font-display text-[clamp(1.6rem,2.7vw,2.6rem)] font-bold leading-tight tracking-[-0.03em]">{s.name}</span>
                          <span className="font-medium">{s.price}</span>
                        </span>
                        <span className="mt-2 block max-w-[50ch] text-lg leading-relaxed">{moves}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="bg-surface pb-24 md:pb-36">
          <p className={`${wrap} font-display text-[clamp(1.9rem,4.6vw,4.25rem)] font-bold leading-[1.12] tracking-[-0.03em]`}>
            We work with{" "}
            {sectorLinks.map(([name, slug], i) => (
              <span key={slug}>
                {i === sectorLinks.length - 1 && "and "}
                <Link
                  href={`/sectors/${slug}`}
                  className="underline decoration-[3px] underline-offset-[0.14em] transition-colors duration-300 hover:bg-lime hover:text-black hover:decoration-transparent"
                >
                  {name}
                </Link>
                {i < sectorLinks.length - 1 ? ", " : " "}
              </span>
            ))}
            across the UK.
          </p>
        </section>

        {/* People and prices */}
        <section id="pricing" className="scroll-mt-16 night py-24 md:py-36">
          <div className={wrap}>
            <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-20">
              <div className="grid grid-cols-2 gap-3 md:gap-5">
                {team.map((t) => (
                  <figure key={t.photo}>
                    <div className="overflow-hidden rounded-2xl">
                      <Image data-parallax="5" src={t.photo} alt={`${t.name}, ${t.role} of Shan Digital Marketing`} width={720} height={720} className="aspect-[4/5] w-full scale-110 object-cover" />
                    </div>
                    <figcaption className="mt-4">
                      <span className="block text-lg font-semibold">{t.name}</span>
                      {t.role}
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div>
                <Split text="Two founders. One phone number." className={h2} />
                <p className="mt-6 max-w-[46ch] text-lg leading-relaxed">
                  The people who plan your SEO are the ones who answer the phone and write your monthly report. Plans roll month to month, and
                  you own your website and your domain outright.
                </p>
                <Link href="/about" className={`${link} mt-8 inline-block`}>
                  Meet the team
                </Link>
              </div>
            </div>

            <div className="mt-28 md:mt-40">
              <Split text="What it costs" className={h2} />
              <p className="mt-5 text-lg">All prices exclude VAT. Ad spend goes straight to Google.</p>
              <ul className="mt-12 border-t border-line">
                {pricing.map((p) => (
                  <li key={p.id} data-fade className="grid gap-x-12 gap-y-5 border-b border-line py-10 lg:grid-cols-[1.1fr_1fr_1.3fr] lg:py-12">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-[-0.02em] md:text-3xl">{p.name}</h3>
                      <p className="mt-2 max-w-[34ch] leading-relaxed text-fg">{p.blurb}</p>
                    </div>
                    <p>
                      <span className="block font-display text-[clamp(2.25rem,3.6vw,3.5rem)] font-bold leading-none tracking-[-0.035em]">{p.price}</span>
                      <span className="mt-2 block">+ VAT, {p.unit}</span>
                    </p>
                    <ul className="space-y-2 leading-relaxed text-fg">
                      {p.includes.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 md:flex-row md:justify-between md:gap-10">
                {addOns.map((a) => (
                  <p key={a.name} className="max-w-[44ch] leading-relaxed">
                    <span className="font-semibold">{a.name}</span>, {a.price}. {a.note}
                  </p>
                ))}
                <Link href="/pricing" className={`${link} shrink-0`}>
                  Full pricing
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="reviews" className="scroll-mt-16 py-24 md:py-36">
          <div className={wrap}>
            <div className="flex flex-wrap items-end justify-between gap-8">
              <h2 className={`${h2} max-w-[16ch]`}>
                {rating.score} on Google, from {rating.count} reviews
              </h2>
              <Link href="/reviews" className={link}>
                Read them all
              </Link>
            </div>
            <div className="mt-14">
              <ReviewGrid items={reviews.filter((r) => r.name !== "Cory Simpson")} />
            </div>
          </div>
        </section>

        {/* Answer-first copy for search and AI answers */}
        <section id="faq" className="scroll-mt-16 bg-surface py-24 md:py-36">
          <div className={`${wrap} grid gap-16 lg:grid-cols-[1fr_1.15fr] lg:gap-24`}>
            <div>
              <h2 className={h2}>What is local SEO, and how does it work?</h2>
              <div className="mt-12 space-y-10">
                {guide.map((g) => (
                  <div key={g.h}>
                    <h3 className="text-2xl font-bold tracking-[-0.02em]">{g.h}</h3>
                    <p className="mt-3 max-w-[60ch] text-lg leading-relaxed">{g.p}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:self-start">
              <FaqList items={faqs} />
            </div>
          </div>
        </section>

        <AuditBand />
      </div>
    </SiteShell>
  );
}
