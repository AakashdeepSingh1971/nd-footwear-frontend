import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/urls";

// robots.txt: let search engines in, keep them out of personal pages, point them at the sitemap.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/cart/", "/account/", "/login/"] },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
