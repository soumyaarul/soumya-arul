import React from 'react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            <span>{profile.tagline}</span>
          </div>

          <p className="hero-kicker">{profile.name} · Portfolio</p>

          <h1 className="hero-title">
            {profile.headlineTop}{' '}
            <em>{profile.headlineAccent}</em>
            <br />
            {profile.headlineBottom}
          </h1>

          <p className="hero-desc">{profile.shortSummary}</p>

          <div className="hero-actions">
            <a href="#experience" className="btn-primary">
              <span>Explore Journey</span>
              <ArrowDownRight size={16} />
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail size={15} />
              <span>Get in Touch</span>
            </a>
          </div>

          <div className="hero-meta-strip">
            <div className="hero-meta-item">
              <span className="hero-meta-label">Education</span>
              <span className="hero-meta-value">B.Tech AI &amp; DS · 8.5 CGPA</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Experience</span>
              <span className="hero-meta-value">9 mos HR &amp; Recruiting · 5 mos Intern</span>
            </div>
            <div className="hero-meta-item">
              <span className="hero-meta-label">Focus</span>
              <span className="hero-meta-value">Technical Hiring &amp; HRMS</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll to About section">
        <span>Scroll</span>
        <span className="scroll-cue-line" />
      </a>
    </section>
  );
}
