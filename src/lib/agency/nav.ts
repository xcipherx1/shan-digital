import {
  Building2,
  CalendarCheck,
  ExternalLink,
  LayoutDashboard,
  Send,
  Settings,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { BASE } from "./constants";

/**
 * Two navigations, as in the Rapport layout:
 *
 *  - `SECTIONS` are the top pill nav — the places you actually work.
 *  - `UTILITY` lives in the slim left icon rail.
 *
 * Splitting them this way keeps the rail from being a second copy of the
 * pills, which would be noise.
 */
export const SECTIONS = [
  { href: "", label: "Overview", icon: LayoutDashboard },
  { href: "/revenue", label: "Revenue", icon: TrendingUp },
  { href: "/personal", label: "Personal", icon: Wallet },
  { href: "/clients", label: "Clients", icon: Building2 },
  { href: "/retainer", label: "Retainer Log", icon: CalendarCheck },
  { href: "/proposals", label: "Proposals", icon: Send },
] as const;

export const UTILITY = [
  { href: "/settings", label: "Settings", icon: Settings, external: false },
  { href: "/", label: "View website", icon: ExternalLink, external: true },
] as const;

/** Absolute path for a nav entry. */
export function pathFor(href: string): string {
  return href ? `${BASE}${href}` : BASE;
}

/** Overview matches only itself; every other section matches its subtree. */
export function isActive(pathname: string, href: string): boolean {
  const target = pathFor(href);
  return href === "" ? pathname === BASE : pathname.startsWith(target);
}
