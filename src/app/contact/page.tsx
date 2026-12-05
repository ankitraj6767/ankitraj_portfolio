import type { Metadata } from 'next';
import Link from 'next/link';
import { profile } from '../../content/profile';

import career from '../about/career.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/contact' },
  title: 'Contact',
  description: 'Contact Ankit Raj about software engineering, open source, or technical collaboration.',
};

const subject = encodeURIComponent('Software engineering inquiry · Ankit Raj');

export default function ContactPage() {
  return (
    <div className={`wrap ${career.career}`}>
      <header className="route-hero">
        <p className="eyebrow">06 / Contact</p>
        <h1>Let’s build something meaningful.</h1>
        <p className="muted">I welcome conversations about software engineering, technical collaboration, and open-source work.</p>
      </header>
      <section className={`grid ${career.cards}`} aria-label="Contact options">
        <article className="panel">
          <p className="eyebrow">01 / Direct</p>
          <h2>Email</h2>
          <p className="muted">Tell me what you’re working on, the problem you’d like to solve, and how I can help.</p>
          <a className="button" href={`mailto:${profile.email}?subject=${subject}`}>{profile.email}</a>
        </article>
        <article className="panel">
          <p className="eyebrow">02 / Elsewhere</p>
          <h2>Find me online</h2>
          <p><a className="text-link" href={profile.linkedin}>Connect on LinkedIn ↗</a></p>
          <p><a className="text-link" href={profile.github}>Explore GitHub ↗</a></p>
          <p><Link className="text-link" href="/resume">Read the online résumé →</Link></p>
        </article>
      </section>
    </div>
  );
}
