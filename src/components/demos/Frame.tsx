import type { ReactNode } from "react";

/** Shared frame for the service-page demos: same panel, same honest caption. */
export default function Frame({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <figure className="mx-auto w-full max-w-[560px]">
      <div className="rounded-3xl bg-surface p-4 md:p-6">{children}</div>
      <figcaption className="mt-4 font-medium">{caption}</figcaption>
    </figure>
  );
}

export const seg = (on: boolean) =>
  `cursor-pointer rounded-xl border-2 px-3.5 py-2 font-semibold transition-colors duration-150 ${on ? "border-fg bg-fg text-ground" : "border-line hover:border-fg"}`;
