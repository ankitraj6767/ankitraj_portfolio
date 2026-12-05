import type { Metadata } from 'next';
import Link from 'next/link';
import { codingProfiles, experience, profile } from '../../content/profile';
import PrintButton from './PrintButton';
import styles from './resume.module.css';

export const metadata: Metadata = {
  alternates: { canonical: '/resume' },
  title: 'Résumé',
  description: 'A print-friendly, public résumé for Ankit Raj, Software Engineer at Blue Yonder.',
};

const education = [
  { school: 'NIT Silchar', credential: 'B.Tech in Computer Science and Engineering · 8.37/10 CGPA', dates: 'Dec 2020 – Jul 2024' },
  { school: 'R.P.S. College (BSEB)', credential: 'Class XII · 81.6%', dates: 'Apr 2017 – Mar 2019' },
  { school: 'S.S.M. School (CBSE)', credential: 'Class X · 10/10 CGPA', dates: 'Jul 2007 – Jun 2017' },
];

const skills = [
  ['Languages', 'Java, C++, JavaScript, SQL, Python, HTML/CSS'],
  ['Backend and cloud', 'Spring Boot, Microservices, REST APIs, Kafka, Node.js, Express, Azure, Maven, Gradle'],
  ['Frontend', 'React, Redux, Next.js, Tailwind CSS, TypeScript'],
  ['Databases', 'MySQL, PostgreSQL, MongoDB, Snowflake'],
  ['Testing and delivery', 'JUnit 5, Mockito, WireMock, Playwright, Postman, Git, GitHub Actions, Docker'],
];

export default function ResumePage() {
  return (
    <div className={`wrap ${styles.resume}`}>
      <header className="route-hero">
        <p className="eyebrow">05 / Recruiter brief</p>
        <h1>{profile.name}</h1>
        <p>{profile.role} at {profile.employer} · {profile.location}</p>
        <p className="muted">I build distributed Java and Spring Boot services, improve API performance, and automate testing and delivery for data-heavy systems.</p>
        <div className={styles.actions}>
          <a className="button" href={`mailto:${profile.email}`}>Email Ankit</a>
          <a className="button secondary" href="/ankit-raj-resume.pdf" download="Ankit-Raj-Resume.pdf">Download PDF</a>
          <PrintButton />
        </div>
      </header>
      <article className={`panel ${styles.document}`} aria-label="Public résumé">
        <section aria-labelledby="contact">
          <h2 className="sr-only" id="contact">Contact</h2>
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
              <p className={styles.stack}><strong>Stack:</strong> {job.stack.join(", ")}</p>
            </div>
          ))}
        </section>
        <section aria-labelledby="independent-work">
          <h2 id="independent-work">Technical project</h2>
          <h3><Link href="/projects/shophub">ShopHub</Link> · Full-stack e-commerce platform</h3>
          <p>Built a MERN storefront with flash sales, product comparison, and role-based administration. Used JWT and bcrypt for authentication and password hashing, integrated Razorpay for checkout, and used Redux Toolkit and Cloudinary to manage storefront state and images.</p>
          <p className={styles.stack}><strong>Stack:</strong> React, Redux Toolkit, Node.js, Express, MongoDB, JWT, Razorpay</p>
        </section>
        <section aria-labelledby="capabilities">
          <h2 id="capabilities">Technical skills</h2>
          <ul className={styles.skills}>{skills.map(([label, tools])=> <li key={label}><strong>{label}:</strong> {tools}</li>)}</ul>
        </section>
        <section aria-labelledby="education">
          <h2 id="education">Education</h2>
          <ul className={styles.skills}>{education.map(({school, credential, dates})=>
            <li key={school}><strong>{school}</strong> · {credential} <span className={styles.meta}>({dates})</span></li>
          )}</ul>
        </section>
        <section aria-labelledby="programming">
          <h2 id="programming">Competitive programming</h2>
          <p>
            {codingProfiles.map((item, index) => <span key={item.platform}>{index > 0 && ' · '}<a href={item.href}>{item.platform}</a> {item.distinction}</span>)}
            {' · 1,700+ algorithm problems solved (résumé-reported)'}
          </p>
        </section>
      </article>
    </div>
  );
}
