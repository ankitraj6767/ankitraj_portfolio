import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, repoUrl } from '../../../content/projects';
import styles from '../projects.module.css';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map(({slug}) => ({slug})); }
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) return { title: 'Project not found' };
  return { title: project.name + ' case study', description: project.description, alternates: { canonical: '/projects/' + slug } };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const item = projects.find(project => project.slug === slug);
  if (!item) notFound();
  const next = projects[(projects.indexOf(item) + 1) % projects.length];
  return (
    <article className="wrap">
      <header className={`route-hero ${styles.hero}`}>
        <nav aria-label="Breadcrumb"><Link className="text-link" href="/projects">All projects</Link><span aria-hidden="true"> / </span><span>{item.name}</span></nav>
        <p className="eyebrow">Case file {item.index} / {item.category}</p>
        <h1>{item.name}</h1>
        <p>{item.description}</p>
        <ul className="tags" aria-label="Technologies">{item.tags.map(label => <li className="tag" key={label}>{label}</li>)}</ul>
        <a className="button secondary" href={repoUrl(item)}>Public repository <span aria-hidden="true">↗</span></a>
      </header>

      <div className={styles.caseGrid}>
        <section className={`panel ${styles.casePanel}`} aria-labelledby="problem"><p className="eyebrow">01 / Product problem</p><h2 id="problem">{item.label}</h2><p>{item.problem}</p><h3>Who it serves</h3><p>{item.audience}</p></section>
        <section className={`panel ${styles.casePanel}`} aria-labelledby="scope"><p className="eyebrow">02 / Current state</p><h2 id="scope">{item.status}</h2><p>{item.scope}</p><p className="muted">{item.boundary}</p></section>
      </div>

      <section className={`panel ${styles.casePanel} ${styles.flowPanel}`} aria-labelledby="flow">
        <p className="eyebrow">03 / System walkthrough</p><h2 id="flow">Follow the data.</h2>
        <p className="muted">Conceptual view of the documented components, not a live system or a trace.</p>
        <ol className={styles.flow}>{item.flow.map((step, index) => <li key={step}><span aria-hidden="true">{String(index + 1).padStart(2,'0')}</span>{step}</li>)}</ol>
        <div className={styles.decisions}>{item.decisions.map(({title,detail}) => <details key={title}><summary>{title}</summary><p>{detail}</p></details>)}</div>
      </section>

      <div className={styles.caseGrid}>
        <section className={`panel ${styles.casePanel}`} aria-labelledby="evidence"><p className="eyebrow">04 / Verification</p><h2 id="evidence">Public evidence.</h2><p>{item.validation}</p><ul className={styles.sourceList}>{item.evidence.map(source => <li key={source.path}><a className="text-link" href={repoUrl(item) + '/blob/main/' + source.path}>{source.label} <span aria-hidden="true">↗</span></a></li>)}</ul></section>
        <section className={`panel ${styles.casePanel}`} aria-labelledby="next"><p className="eyebrow">05 / Next engineering step</p><h2 id="next">What I’d test next.</h2><p>{item.next}</p><Link className="text-link" href={`/projects/${next.slug}`}>Next case: {next.name} <span aria-hidden="true">→</span></Link></section>
      </div>
    </article>
  );
}
