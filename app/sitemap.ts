export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const BASE_URL = "https://maryammiraei.ir";

const sitemap = (): MetadataRoute.Sitemap => [
  {
    url: BASE_URL,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  },
];

export default sitemap;
