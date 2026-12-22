import type { MetadataRoute } from "next";
import { categories, courses, resources } from "@/lib/data";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/categories",
    "/resources",
    "/courses",
    ...categories.map(({ slug }) => `/categories/${slug}`),
    ...resources.map(({ slug }) => `/resources/${slug}`),
    ...courses.map(({ slug }) => `/courses/${slug}`),
  ].map((path) => ({ url: absoluteUrl(path) }));
}
