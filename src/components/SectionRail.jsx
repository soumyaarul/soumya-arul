import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

const SECTIONS = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'Profile' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionRail() {
  const [activeId, setActiveId] = useState('top');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
      const scrollPos = window.scrollY + window.innerHeight * 0.4;
      let current = 'top';
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav className="section-rail" aria-label="Section progress">
        {SECTIONS.map((sec) => {
          const isActive = sec.id === activeId;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className={`rail-dot ${isActive ? 'active' : ''}`}
              aria-label={`Jump to ${sec.label}`}
            >
              <span className="rail-label">{sec.label}</span>
              <span className="rail-indicator" />
            </a>
          );
        })}
      </nav>

      <button
        type="button"
        className={`back-to-top ${showTop ? 'visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        title="Back to top"
      >
        <ArrowUp size={16} />
      </button>
    </>
  );
}
