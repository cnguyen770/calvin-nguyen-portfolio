import type { MetadataRoute } from "next";

export const dynamic = "force-static";


const BASE_URL = "https://calvin-nguyen.vercel.app";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}
