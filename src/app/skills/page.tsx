import type { Metadata } from 'next';
import Link from 'next/link';
import { skillGroups } from '../../content/profile';

import career from '../about/career.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/skills' },
  title: 'Technical Skills',
  description: 'Backend, distributed systems, web, mobile, cloud delivery, and testing skills grounded in Ankit Raj’s work.',
};

export default function SkillsPage() {
  return (
    <div className={`wrap ${career.career}`}>
      <header className="route-hero">
        <p className="eyebrow">03 / Technical skills</p>
        <h1>Tools are useful in context.</h1>
        <p className="muted">The capabilities below are grouped by the work they support. Each points to the professional experience, project, or practice behind it.</p>
      </header>
      <section className={`grid ${career.cards}`} aria-label="Technical skills">
        {skillGroups.map((group) => (
          <article className="panel" key={group.title}>
            <p className="eyebrow">{group.context}</p>
            <h2>{group.title}</h2>
            <p className="muted">{group.detail}</p>
            <ul className="tags" aria-label="Tools and concepts">
              {group.tools.map((tech) => <li className="tag" key={tech}>{tech}</li>)}
            </ul>
            <Link href={group.href} className="text-link">{group.link} →</Link>
          </article>
        ))}
      </section>
    </div>
  );
}
