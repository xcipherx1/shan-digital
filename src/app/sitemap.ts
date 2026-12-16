import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { work } from "@/config/agency";
import { sectors } from "@/config/sectors";
import { services } from "@/config/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/sectors",
    ...sectors.map((s) => `/sectors/${s.slug}`),
    "/work",
    ...work.map((w) => `/work/${w.slug}`),
    "/pricing",
    "/reviews",
    "/about",
    "/contact",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
