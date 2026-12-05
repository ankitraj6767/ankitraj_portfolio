import type { Metadata } from "next";
import Link from "next/link";
import { Chrome, Monogram } from "@/components/Chrome";
import { description, getSiteUrl, title } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: title, template: "%s | Ankit Raj" },
  description,
  openGraph: { title, description, type: "website", siteName: "Ankit Raj", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  robots: process.env.VERCEL_ENV === "production" && Boolean(process.env.PORTFOLIO_SITE_URL) ? { index: true, follow: true } : { index: false, follow: false },
};
const themeBootstrap = "try{var t=localStorage.getItem('ar-theme');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch{}";
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" data-theme="dark" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:themeBootstrap}}/></head>
    <body>
      <Chrome/>
      <main id="main-content">{children}</main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div><Link className="brand" href="/"><span className="brand-mark"><Monogram/></span><span>Ankit Raj<span className="brand-role">Hyderabad, India</span></span></Link><p className="muted">Engineering systems. Building products.</p></div>
          <nav aria-label="Footer"><Link href="/skills">Skills</Link><Link href="/achievements">Achievements</Link><Link href="/lab">Developer lab</Link><Link href="/writing">Engineering journal</Link><Link href="/github">GitHub dashboard</Link><Link href="/resume">Résumé</Link><Link href="/contact">Contact</Link></nav>
          <div className="footer-links"><a href="https://github.com/ankitraj6767">GitHub ↗</a><a href="https://www.linkedin.com/in/ankit-raj-427510216/">LinkedIn ↗</a></div>
        </div>
      </footer>
    </body>
  </html>;
}
