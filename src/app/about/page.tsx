import type { Metadata } from 'next';
import Link from 'next/link';
import { philosophy, profile } from '../../content/profile';

import career from './career.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/about' },
  title: 'About',
  description: 'Meet Ankit Raj, a backend-first software engineer and product builder based in Hyderabad.',
};

export default function AboutPage() {
  return (
    <div className={`wrap ${career.career}`}>
      <header className="route-hero">
        <p className="eyebrow">01 / The engineer</p>
        <h1>I like knowing how things work.</h1>
        <p className="muted">From the first API contract to the last deployment check, I enjoy designing the pieces that make a product hold together.</p>
      </header>
      <section className={`grid ${career.cards}`} aria-labelledby="journey">
        <article className="panel">
          <h2 id="journey">From fundamentals to production</h2>
          <p>I studied computer science at {profile.university}, graduating in {profile.graduation}. Algorithmic problem-solving taught me to break complex problems into parts I can reason about and test.</p>
          <p>At {profile.employer}, I apply that thinking to enterprise analytics: designing service APIs, working on distributed backend behaviour, and supporting the systems after code ships.</p>
        </article>
        <article className="panel">
          <h2>Building beyond my day job</h2>
          <p>Independent products give me room to work across a wider set of decisions: modelling data, building web and mobile interfaces, choosing how they communicate, and testing the full experience.</p>
          <p>Outside engineering, I enjoy reading and follow cricket and badminton.</p>
          <Link className="text-link" href="/projects">Explore my projects →</Link>
        </article>
      </section>
      <section aria-labelledby="principles">
        <div className="section-head">
          <p className="eyebrow">How I work</p>
          <h2 id="principles">Engineering principles</h2>
        </div>
        <div className={`grid ${career.cards}`}>
          {philosophy.map((item, i) => (
            <article className="panel" key={item.title}>
              <p className="eyebrow">{String(i + 1).padStart(2, '0')}</p>
              <h3>{item.title}</h3>
              <p className="muted">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
