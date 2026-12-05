import type { Metadata } from 'next';
import Link from 'next/link';
import Simulators from './Simulators';

export const metadata: Metadata = {
  alternates: { canonical: "/lab" },
  title: 'Developer Lab',
  description: 'Explore LRU eviction and token-bucket rate limiting in two hands-on simulators.',
};

export default function LabPage() {
  return (
    <div className="wrap">
      <header className="route-hero">
        <p className="eyebrow">DEVELOPER LAB / 02 EXPERIMENTS</p>
        <h1>Make the invisible visible.</h1>
        <p className="muted">Two small experiments that turn backend behavior into something you can inspect, change and understand. Everything runs locally in this page.</p>
      </header>
      <Simulators />
      <p style={{padding: '2rem 0'}}><Link className="text-link" href="/architecture">Explore the system design flows →</Link></p>
    </div>
  );
}
