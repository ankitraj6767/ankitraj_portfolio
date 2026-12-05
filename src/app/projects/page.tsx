import type { Metadata } from 'next';
import { ProjectFilter } from '../../components/ProjectFilter';
import { projects } from '../../content/projects';
import styles from './projects.module.css';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Explore Ankit Raj’s engineering case studies in social systems, marketplaces, fintech, and education.',
  alternates: { canonical: '/projects' },
};

export default function ProjectsPage() {
  return (
    <div className="wrap">
      <header className={`route-hero ${styles.hero}`}>
        <p className="eyebrow">The build archive</p>
        <h1>Products, from the inside.</h1>
        <p>Seven systems, from social feeds to school operations. Each case study separates decisions backed by public code from what still needs verification.</p>
      </header>
      <ProjectFilter items={projects} />
    </div>
  );
}
