import Premium from "@/components/motion/Premium";
import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

/** One variable family; its width axis does the work a second display face used to. */
const mona = Mona_Sans({
  variable: "--font-mona",
  axes: ["wdth"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Local SEO Agency UK · Websites, Google Maps & Ads | Shan Digital",
    template: "%s | Shan Digital",
  },
  description:
    "UK local SEO agency for trades and local businesses. Websites from £1,000, local SEO and Google Business Profile management from £299 a month (+ VAT). Rated 5.0 on Google.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    siteName: site.name,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phoneHref,
  priceRange: "££",
  image: `${site.url}/team/founder-b.webp`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.postcode,
    addressCountry: "GB",
  },
  areaServed: [
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "Netherlands" },
  ],
  hasMap: site.address.mapUrl,
  sameAs: site.social.filter((s) => s.href.startsWith("https://")).map((s) => s.href),
  founder: { "@type": "Person", name: "Syed Attique", jobTitle: "Founder" },
  employee: [{ "@type": "Person", name: "Syed Uzair", jobTitle: "Co-founder" }],
  knowsAbout: ["Local SEO", "Google Business Profile", "Google Ads", "Web design", "Social media management"],
};

/** Runs before first paint, so nobody sees the wrong theme flash. */
const themeScript = `(()=>{let t;try{t=localStorage.getItem("theme")}catch{}document.documentElement.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"})()`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${mona.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        <Premium />
        {children}
      </body>
    </html>
  );
}
