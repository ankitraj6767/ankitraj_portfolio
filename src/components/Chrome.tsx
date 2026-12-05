"use client";

import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { navigation } from "@/lib/site";

export function Monogram() {
  return <svg width="35" height="35" viewBox="0 0 36 36" aria-hidden="true"><rect x=".5" y=".5" width="35" height="35" rx="9" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".25"/><path d="m8 24 6-12 6 12m-10-4h8m3 4V12h4a3.6 3.6 0 0 1 0 7.2h-4m3.6 0 4.1 4.8" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}
function Icon({ kind }: { kind: "sun" | "menu" }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">{kind === "sun" ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19m0-14-1.4 1.4M6.4 17.6 5 19"/></> : <path d="M4 7h16M4 12h16M4 17h16"/>}</svg>;
}
export function Chrome() {
  const route = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const focusBack = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);
  const visible = navigation.filter(([label, path]) => (label + " " + path).toLowerCase().includes(query.toLowerCase().trim()));
  function openPalette() {
    if (!dialog.current || dialog.current.open) return;
    focusBack.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery("");
    dialog.current.showModal();
    search.current?.focus();
  }
  useEffect(() => {
    const hotkey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
      }
    };
    document.addEventListener("keydown", hotkey);
    document.documentElement.dataset.keyboardReady = "true";
    return () => { document.removeEventListener("keydown", hotkey); delete document.documentElement.dataset.keyboardReady; };
  }, []);
  function theme() {
    const next = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ar-theme", next); } catch { /* Theme still applies to the current page. */ }
  }
  return <>
    <a className="skip" href="#main-content">Skip to content</a>
    <header className="site-header">
      <div className="wrap header-row">
        <Link className="brand" href="/" onClick={() => setMenu(false)}><span className="brand-mark"><Monogram/></span><span>Ankit Raj<span className="brand-role">Software engineer</span></span></Link>
        <nav className="nav-desktop" aria-label="Primary">
          {navigation.slice(1, 5).map(([name, path]) => <Link key={path} href={path} aria-current={route === path || route.startsWith(path + "/") ? "page" : undefined}>{name}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="icon-btn command-btn" aria-label="Open command palette" onClick={openPalette}><svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 4 4"/></svg></button>
          <button className="icon-btn" aria-label="Toggle color theme" onClick={theme}><Icon kind="sun"/></button>
          <button className="icon-btn menu-btn" aria-label={menu ? "Close navigation" : "Open navigation"} aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu(!menu)}><Icon kind="menu"/></button>
          <Link className="button small header-contact" href="/contact">Get in touch <Arrow/></Link>
        </div>
      </div>
      <nav id="mobile-nav" className="wrap mobile-nav" hidden={!menu} aria-label="Mobile">
        {navigation.map(([name, path]) => <Link key={path} href={path} aria-current={route === path ? "page" : undefined} onClick={() => setMenu(false)}>{name}</Link>)}
      </nav>
    </header>
    <dialog className="palette" ref={dialog} aria-labelledby="command-title" onClose={() => focusBack.current?.focus()} onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className="palette-inner">
        <div className="palette-top"><h2 id="command-title">Go to a section</h2><button className="icon-btn" aria-label="Close command palette" onClick={() => dialog.current?.close()}>×</button></div>
        <label className="sr-only" htmlFor="command-search">Filter sections</label>
        <input id="command-search" ref={search} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a page…" />
        {visible.length > 0 ? <ul>{visible.map(([name, path]) => <li key={path}><Link href={path} onClick={() => dialog.current?.close()}>{name}<Arrow/></Link></li>)}</ul> : <p className="muted">No matching pages.</p>}
      </div>
    </dialog>
  </>;
}
