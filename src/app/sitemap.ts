import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Built into out/sitemap.xml by the static export.
export const dynamic = "force-static";

/** Every public page. Add a path here when a new page ships. */
const paths = ["/", "/contact/", "/privacy/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
