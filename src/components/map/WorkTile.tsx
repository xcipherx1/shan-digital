import Image from "next/image";
import type { Work } from "@/config/agency";

/** A project's picture: its homepage, or a drawing of the result where there's no website to show. */
export default function WorkTile({ w, className = "", sizes = "(min-width: 1024px) 50vw, 100vw" }: { w: Work; className?: string; sizes?: string }) {
  if (w.image)
    return (
      <span className={`relative block overflow-hidden bg-surface ${className}`}>
        <Image src={w.image} alt={`${w.client} website homepage`} fill sizes={sizes} className="object-cover object-left-top" />
      </span>
    );

  if (w.jump)
    return (
      <span className={`night @container relative flex flex-col justify-center overflow-hidden bg-surface ${className}`} role="img" aria-label={`${w.client}: page ${w.jump.from} of Google to page ${w.jump.to}`}>
        <span className="flex flex-col px-[7cqw] font-display font-bold tracking-[-0.04em]" aria-hidden>
          <span className="text-[9cqw] leading-none line-through decoration-[0.06em]">Page {w.jump.from}</span>
          <span className="mt-[3cqw] text-[21cqw] leading-[0.9] text-lime">Page {w.jump.to}</span>
        </span>
      </span>
    );

  return (
    <span className={`lime @container relative flex flex-col justify-center overflow-hidden ${className}`} role="img" aria-label={`${w.client} on Instagram`}>
      <span className="px-[7cqw] font-display text-[8.2cqw] font-bold leading-none tracking-[-0.04em]" aria-hidden>
        {w.handle}
      </span>
      <span className="mt-[3cqw] px-[7cqw] text-[4cqw] font-semibold" aria-hidden>
        Social media, run by us
      </span>
    </span>
  );
}
