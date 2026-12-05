import type {MetadataRoute} from "next";
import {getSiteUrl,navigation} from "@/lib/site";
import {projects} from "@/content/projects";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  return [...navigation.map(([,path])=>path),...projects.map(p=>"/projects/"+p.slug)].map(path=>({url:new URL(path,base).href}));
}
