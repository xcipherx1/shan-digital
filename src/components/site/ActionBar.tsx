import { Phone, Radar } from "lucide-react";
import { site } from "@/config/site";

/** Phones only: call and the free check stay one tap away on every page. */
export default function ActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-ground/95 p-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a href={`tel:${site.phoneHref}`} className="flex items-center justify-center gap-2 rounded-xl border-2 border-fg py-3 text-lg font-bold">
        <Phone className="size-5" strokeWidth={2.4} /> Call us
      </a>
      <a href="#audit" className="flex items-center justify-center gap-2 rounded-xl bg-btn py-3 text-lg font-bold text-btn-ink">
        <Radar className="size-5" strokeWidth={2.4} /> Free check
      </a>
    </div>
  );
}
