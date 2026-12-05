'use client';

import { useState } from 'react';
import type { PublicRepo } from './data';
import styles from './github.module.css';

const dateFormat = new Intl.DateTimeFormat('en-GB', { dateStyle:'medium', timeZone:'UTC' });

export function RepoList({ repos }: { repos: readonly PublicRepo[] }) {
  const [search,setSearch] = useState('');
  const [language,setLanguage] = useState('');
  const [showForks,setShowForks] = useState(false);
  const languages = [...new Set(repos.flatMap(repo => repo.language ? [repo.language] : []))].sort();
  const query = search.trim().toLowerCase();
  const filtered = repos.filter(repo => (showForks || !repo.fork) && (!language || repo.language===language)
    && [repo.name,repo.description,repo.language].join(' ').toLowerCase().includes(query));
  return (
    <>
      <div className={styles.filters}>
        <label htmlFor="repo-search">Search repository <input type="search" id="repo-search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Name or keyword" /></label>
        <label htmlFor="repo-language">Language <select id="repo-language" value={language} onChange={event => setLanguage(event.target.value)}><option value="">Any language</option>{languages.map(name => <option value={name} key={name}>{name}</option>)}</select></label>
        <label className={styles.checkbox}><input type="checkbox" checked={showForks} onChange={event => setShowForks(event.target.checked)} /> Include forks</label>
      </div>
      <p role="status" className="muted">{filtered.length} {filtered.length === 1 ? 'repository' : 'repositories'} match{filtered.length === 1 ? 'es' : ''}.</p>
      <ul className={styles.repositories}>
        {filtered.slice(0,18).map(repo => <li className={`panel ${styles.box}`} key={repo.name}>
          <a className="text-link" href={repo.url}>{repo.name} <span aria-hidden="true">↗</span></a>
          {repo.description && <p>{repo.description}</p>}
          <p className="muted">{repo.language ?? 'Language not reported'} · {repo.stars} {repo.stars === 1 ? 'star' : 'stars'} · {repo.forks} {repo.forks === 1 ? 'fork' : 'forks'}<br />Pushed <time dateTime={repo.updatedAt}>{dateFormat.format(new Date(repo.updatedAt))}</time>{repo.fork ? ' · Fork' : ''}</p>
        </li>)}
      </ul>
      {!filtered.length && <p>No repositories match those filters.</p>}
      {filtered.length > 18 && <p className="muted">Showing 18 of {filtered.length}. Narrow the filters or view the full profile on GitHub.</p>}
    </>
  );
}
