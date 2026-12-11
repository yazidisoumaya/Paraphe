import type { MetadataRoute } from "next";
import { CONTENT_LAST_MODIFIED, SITE_URL } from "@/lib/site";

// Export statique : le fichier est figé au build.
export const dynamic = "force-static";

// Généré au build en `sitemap.xml`. Les mentions légales et la 404 ne sont pas indexées.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE_URL}/`, lastModified: CONTENT_LAST_MODIFIED }];
}
