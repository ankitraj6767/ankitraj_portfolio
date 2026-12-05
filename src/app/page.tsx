import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { SystemMap } from "@/components/SystemMap";
import { getSiteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const featured = [
  { name:"Nexora", slug:"nexora", tag:"SOCIAL PLATFORM", description:"A modular social platform with a Java core, independently deployable workers, and web and mobile clients.", stack:"Java 21 / Spring Boot / PostgreSQL", type:"social", pattern:["API gateway", "Social core", "Event stream"] },
  { name:"NovaMart", slug:"novamart", tag:"COMMERCE", description:"A multi-role commerce system designed around transaction-safe inventory and server-side payment verification.", stack:"NestJS / Fastify / PostgreSQL", type:"commerce", pattern:["Reserve", "Verify", "Dispatch"] },
  { name:"Bites Box", slug:"bites-box", tag:"OPERATIONS", description:"A restaurant operating system with role-specific interfaces and server-owned pricing, payments, and order workflow.", stack:"Flutter / Next.js / Supabase", type:"ops", pattern:["Order in", "Kitchen", "Delivered"] },
];
const metrics = [
  ["90+", "Tracked enhancements & fixes", "Blue Yonder · résumé"],
  ["25%", "API latency improvement", "Blue Yonder · résumé"],
  ["1,700+", "Algorithm problems solved", "Competitive programming · résumé"],
  ["8.37", "B.Tech CGPA out of 10", "NIT Silchar · class of 2024"],
];
export default function Home() {
  const profile = {
    "@context":"https://schema.org","@type":"ProfilePage",url:getSiteUrl().href,
    mainEntity:{"@type":"Person",name:"Ankit Raj",jobTitle:"Software Engineer",worksFor:{"@type":"Organization",name:"Blue Yonder"},alumniOf:{"@type":"CollegeOrUniversity",name:"National Institute of Technology, Silchar"},sameAs:["https://github.com/ankitraj6767","https://www.linkedin.com/in/ankit-raj-427510216/"]},
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(profile).replace(/</g,"\\u003c")}}/>
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-label"><span className="signal-dot"/> SOFTWARE ENGINEER <span className="label-divider"/> PRODUCT BUILDER</p>
          <h1>I engineer systems.<br/>I build products.<br/><span>I solve complex<br className="wide-break"/> problems.</span></h1>
          <p className="hero-description">I’m Ankit Raj, a Software Engineer at Blue Yonder and a Computer Science graduate from NIT Silchar. I build reliable backend systems and take ideas all the way to working products.</p>
          <div className="hero-ctas"><Link className="button" href="/projects">Explore my work <Arrow/></Link><Link className="button secondary" href="/resume">View résumé <Arrow down/></Link></div>
          <p className="hero-meta"><span>HYDERABAD, INDIA</span><a href="https://github.com/ankitraj6767">GitHub <Arrow/></a><a href="https://www.linkedin.com/in/ankit-raj-427510216/">LinkedIn <Arrow/></a></p>
        </div>
        <SystemMap/>
      </div>
    </section>
    <section className="wrap impact" aria-label="Engineering impact">
      <div className="section-kicker"><span>01 / ENGINEERING IMPACT</span><span>EXPERIENCE IN NUMBERS</span></div>
      <div className="metric-grid">{metrics.map(([number,label,source])=><div className="metric" key={label}><strong>{number}</strong><span>{label}</span><small>{source}</small></div>)}</div>
    </section>
    <section className="wrap home-section">
      <header className="section-head"><div><p className="eyebrow">02 / SELECTED WORK</p><h2>Products, not prototypes.</h2><p>Three projects, three different engineering problems.</p></div><Link className="text-link" href="/projects">All seven case studies <Arrow/></Link></header>
      <div className="feature-grid">
        {featured.map((p,i) => <Link href={"/projects/" + p.slug} className="feature-card" key={p.slug}>
          <div className={"feature-art " + p.type} aria-hidden="true"><div className="art-head"><span>0{i+1} / SYSTEM SKETCH</span><span>+ + +</span></div><div className="art-flow">{p.pattern.map((word,j)=><span key={word}><small>0{j+1}</small>{word}</span>)}</div></div>
          <div className="feature-copy"><p className="eyebrow">{p.tag}</p><h3>{p.name}<Arrow/></h3><p className="muted">{p.description}</p><small>{p.stack}</small></div>
        </Link>)}
      </div>
    </section>
    <section className="wrap home-section craft">
      <header className="section-head"><div><p className="eyebrow">03 / ENGINEERING APPROACH</p><h2>See how the pieces fit.</h2><p>Reliability comes from decisions you can explain and test.</p></div></header>
      <div className="grid home-paths">
        <Link className="panel home-path" href="/experience"><p className="eyebrow">CAREER</p><h3>Built at Blue Yonder <Arrow/></h3><p className="muted">Java services, analytics workflows, performance and regression testing.</p></Link>
        <Link className="panel home-path" href="/architecture"><p className="eyebrow">SYSTEM DESIGN</p><h3>Inside the architecture <Arrow/></h3><p className="muted">Walk through transactions, asynchronous processing, and recovery.</p></Link>
        <Link className="panel home-path" href="/lab"><p className="eyebrow">EXPERIMENTS</p><h3>Developer lab <Arrow/></h3><p className="muted">Try small interactive experiments and see the trade-offs firsthand.</p></Link>
      </div>
    </section>
    <section className="wrap last-cta"><div className="panel closing"><p className="eyebrow">04 / CONTACT</p><h2>Let’s build something meaningful.</h2><p className="muted">For engineering opportunities, product ideas, or a conversation about systems.</p><Link className="button" href="/contact">Get in touch <Arrow/></Link></div></section>
  </>;
}
