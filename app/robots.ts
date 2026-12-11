import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Export statique : le fichier est figé au build.
export const dynamic = "force-static";

// Généré au build en `robots.txt`.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
