import type { MetadataRoute } from "next"

// Pre-launch: ask all crawlers to stay away. Remove (and drop the noindex
// settings in app/layout.tsx and next.config.mjs) when the site goes public.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: "/" }],
  }
}
