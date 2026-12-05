import type { Metadata } from 'next';
import { codingProfiles, codingTopics, profile } from '../../content/profile';

import career from '../about/career.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/achievements' },
  title: 'Achievements',
  description: 'Ankit Raj’s competitive programming profiles, algorithm practice, and academic background.',
};

export default function AchievementsPage() {
  return (
    <div className={`wrap ${career.career}`}>
      <header className="route-hero">
        <p className="eyebrow">04 / Competitive programming</p>
        <h1>Practice in problem solving.</h1>
        <p className="muted">Competitive programming is how I stay sharp at turning constraints into algorithms and checking that the solution holds at the edges.</p>
      </header>
      <section className={`grid ${career.cards}`} aria-label="Programming and academic achievements">
        {codingProfiles.map((item) => (
          <article className="panel" key={item.platform}>
            <p className="eyebrow">{item.platform} · Public profile</p>
            <h2>{item.distinction}</h2>
            <p className="muted">{item.evidence}</p>
            <a className="text-link" href={item.href}>View {item.platform} profile ↗</a>
          </article>
        ))}
        <article className="panel">
          <p className="eyebrow">Algorithm practice · Résumé</p>
          <h2>1,700+ problems solved</h2>
          <p className="muted">Across coding practice and competitive programming. This is a résumé-reported aggregate, not a live platform count.</p>
        </article>
        <article className="panel">
          <p className="eyebrow">Computer science · Résumé</p>
          <h2>{profile.cgpa} CGPA</h2>
          <p className="muted">{profile.degree}, {profile.university}, {profile.graduation}.</p>
        </article>
      </section>
      <section aria-labelledby="topics">
        <div className="section-head">
          <p className="eyebrow">Practice areas</p>
          <h2 id="topics">Algorithms and data structures</h2>
        </div>
        <ul className="tags">
          {codingTopics.map((topic) => <li className="tag" key={topic}>{topic}</li>)}
        </ul>
      </section>
    </div>
  );
}
