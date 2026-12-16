import Link from "next/link";
import type { ReactNode } from "react";
import Split from "@/components/motion/Split";

/** Shared class strings, so every page is built to the same measure. */
export const wrap = "mx-auto max-w-[1440px] px-5 md:px-10";
export const h2 = "font-display text-[clamp(2.25rem,5vw,4.75rem)] font-bold leading-[1] tracking-[-0.035em] text-balance";
export const link = "font-semibold underline decoration-2 underline-offset-4";
export const btn =
  "inline-flex items-center justify-center rounded-xl bg-btn px-7 py-4 text-lg font-semibold text-btn-ink transition-colors duration-200 hover:bg-btn-hover";

type Props = {
  id?: string;
  title: string;
  lede?: string;
  more?: { href: string; label: string };
  tone?: "surface" | "night";
  children: ReactNode;
};

export default function Section({ id, title, lede, more, tone, children }: Props) {
  return (
    <section id={id} className={`scroll-mt-20 py-24 md:py-36 ${{ surface: "bg-surface", night: "night" }[tone as string] ?? "bg-ground"}`}>
      <div className={wrap}>
        <header className="flex flex-wrap items-end justify-between gap-8">
          <div className="max-w-[980px]">
            <Split text={title} className={h2} />
            {lede && (
              <p data-fade className="mt-6 max-w-[58ch] text-lg leading-relaxed md:text-xl">
                {lede}
              </p>
            )}
          </div>
          {more && (
            <Link href={more.href} className={link}>
              {more.label}
            </Link>
          )}
        </header>
        <div className="mt-12 md:mt-16">{children}</div>
      </div>
    </section>
  );
}
