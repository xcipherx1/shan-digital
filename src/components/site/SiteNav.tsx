"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import LiveLogo from "@/components/map/LiveLogo";
import WorkTile from "@/components/map/WorkTile";
import { work } from "@/config/agency";
import { site } from "@/config/site";
import { services } from "@/config/services";
import { sectors } from "@/config/sectors";
import ThemeToggle from "./ThemeToggle";

type Row = { label: string; note: string; href: string; show: (typeof work)[number] };

const caseFor = (slugs: readonly string[], i: number) => work.find((w) => w.slug === slugs[0]) ?? work[i];

const menus: { label: string; href: string; rows?: Row[] }[] = [
  {
    label: "Services",
    href: "/services",
    rows: services.map((s, i) => ({ label: s.name, note: s.price, href: `/services/${s.slug}`, show: caseFor(s.work, i) })),
  },
  {
    label: "Sectors",
    href: "/sectors",
    rows: sectors.map((s, i) => ({ label: s.name, note: s.clients[0], href: `/sectors/${s.slug}`, show: caseFor(s.work, i) })),
  },
  { label: "Work", href: "/work" },
  { label: "Pricing", href: "/pricing" },
  { label: "Reviews", href: "/reviews" },
  { label: "About", href: "/about" },
];

/** Big type on the left; the picture on the right follows whichever row you're on. */
function Mega({ rows }: { rows: Row[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="grid grid-cols-[1.35fr_1fr] gap-3">
      <ul>
        {rows.map((r, i) => (
          <li key={r.href} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}>
            <Link href={r.href} className="flex items-center justify-between gap-6 rounded-2xl px-6 py-[1.1rem] transition-colors duration-200 hover:bg-lime hover:text-black focus-visible:bg-lime focus-visible:text-black">
              <span className="font-display text-[clamp(1.75rem,2.6vw,2.6rem)] font-bold leading-none tracking-[-0.035em]">{r.label}</span>
              <span className="text-right font-semibold">{r.note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href={`/work/${rows[on].show.slug}`} className="group relative block min-h-[380px] overflow-hidden rounded-2xl">
        <WorkTile key={rows[on].show.slug} w={rows[on].show} sizes="40vw" className="!absolute inset-0" />
        <span className="absolute bottom-3 left-3 rounded-xl bg-lime px-4 py-2.5 font-semibold text-black">{rows[on].show.client}</span>
      </Link>
    </div>
  );
}

function Menu({ works }: { works: typeof work }) {
  return (
    <ul className="grid grid-cols-4 gap-3">
      {works.map((w) => (
        <li key={w.slug}>
          <Link href={`/work/${w.slug}`} className="group block rounded-2xl p-2 transition-colors duration-200 hover:bg-lime hover:text-black focus-visible:bg-lime focus-visible:text-black">
            <WorkTile w={w} sizes="22vw" className="aspect-[16/10] w-full rounded-xl" />
            <span className="block px-2 pb-1 pt-3 text-lg font-bold leading-tight">{w.client}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** A heavy slab of a nav. Hides while you read down, returns the moment you scroll up. */
export default function SiteNav() {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState<string | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 160 && y > last);
      if (Math.abs(y - last) > 4) setPanel(null);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the phone menu; Escape closes everything.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setPanel(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      onMouseLeave={() => setPanel(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPanel(null)}
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest("a")) return;
        setOpen(false);
        setPanel(null);
      }}
      className={`fixed inset-x-0 top-0 z-50 p-2 transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] md:p-3 ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <nav aria-label="Main" className="night relative z-10 flex h-[4.5rem] items-stretch rounded-2xl dark:bg-surface lg:h-[5.75rem] lg:rounded-3xl">
        <Link href="/" aria-label={`${site.name} home`} className="flex items-center rounded-l-2xl pl-5 pr-4 lg:pl-7 lg:pr-5 xl:pr-8">
          <LiveLogo />
        </Link>

        <ul className="hidden flex-1 items-stretch lg:flex">
          {menus.map((m) => {
            const mega = Boolean(m.rows) || m.href === "/work";
            const lit = panel === m.label || (!panel && path.startsWith(m.href));
            return (
              <li key={m.href} className="flex" onMouseEnter={() => setPanel(mega ? m.label : null)} onFocus={() => setPanel(mega ? m.label : null)}>
                <Link
                  href={m.href}
                  aria-current={path === m.href ? "page" : undefined}
                  className={`flex items-center gap-1.5 px-2.5 font-bold transition-colors duration-200 xl:px-4 xl:text-lg min-[1400px]:px-6 min-[1400px]:text-xl ${lit ? "bg-lime text-black" : "hover:bg-lime hover:text-black"}`}
                >
                  {m.label}
                  {mega && <ChevronDown className={`size-5 transition-transform duration-300 ${panel === m.label ? "rotate-180" : ""}`} strokeWidth={2.6} aria-hidden />}
                </Link>
                {mega && (
                  <div
                    className={`absolute inset-x-0 top-full pt-2 transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
                      panel === m.label ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
                    }`}
                  >
                    <div className="night rounded-3xl p-3 dark:bg-surface">{m.rows ? <Mega rows={m.rows} /> : <Menu works={work.slice(0, 8)} />}</div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-stretch">
          <ThemeToggle className="w-12 shrink-0 hover:text-lime lg:w-14 xl:w-20" />
          <Link href="/#audit" className="flex items-center whitespace-nowrap bg-lime px-3.5 font-bold text-black transition-colors duration-200 hover:bg-white my-2 rounded-xl lg:mr-2 lg:rounded-2xl lg:px-6 lg:text-lg min-[1400px]:px-9 min-[1400px]:text-xl">
            Free audit
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid w-14 place-items-center lg:hidden"
          >
            <span className="relative block h-3.5 w-7">
              <span className={`absolute left-0 h-[3px] w-7 rounded bg-fg transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[3px] w-7 rounded bg-fg transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Phone menu */}
      <div
        id="mobile-menu"
        inert={!open}
        data-lenis-prevent
        className={`lime fixed inset-0 flex flex-col overflow-y-auto px-6 pb-8 pt-28 transition-[clip-path] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:hidden ${
          open ? "[clip-path:circle(150%_at_calc(100%-2.5rem)_2.75rem)]" : "[clip-path:circle(0%_at_calc(100%-2.5rem)_2.75rem)]"
        }`}
      >
        <ul>
          {[...menus, { label: "Contact", href: "/contact" }].map((m) => (
            <li key={m.href}>
              <Link href={m.href} className="block py-1 font-display text-[2.6rem] font-bold leading-[1.08] tracking-[-0.04em]">
                {m.label}
              </Link>
              {m.label === "Services" && (
                <ul className="mb-3 flex flex-wrap gap-x-5 gap-y-1 pt-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="inline-block py-1 font-semibold underline decoration-2 underline-offset-4">
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="mt-auto space-y-1 pt-8 text-lg font-semibold">
          <a href={`tel:${site.phoneHref}`} className="block py-1">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="block py-1">
            {site.email}
          </a>
        </div>
      </div>
    </header>
  );
}
