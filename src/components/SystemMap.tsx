"use client";

import { useState } from "react";
const nodes = [
  { key: "gateway", title: "API gateway", code: "01 / ENTRY", detail: "Routes requests and establishes the identity and limits a service can trust.", x: 12, y: 126, w: 112 },
  { key: "service", title: "Core service", code: "02 / DOMAIN", detail: "Keeps business rules together and owns the decision to write state or publish an event.", x: 164, y: 126, w: 122 },
  { key: "cache", title: "Cache", code: "03 / READ", detail: "Speeds up repeat reads. The database, not the cache, remains the authority.", x: 324, y: 44, w: 108 },
  { key: "storage", title: "Database", code: "04 / WRITE", detail: "Transactions protect invariants before downstream systems see change.", x: 324, y: 126, w: 108 },
  { key: "events", title: "Event bus", code: "05 / ASYNC", detail: "Lets independent consumers react to committed changes without slowing the original request.", x: 324, y: 208, w: 108 },
] as const;
export function SystemMap() {
  const [selected, setSelected] = useState<(typeof nodes)[number]["key"]>("service");
  const focus = nodes.find(n => n.key === selected)!;
  return <section className="system-card" aria-label="Interactive system map">
    <div className="system-banner"><span><span className="signal-dot" /> SYSTEM MAP</span><span>01 / CONCEPTUAL</span></div>
    <div className="system-plot">
      <svg className="system-svg" viewBox="0 0 444 310" role="img" aria-label="Request flows from the API gateway to the core service, then to cache, database or event bus">
        <defs><pattern id="diagram-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" fill="none" stroke="currentColor" strokeOpacity=".11"/></pattern></defs>
        <rect width="444" height="310" fill="url(#diagram-grid)"/>
        <path className="diagram-lines" d="M124 153h40m122 0h38m-38 0h14V71h24m-38 82h14v82h24" fill="none"/>
        <circle className="diagram-pulse" cx="136" cy="153" r="3"/><circle className="diagram-pulse slower" cx="305" cy="153" r="3"/>
        {nodes.map(n => <g key={n.key} className={n.key === selected ? "diagram-node active" : "diagram-node"}>
          <rect x={n.x} y={n.y} width={n.w} height="54" rx="8"/>
          <text x={n.x+10} y={n.y+20} className="diagram-code">{n.code}</text>
          <text x={n.x+10} y={n.y+39}>{n.title}</text>
        </g>)}
      </svg>
      <span className="system-caption">REQUEST → STATE → SIGNAL</span>
    </div>
    <div className="system-controls" aria-label="Explore a node">{nodes.map(n => <button key={n.key} aria-pressed={selected === n.key} onClick={() => setSelected(n.key)}>{n.title}</button>)}</div>
    <p className="system-detail" aria-live="polite">{focus.detail}</p>
  </section>;
}
