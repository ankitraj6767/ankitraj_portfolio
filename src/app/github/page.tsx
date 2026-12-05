import type { Metadata } from 'next';
import Link from 'next/link';
import { projects, repoUrl } from '../../content/projects';
import { githubDashboard } from './data';
import { RepoList } from './RepoList';
import styles from './github.module.css';

export const metadata: Metadata = {
  title:'GitHub activity',
  description:'Explore public software repositories and the languages behind Ankit Raj’s engineering projects.',
  alternates:{canonical:'/github'},
};
export const revalidate = 3600;

export default async function GitHubPage() {
  const { publicCount, repos } = await githubDashboard();
  const counts = new Map<string, number>();
  for (const repo of repos ?? []) if (repo.language && !repo.fork) counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
  const languages = [...counts.entries()].sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0,6);
  return (
    <div className="wrap">
      <header className={`route-hero ${styles.hero}`}>
        <p className="eyebrow">Engineering activity / GitHub</p>
        <h1>Public work. Real history.</h1>
        <p>Browse the public repositories behind the case studies. Numbers and recent pushes come from GitHub, not a simulated activity feed.</p>
        <a className="button secondary" href="https://github.com/ankitraj6767">Open GitHub profile <span aria-hidden="true">↗</span></a>
      </header>

      <div className={styles.summary}>
        <section className={`panel ${styles.box}`} aria-labelledby="repo-count">
          <h2 id="repo-count">Public repositories</h2>
          {publicCount !== null ? <p className={styles.metric}>{publicCount.toLocaleString('en-US')}</p> : <p>GitHub’s count is temporarily unavailable.</p>}
        </section>
        <section className={`panel ${styles.box}`} aria-labelledby="repo-lang">
          <h2 id="repo-lang">Languages in recent work</h2>
          {languages.length ? <ul className={styles.languages}>{languages.map(([name,count]) => <li key={name}><span>{name}</span><strong>{count}</strong></li>)}</ul> : <p>Language data is currently unavailable.</p>}
          {languages.length > 0 && <p className="muted">Counts by primary language among the recent public repositories sampled, excluding forks.</p>}
        </section>
      </div>

      <section className={styles.section} aria-labelledby="featured-code">
        <div className="section-head"><p className="eyebrow">Source-backed case studies</p><h2 id="featured-code">Featured repositories.</h2></div>
        <ul className={styles.repositories}>{projects.map(project => <li key={project.slug} className={`panel ${styles.box}`}>
          <strong>{project.name}</strong><p className="muted">{project.category}</p>
          <div className={styles.links}><Link className="text-link" href={'/projects/' + project.slug}>Case study</Link><a className="text-link" href={repoUrl(project)}>Source <span aria-hidden="true">↗</span></a></div>
        </li>)}</ul>
      </section>

      <section className={styles.section} aria-labelledby="recent-code">
        <div className="section-head"><p className="eyebrow">Updated by GitHub</p><h2 id="recent-code">Recent public pushes.</h2></div>
        {repos?.length ? <><p className="muted">Cached from GitHub for up to one hour. This is a list of repository pushes, not a count of personal contributions.</p><RepoList repos={repos}/></>
          : <div className={`panel ${styles.box}`}><p>{repos ? 'GitHub returned no recent public repositories.' : 'GitHub activity is temporarily unavailable. The source links above remain available.'}</p><a className="text-link" href="https://github.com/ankitraj6767?tab=repositories">Browse repositories on GitHub <span aria-hidden="true">↗</span></a></div>}
      </section>
    </div>
  );
}
