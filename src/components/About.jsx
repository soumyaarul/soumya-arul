import React from 'react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function About() {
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

        <div className="about-grid">
          <Reveal delay={80}>
            <TiltCard className="about-narrative" maxTilt={3.5}>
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
            </TiltCard>
          </Reveal>

          <Reveal delay={160}>
            <div className="stats-grid">
              {profile.stats.map((stat) => (
                <TiltCard key={stat.label} className="stat-card" maxTilt={6}>
                  <div className="stat-number">
                    {stat.value}
                    {stat.suffix && <span>{stat.suffix}</span>}
                  </div>
                  <div className="stat-label">{stat.label}</div>
                </TiltCard>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
