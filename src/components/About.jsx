import React from 'react';
import { Download, Eye } from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import TiltCard from './TiltCard';
import CountUp from './CountUp';

export default function About({ onPreviewResume }) {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">01 / Profile</span>
            <h2 className="section-heading">
              People intuition, <em>engineered</em> with technical clarity.
            </h2>
          </div>
        </Reveal>

        <div className="about-feature-grid">
          {/* 3D Arched Editorial Portrait Frame */}
          <Reveal delay={60} className="portrait-col">
            <div className="portrait-stage">
              <div className="portrait-halo" aria-hidden="true" />
              <TiltCard className="portrait-frame-card" maxTilt={5}>
                <div className="portrait-arch-inner">
                  <div className="portrait-photo-wrap">
                    <img
                      src="/soumya.jpg"
                      alt="A. Soumya"
                      className="portrait-img"
                      loading="eager"
                    />
                    <div className="portrait-scrim" aria-hidden="true" />
                  </div>
                  <div className="portrait-caption">
                    <span className="portrait-name">{profile.name}</span>
                    <span className="portrait-role">IT Recruitment · HR Ops · AI &amp; DS</span>
                  </div>
                </div>
              </TiltCard>

              {/* Rotating Gold Editorial Crest */}
              <div className="portrait-crest" aria-hidden="true">
                <svg viewBox="0 0 120 120" className="crest-svg">
                  <defs>
                    <path
                      id="crestCircle"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text className="crest-text">
                    <textPath href="#crestCircle" startOffset="0%" textLength="266" lengthAdjust="spacing">
                      TALENT · HR OPS · AI &amp; DS · A. SOUMYA ·
                    </textPath>
                  </text>
                </svg>
                <span className="crest-star">✦</span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Narrative */}
          <Reveal delay={120}>
            <TiltCard className="about-narrative" maxTilt={2.8}>
              <p className="about-quote">
                An <em>IT-background HR professional</em> who speaks both engineering and people
                fluently.
              </p>
              <p className="about-copy">{profile.summary}</p>

              <div className="about-pillars">
                <div className="pillar-mini">
                  <span className="pillar-mini-title">People &amp; Hiring</span>
                  <span className="pillar-mini-text">
                    Sourcing, technical screening, scheduling, onboarding, and HRMS stewardship.
                  </span>
                </div>
                <div className="pillar-mini">
                  <span className="pillar-mini-title">Technical Fluency</span>
                  <span className="pillar-mini-text">
                    Grounded in Java, AI/ML, and data roles for sharper candidate alignment.
                  </span>
                </div>
              </div>

              <div className="about-resume-actions">
                <a
                  href="/A_Soumya_Resume.pdf"
                  download="A_Soumya_Resume.pdf"
                  className="btn-primary btn-sm"
                >
                  <Download size={14} />
                  <span>Download Resume</span>
                </a>
                <button
                  type="button"
                  onClick={onPreviewResume}
                  className="btn-secondary btn-sm"
                >
                  <Eye size={14} />
                  <span>Preview PDF</span>
                </button>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Balanced 4-Column Stat Strip with Animated Count-Up */}
        <Reveal delay={180}>
          <div className="stats-strip">
            {profile.stats.map((stat) => {
              const decimals = stat.value.includes('.') ? 1 : 0;
              return (
                <TiltCard key={stat.label} className="stat-card" maxTilt={5}>
                  <div className="stat-number">
                    <CountUp value={stat.value} decimals={decimals} />
                    {stat.suffix && <span>{stat.suffix}</span>}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </TiltCard>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
