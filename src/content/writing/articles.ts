export type Article = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  tags: string[];
  /** Reviewed Markdown only. Draft working files are never imported or scanned. */
  markdown: string;
};

export const articles: readonly Article[] = [];

export function minutesToRead(markdown: string): number {
  return Math.max(1, Math.ceil(markdown.trim().split(/\s+/).length / 220));
}
