import type { ReactNode } from "react";
import SiteNav from "./SiteNav";
import SiteFooter from "./SiteFooter";

/** Every page: nav, main, footer, motion lives in the root layout. */
export default function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteNav />
      <main className="flex-1 overflow-x-clip">{children}</main>
      <SiteFooter />
    </>
  );
}
