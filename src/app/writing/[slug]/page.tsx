import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { articles, minutesToRead } from '../../../content/writing/articles';
import CopyCode from './CopyCode';

type Props = { params: Promise<{ slug: string }> };
type Block =
  | { kind: 'heading'; level: 2 | 3; id: string; text: string }
  | { kind: 'paragraph'; text: string }
  | { kind: 'list'; items: string[] }
  | { kind: 'code'; language: string; code: string };

function parse(markdown: string): Block[] {
  const out: Block[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let fence: { language: string; lines: string[] } | null = null;
  let headingCount = 0;
  const flush = () => {
    if (paragraph.length) out.push({kind: 'paragraph', text: paragraph.join(' ')});
    if (list.length) out.push({kind: 'list', items: list});
    paragraph = [];
    list = [];
  };

  for (const line of markdown.split(/\r?\n/)) {
    const fenceMatch = line.match(/^\x60{3}([\w+-]*)\s*$/);
    if (fence) {
      if (fenceMatch) {
        out.push({kind: 'code', language: fence.language, code: fence.lines.join('\n')});
        fence = null;
      } else fence.lines.push(line);
      continue;
    }
    const heading = line.match(/^(#{2,3})\s+(.*)$/);
    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    if (fenceMatch) { flush(); fence = {language: fenceMatch[1], lines: []}; }
    else if (heading) {
      flush();
      const title = heading[2].trim();
      const safeSlug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      out.push({kind: 'heading', level: heading[1].length === 2 ? 2 : 3, id: `${safeSlug || 'section'}-${++headingCount}`, text:title});
    } else if (bullet) {
      if (paragraph.length) flush();
      list.push(bullet[1]);
    } else if (!line.trim()) flush();
    else {
      if (list.length) flush();
      paragraph.push(line.trim());
    }
  }
  if (fence) out.push({kind: 'code', language: fence.language, code: fence.lines.join('\n')});
  flush();
  return out;
}

export function generateStaticParams() {
  return articles.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const article = articles.find((item) => item.slug === slug);
  return article ? {title: article.title, description: article.description, openGraph: {type:'article', publishedTime:article.publishedAt, tags:article.tags}} : {};
}

export default async function ArticlePage({params}: Props) {
  const {slug} = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();
  const blocks = parse(article.markdown);
  const headings = blocks.filter((block) => block.kind === 'heading');
  const related = articles.filter((entry) => entry.slug !== slug && entry.tags.some((tag) => article.tags.includes(tag))).slice(0, 3);
  return (
    <div className="wrap">
      <header className="route-hero">
        <p className="eyebrow">{article.category} · {minutesToRead(article.markdown)} min read</p>
        <h1>{article.title}</h1><p className="muted">{article.description}</p>
        <p><time dateTime={article.publishedAt}>{article.publishedAt}</time></p>
      </header>
      {headings.length > 0 && <nav className="panel" aria-label="On this page"><ul>{headings.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul></nav>}
      <article style={{maxWidth:'72ch'}}>
        {blocks.map((block, index) => {
          if (block.kind === 'heading') {const Heading = block.level === 2 ? 'h2' : 'h3'; return <Heading id={block.id} key={index}>{block.text}</Heading>;}
          if (block.kind === 'list') return <ul key={index}>{block.items.map((item, j) => <li key={j}>{item}</li>)}</ul>;
          if (block.kind === 'code') return <CopyCode key={index} code={block.code} language={block.language}/>;
          return <p key={index}>{block.text}</p>;
        })}
      </article>
      {related.length > 0 && <aside className="panel" aria-label="Related articles"><ul>{related.map((item) => <li key={item.slug}><Link href={`/writing/${item.slug}`}>{item.title}</Link></li>)}</ul></aside>}
    </div>
  );
}
