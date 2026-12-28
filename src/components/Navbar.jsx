import React, { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight, Download } from 'lucide-react';
import { profile } from '../data/profile';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#expertise', label: 'Expertise' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Credentials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + window.innerHeight * 0.35;
      let current = '';
      NAV_ITEMS.forEach((item) => {
        const sec = document.querySelector(item.href);
        if (sec && sec.offsetTop <= scrollPos) {
          current = item.href;
        }
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#top" className="nav-brand" aria-label={profile.name}>
          <span className="nav-monogram">AS</span>
          <span>{profile.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link ${active === item.href ? 'active' : ''}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            href="/A_Soumya_Resume.pdf"
            download="A_Soumya_Resume.pdf"
            className="nav-resume-btn"
            aria-label="Download Resume PDF"
            title="Download Resume (PDF)"
          >
            <Download size={14} />
          </a>
          <a href="#contact" className="nav-cta">
            <span>Connect</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        <button
          type="button"
          className="nav-menu-btn"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`} aria-hidden={!menuOpen}>
        {NAV_ITEMS.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a
          href="/A_Soumya_Resume.pdf"
          download="A_Soumya_Resume.pdf"
          className="btn-primary"
          onClick={() => setMenuOpen(false)}
          style={{ marginTop: 8, fontFamily: 'var(--font-sans)', fontSize: '0.8rem' }}
        >
          <Download size={15} />
          <span>Download Resume PDF</span>
        </a>
        <a
          href="#contact"
          style={{ color: 'var(--gold-light)' }}
          onClick={() => setMenuOpen(false)}
        >
          Connect
        </a>
      </div>
    </>
  );
}
