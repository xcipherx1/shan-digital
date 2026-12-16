import Link from "next/link";
import RankWord from "@/components/map/RankWord";
import { site } from "@/config/site";
import { sectors } from "@/config/sectors";
import { services } from "@/config/services";
import { wrap } from "./Section";

const item = "inline-block py-1 text-lg underline-offset-4 hover:text-lime hover:underline";

const columns = [
  { name: "Services", links: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })) },
  { name: "Sectors", links: sectors.map((s) => ({ label: s.name, href: `/sectors/${s.slug}` })) },
  {
    name: "Agency",
    links: [
      { label: "Work", href: "/work" },
      { label: "Pricing", href: "/pricing" },
      { label: "Reviews", href: "/reviews" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="night overflow-hidden pt-20 md:pt-28">
      <div className={wrap}>
        <div className="grid gap-x-16 gap-y-14 lg:grid-cols-[1.2fr_1.5fr]">
          <div>
            <a href={`tel:${site.phoneHref}`} className="block whitespace-nowrap font-display text-[clamp(2rem,4.1vw,4rem)] font-bold leading-none tracking-[-0.04em] hover:text-lime">
              {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="mt-5 inline-block break-all text-lg font-semibold underline decoration-2 underline-offset-4 hover:text-lime md:text-xl">
              {site.email}
            </a>
            <address className="mt-8 text-lg not-italic leading-relaxed">
              {site.name}
              <br />
              {site.address.street}, {site.address.city} {site.address.postcode}
            </address>
            <a href={site.address.mapUrl} target="_blank" rel="noopener" className="mt-1 inline-block text-lg font-semibold underline decoration-2 underline-offset-4 hover:text-lime">
              Find us on Google Maps
            </a>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {columns.map((c) => (
              <nav key={c.name} aria-label={c.name}>
                <p className="font-display text-xl font-bold">{c.name}</p>
                <ul className="mt-4">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={item}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-20 px-3 md:mt-28 md:px-6">
        <RankWord />
      </div>

      <div className={`${wrap} flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between`}>
        <p>
          © {new Date().getFullYear()} {site.name}, {site.address.city}
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {site.social
            .filter((s) => s.href.startsWith("https://"))
            .map((s) => (
              <li key={s.label}>
                <a href={s.href} rel="noopener" target="_blank" className="underline-offset-4 hover:text-lime hover:underline">
                  {s.label}
                </a>
              </li>
            ))}
        </ul>
      </div>
    </footer>
  );
}
