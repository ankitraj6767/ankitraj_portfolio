import type { Metadata } from 'next';
import Link from 'next/link';
import { codingProfiles, experience, professionalImpact, profile } from '../../content/profile';
import { projects } from '../../content/projects';
import PrintButton from './PrintButton';
import styles from './resume.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/resume' },
  title: 'Résumé',
  description: 'A print-friendly, public résumé for Ankit Raj, Software Engineer at Blue Yonder.',
};

const selectedProjects = projects.filter((project) => ['nexora', 'novamart', 'shophub'].includes(project.slug));

export default function ResumePage() {
  return (
    <div className={`wrap ${styles.resume}`}>
      <header className="route-hero">
        <p className="eyebrow">05 / Recruiter brief</p>
        <h1>{profile.name}</h1>
        <p>{profile.role} at {profile.employer} · {profile.location}</p>
        <p className="muted">{profile.summary}</p>
        <div className={styles.actions}>
          <a className="button" href={`mailto:${profile.email}`}>Email Ankit</a>
          <PrintButton />
        </div>
      </header>
      <article className={`panel ${styles.document}`} aria-label="Public résumé">
        <section aria-labelledby="contact">
          <h2 id="contact">Contact</h2>
          <ul className={styles.inline}>
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a href={profile.github}>GitHub</a></li>
            <li><a href={profile.linkedin}>LinkedIn</a></li>
          </ul>
        </section>
        <section aria-labelledby="work">
          <h2 id="work">Professional experience</h2>
          {experience.map((job) => (
            <div key={job.role}>
              <h3>{job.role} · {profile.employer}</h3>
              <p className={styles.meta}>{job.dates} · {job.team}</p>
              <ul>
                {job.contributions.map(({ title, detail }) => <li key={title}><strong>{title}:</strong> {detail}</li>)}
              </ul>
            </div>
          ))}
        </section>
        <section aria-labelledby="outcomes">
          <h2 id="outcomes">Selected outcomes</h2>
          <ul>
            {professionalImpact.map((item) => <li key={item.label}><strong>{item.value}</strong> {item.label.toLowerCase()} (résumé-reported).</li>)}
          </ul>
        </section>
        <section aria-labelledby="capabilities">
          <h2 id="capabilities">Core skills</h2>
          <p>Java 21, Spring Boot, REST/OpenAPI, MongoDB, Kafka, Redis, Caffeine, Azure, Apache POI, JUnit 5, Mockito, WireMock, Playwright, React, Next.js, TypeScript, and Flutter.</p>
        </section>
        <section aria-labelledby="education">
          <h2 id="education">Education</h2>
          <p><strong>{profile.university}</strong><br />{profile.degree} · {profile.graduation} · {profile.cgpa} CGPA</p>
        </section>
        <section aria-labelledby="programming">
          <h2 id="programming">Competitive programming</h2>
          <ul>
            {codingProfiles.map((item) => <li key={item.platform}><a href={item.href}>{item.platform}</a>: {item.distinction}.</li>)}
          </ul>
        </section>
        <section aria-labelledby="independent-work">
          <h2 id="independent-work">Independent work</h2>
          <ul>{selectedProjects.map((project) => (<li key={project.slug}><Link href={`/projects/${project.slug}`}><strong>{project.name}</strong></Link>: {project.label}.</li>))}</ul>
          <Link className="text-link" href="/projects">View project case studies →</Link>
        </section>
      </article>
    </div>
  );
}
