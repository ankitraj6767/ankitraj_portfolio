import type {MetadataRoute} from "next";
import {getSiteUrl} from "@/lib/site";
export default function robots(): MetadataRoute.Robots {
  const publicLaunch = !!process.env.PORTFOLIO_SITE_URL && process.env.VERCEL_ENV === "production";
  return { rules: {userAgent:"*", ...(publicLaunch? {allow:"/"} : {disallow:"/"})}, ...(publicLaunch ? {sitemap:new URL("/sitemap.xml",getSiteUrl()).href} : {}) };
}
