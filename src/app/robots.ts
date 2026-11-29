import type { MetadataRoute } from "next";
import { URL_SITIO } from "@/configuracion/sitio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${URL_SITIO}/sitemap.xml`,
  };
}
