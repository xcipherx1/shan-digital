"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Logo from "@/components/brand/Logo";
import SignOutButton from "@/components/dialer/SignOutButton";
import { BASE } from "@/lib/agency/constants";
import { SECTIONS, UTILITY, isActive, pathFor } from "@/lib/agency/nav";

/**
 * Dashboard chrome: slim left icon rail plus a top pill nav, following the
 * Rapport layout.
 *
 * On a phone the rail collapses and the pills become a single horizontally
 * scrollable row, so all six sections stay one tap away instead of hiding
 * behind a hamburger.
 */
export default function Shell({
  children,
  userName,
}: {
  children: ReactNode;
  userName?: string | null;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh bg-ink text-mist">
      {/* ── Left icon rail (desktop) ─────────────────────────────── */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[74px] flex-col items-center border-r border-line bg-ink-2/40 py-5 lg:flex">
        <Link href={BASE} aria-label="Agency dashboard" className="mb-7">
          <Logo variant="mark" size={34} />
        </Link>

        <nav
          className="flex flex-1 flex-col items-center gap-1.5"
          aria-label="Utility"
        >
          {UTILITY.map(({ href, label, icon: Icon, external }) => {
            const active = !external && isActive(pathname, href);
            return (
              <Link
                key={label}
                href={external ? href : pathFor(href)}
                target={external ? "_blank" : undefined}
                aria-label={label}
                className={`group relative grid size-11 place-items-center rounded-2xl transition-colors ${
                  active
                    ? "bg-lime/12 text-lime"
                    : "text-muted hover:bg-white/5 hover:text-mist"
                }`}
              >
                <Icon className="size-[1.1rem]" />
                <span className="pointer-events-none absolute left-full z-50 ml-2 hidden whitespace-nowrap rounded-lg border border-line bg-ink-3 px-2.5 py-1.5 font-label text-[11px] tracking-wide text-mist group-hover:block">
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-[74px]">
        {/* ── Top bar ──────────────────────────────────────────── */}
        <header className="sticky top-0 z-30 border-b border-line bg-ink/85 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <Link href={BASE} className="lg:hidden">
              <Logo variant="lockup" size={30} />
            </Link>

            {/* Pill nav — desktop */}
            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Sections"
            >
              {SECTIONS.map(({ href, label, icon: Icon }) => {
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={label}
                    href={pathFor(href)}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-label text-xs tracking-wide transition-colors ${
                      active
                        ? "bg-mist text-coal"
                        : "text-muted hover:bg-white/5 hover:text-mist"
                    }`}
                  >
                    <Icon className="size-3.5" />
                    {label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex shrink-0 items-center gap-3">
              {userName ? (
                <span className="hidden text-xs text-muted xl:inline">
                  {userName}
                </span>
              ) : null}
              <SignOutButton />
            </div>
          </div>

          {/* Pill nav — phone and tablet */}
          <nav
            className="scrollbar-none flex gap-1.5 overflow-x-auto px-4 pb-3 sm:px-6 lg:hidden"
            aria-label="Sections"
          >
            {SECTIONS.map(({ href, label, icon: Icon }) => {
              const active = isActive(pathname, href);
              return (
                <Link
                  key={label}
                  href={pathFor(href)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-[11px] tracking-wide transition-colors ${
                    active
                      ? "bg-mist text-coal"
                      : "border border-line text-muted"
                  }`}
                >
                  <Icon className="size-3.5" />
                  {label}
                </Link>
              );
            })}
            <Link
              href={pathFor("/settings")}
              aria-label="Settings"
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-label text-[11px] tracking-wide transition-colors ${
                isActive(pathname, "/settings")
                  ? "bg-mist text-coal"
                  : "border border-line text-muted"
              }`}
            >
              Settings
            </Link>
          </nav>
        </header>

        <main className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
