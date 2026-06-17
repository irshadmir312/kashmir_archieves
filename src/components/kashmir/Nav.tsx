'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/books', label: 'Books' },
  { href: '/academia', label: 'Academia' },
  { href: '/magazines', label: 'Magazines' },
  { href: '/newspapers', label: 'Newspapers' },
  { href: '/culture', label: 'Culture & Arts' },
  { href: '/videos', label: 'Videos' },
  { href: '/about', label: 'About Us' },
];

export default function Nav() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === '/';

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    if (!isHome) {
      nav.classList.add('nav-scrolled');
      nav.classList.remove('nav-hidden');
      return;
    }

    nav.classList.remove('nav-scrolled');
    nav.classList.remove('nav-hidden');
    const solidThreshold = () => window.innerHeight * 0.75;

    const onScroll = () => {
      if (window.scrollY < solidThreshold()) {
        nav.classList.remove('nav-scrolled');
      } else {
        nav.classList.add('nav-scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <>
      <nav ref={navRef} className="nav">
        <Link href="/" className="nav-logo" aria-label="The Kashmir Archive — Home">
          { }
          <img src="/logo.png" alt="The Kashmir Archive" />
        </Link>

        <div className="nav-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className={isActive(l.href) ? 'active' : ''}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="nav-right">
          <Link className="nav-donate" href="/donate">
            Donate
          </Link>
          <button
            className={`nav-hamburger ${mobileOpen ? 'open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        className={`mobile-menu-overlay ${mobileOpen ? 'open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={isActive(l.href) ? 'active' : ''}
            onClick={() => setMobileOpen(false)}
          >
            {l.label}
            <span style={{ color: 'rgba(255,255,255,0.3)' }}>→</span>
          </Link>
        ))}
        <Link href="/donate" className="mobile-donate" onClick={() => setMobileOpen(false)}>
          Donate
        </Link>
        <Link
          href="/contact"
          className="mobile-donate"
          style={{ background: 'transparent', border: '1.5px solid rgba(255,255,255,0.2)' }}
          onClick={() => setMobileOpen(false)}
        >
          Contact Us
        </Link>
      </div>
    </>
  );
}
