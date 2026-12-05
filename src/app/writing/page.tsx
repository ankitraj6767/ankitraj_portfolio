import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { articles, minutesToRead } from '../../content/writing/articles';

export const metadata: Metadata = {
  title: 'Engineering Journal',
  description: 'Reviewed notes on backend systems, design and practical engineering.',
};

export default function WritingPage() {
  if (!articles.length) notFound();
  return (
    <div className="wrap">
      <header className="route-hero"><p className="eyebrow">ENGINEERING JOURNAL</p><h1>Engineering notes.</h1></header>
      <div className="grid">{articles.map((article) => (
        <article className="panel" key={article.slug}>
          <p className="eyebrow">{article.category} · {minutesToRead(article.markdown)} min read</p>
          <h2><Link className="text-link" href={`/writing/${article.slug}`}>{article.title}</Link></h2>
          <p className="muted">{article.description}</p>
        </article>
      ))}</div>
    </div>
  );
}
