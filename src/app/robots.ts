import { MetadataRoute } from "next";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = PERSONAL_INFO.siteUrl;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
