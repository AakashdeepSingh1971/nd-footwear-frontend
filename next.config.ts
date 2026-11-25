import type { NextConfig } from "next";

// The site is exported as static files (the `out` folder) so it can be hosted
// for free on Cloudflare Pages. Product data is loaded in the browser from the
// backend API, so new products and stock changes show up without a rebuild.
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
