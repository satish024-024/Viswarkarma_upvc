import type { MetadataRoute } from "next";

const siteUrl = "https://viswakarma-upvc.vercel.app";

const routes = [
  "",
  "/about",
  "/upvc",
  "/upvc/windows",
  "/upvc/doors",
  "/upvc/configurator",
  "/aluminium",
  "/aluminium/windows",
  "/aluminium/doors",
  "/aluminium/configurator",
  "/mesh/mosquito-mesh",
  "/glass-railing",
  "/elevation-work",
  "/projects",
  "/testimonials",
  "/faq",
  "/service-areas",
  "/quote",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
