import type { Metadata } from "next";
import SiteShell from "@/components/site/SiteShell";
import Section from "@/components/site/Section";
import VelocityText from "@/components/home/VelocityText";
import { AuditBand, PageHero, ReviewGrid, WorkCards } from "@/components/site/blocks";
import { rating, reviews, work } from "@/config/agency";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Our Reviews · Rated 5.0 on Google",
  description: "Every Google review of Shan Digital Marketing, word for word. Rated 5.0 from 8 reviews.",
  alternates: { canonical: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <SiteShell>
      <PageHero
        crumbs={[{ name: "Reviews", href: "/reviews" }]}
        query="shan digital marketing reviews"
        title={`Shan Digital reviews: ${rating.score} on Google`}
        answer={
          <p>
            Shan Digital Marketing is rated {rating.score} from {rating.count} Google reviews. Every written review is below, word for word, as it appears on
            our{" "}
            <a href={site.address.mapUrl} target="_blank" rel="noopener" className="font-semibold underline decoration-2 underline-offset-4">
              Google Business Profile
            </a>
            .
          </p>
        }
      />
      <Section title="In their words">
        <ReviewGrid items={reviews} />
      </Section>
      <VelocityText />
      <Section title="What clients mention most" more={{ href: "/work", label: "All case studies" }}>
        <WorkCards items={work.slice(0, 2)} />
      </Section>
      <AuditBand />
    </SiteShell>
  );
}
