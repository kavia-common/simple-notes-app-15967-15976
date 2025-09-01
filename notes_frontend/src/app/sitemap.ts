import type { MetadataRoute } from "next";

export const dynamic = "error";
export const revalidate = false;

// PUBLIC_INTERFACE
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "http://localhost:3000/",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
