export const dynamic = "force-static";
import type { MetadataRoute } from "next";

const robots = (): MetadataRoute.Robots => ({
  rules: {
    userAgent: "*",
    allow: "/",
  },
  sitemap: "https://maryammiraei.ir/sitemap.xml",
});

export default robots;
