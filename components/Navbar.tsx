'use client';
import { useEffect, useState } from 'react';
import { NAV_LINKS } from '@/data/site';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 30);
    f(); window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  return (
    <nav className={scrolled ? 's' : ''}>
      <div className="wrap nb">
        <a className="logo" href="#home" aria-label="RO Agency home">
          <img className="lg" src="/logo-mark.png" alt="" />
          <span>RO <b className="g">AGENCY</b></span>
        </a>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">Menu</button>
        <div className={'links' + (open ? ' o' : '')} onClick={(e) => { if ((e.target as HTMLElement).tagName === 'A') setOpen(false); }}>
          {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
          <a className="btn p" href="#contact">Let’s Talk →</a>
        </div>
      </div>
    </nav>
  );
}
