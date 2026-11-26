import type { NextConfig } from "next";

// The site is exported as static files (the `out` folder) so it can be hosted
// for free on Cloudflare Pages. Each category and product gets its own page,
// made at build time from the backend (for Google); prices and stock on them
// are refreshed live in the browser. A product added after the last build is
// still shown, through the /product/?id= page, until the next build.
// NEXT_PUBLIC_SITE_URL is the website's own address (e.g. https://frontend-2f1.pages.dev),
// used in the sitemap and in links Google and WhatsApp previews read.
if (!process.env.NEXT_PUBLIC_SITE_URL) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL is not set. Add it to .env.local (local) or to the Cloudflare Pages project's environment variables."
  );
}
if (!process.env.NEXT_PUBLIC_API_URL) {
  throw new Error(
    "NEXT_PUBLIC_API_URL is not set. Add it to .env.local (local) or to the Cloudflare Pages project's environment variables."
  );
}

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
