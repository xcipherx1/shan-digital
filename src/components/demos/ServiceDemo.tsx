import RankBoard from "@/components/map/RankBoard";
import AdsDemo from "./AdsDemo";
import BuildDemo from "./BuildDemo";
import GbpDemo from "./GbpDemo";
import SocialDemo from "./SocialDemo";
import WebDemo from "./WebDemo";

/** Each service page gets the demo that shows its own job. */
export default function ServiceDemo({ slug }: { slug: string }) {
  switch (slug) {
    case "google-ads":
      return <AdsDemo />;
    case "google-business-profile":
      return <GbpDemo />;
    case "web-design":
      return <WebDemo />;
    case "social-media":
      return <SocialDemo />;
    case "custom-development":
      return <BuildDemo />;
    default:
      return <RankBoard seed={slug.length} className="mx-auto max-w-[560px]" />;
  }
}
