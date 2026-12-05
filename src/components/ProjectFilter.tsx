'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Project } from '../content/projects';
import styles from '../app/projects/projects.module.css';

export function ProjectFilter({ items }: { items: readonly Project[] }) {
  const categories = ['All', ...new Set(items.map(item => item.category))];
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = items.filter(item => (category === 'All' || item.category === category) &&
    terms.every(term => [item.name, item.description, item.category, ...item.tags].join(' ').toLowerCase().includes(term)));

  return (
    <>
      <div className={styles.controls}>
        <div className={styles.chips} role="group" aria-label="Filter project category">
          {categories.map(name => (
            <button key={name} type="button" aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>
          ))}
        </div>
        <label htmlFor="projects-search">Search projects
          <input id="projects-search" type="search" placeholder="Try Spring Boot or Flutter" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </div>
      <p className={styles.resultCount} role="status">{matches.length} {matches.length === 1 ? 'project' : 'projects'} found</p>
      {matches.length ? (
        <div className={styles.collection}>
          {matches.map(item => (
            <article key={item.slug} className={`panel ${styles.card}`}>
              <div className={styles.cardArt} aria-hidden="true">
                <span>BUILD FILE // {item.index}</span>
                <svg viewBox="0 0 320 105" width="100%" height="105">
                  <path d="M20 53h46m26 0h47m42 0h47m26 0h46M160 26v12m0 30v12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 5"/>
                  <circle cx="20" cy="53" r="3" fill="currentColor"/><circle cx="300" cy="53" r="3" fill="currentColor"/>
                  <rect x="66" y="40" width="26" height="26" rx="5" fill="none" stroke="currentColor" />
                  <rect x="139" y="32" width="42" height="42" rx="7" fill="none" stroke="currentColor" />
                  <rect x="228" y="40" width="26" height="26" rx="5" fill="none" stroke="currentColor" />
                  <path d="M154 53h12m-6-6v12" stroke="currentColor" strokeWidth="1.5"/>
                </svg>
                <span>{item.category.toUpperCase()}</span>
              </div>
              <div className={styles.cardCopy}>
                <p className="eyebrow">{item.status}</p>
                <h2>{item.name}</h2>
                <p className="muted">{item.description}</p>
                <ul className="tags" aria-label="Technologies">{item.tags.slice(0,4).map(label => <li key={label} className="tag">{label}</li>)}</ul>
                <Link className="text-link" href={`/projects/${item.slug}`} aria-label={`Read case study: ${item.name}`}>Read case study <span aria-hidden="true">↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      ) : <div className={`panel ${styles.empty}`}><p>No projects match those filters.</p><button type="button" className="button secondary" onClick={() => {setQuery('');setCategory('All');}}>Reset filters</button></div>}
    </>
  );
}
