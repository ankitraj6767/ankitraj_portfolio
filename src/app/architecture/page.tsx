import type { Metadata } from 'next';
import Link from 'next/link';
import ArchitectureExplorer from './ArchitectureExplorer';

export const metadata: Metadata = {
  alternates: { canonical: "/architecture" },
  title: 'Inside the Architecture',
  description: 'Explore the decisions behind order processing, transaction boundaries, event delivery and offline sync.',
};

export default function ArchitecturePage() {
  return (
    <div className="wrap">
      <header className="route-hero">
        <p className="eyebrow">SYSTEM DESIGN / INTERACTIVE NOTES</p>
        <h1>Inside the Architecture.</h1>
        <p className="muted">Follow a request from the first click to the last durable write. Then look at what happens when a dependency fails.</p>
      </header>
      <ArchitectureExplorer />
      <p style={{padding: '2rem 0'}}><Link className="text-link" href="/lab">Continue to the Developer Lab →</Link></p>
    </div>
  );
}
