import type { Metadata } from 'next';
import { experience, professionalImpact, profile } from '../../content/profile';
import styles from './experience.module.css';

import career from '../about/career.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/experience' },
  title: 'Experience',
  description: 'Ankit Raj’s professional experience building distributed Java and Spring Boot services for enterprise analytics at Blue Yonder.',
};

export default function ExperiencePage() {
  return (
    <div className={`wrap ${career.career}`}>
      <header className="route-hero">
        <p className="eyebrow">02 / Professional experience</p>
        <h1>Engineering enterprise analytics.</h1>
        <p className="muted">Backend systems and tooling that help users query data, keep their analytical context, and move between browser and spreadsheet workflows.</p>
      </header>
      <section className={`grid ${career.cards} ${styles.outcomes}`} aria-label="Selected professional outcomes">
        {professionalImpact.map(({ value, label, note }) => (
          <div className="panel" key={label}>
            <p className="eyebrow">{note}</p>
            <h2>{value}</h2>
            <p>{label}</p>
          </div>
        ))}
      </section>
      <section aria-labelledby="timeline">
        <div className="section-head">
          <p className="eyebrow">{profile.location}</p>
          <h2 id="timeline">{profile.employer}</h2>
        </div>
        <ol className={styles.timeline} aria-label="Career timeline">
          {experience.map((job) => (
            <li className={`panel ${styles.timelineItem}`} key={job.role}>
              <p className="eyebrow"><time dateTime={job.start}>{job.dates}</time></p>
              <h3>{job.role}</h3>
              <p><strong>{job.team}</strong></p>
              <p className="muted">{job.intro}</p>
              {job.contributions.map(({ title, detail }) => (
                <details className={styles.detail} key={title}><summary>{title}</summary><p className="muted">{detail}</p></details>
              ))}
              <ul className="tags" aria-label="Technology stack">
                {job.stack.map((tech) => <li className="tag" key={tech}>{tech}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
