import React from 'react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">03 / Experience</span>
            <h2 className="section-heading">
              Roles that shaped a <em>versatile</em> HR journey.
            </h2>
            <p className="section-lead">
              Hands-on exposure across corporate HR operations, agency recruitment, and applied
              AI/ML internships.
            </p>
          </div>
        </Reveal>

        <div className="timeline">
          {profile.experience.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 90} className="timeline-item">
              <span className="timeline-node" aria-hidden="true" />
              <TiltCard className="exp-card" maxTilt={2.6}>
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{item.role}</h3>
                    <p className="exp-company">
                      {item.company}
                      {item.location ? ` · ${item.location}` : ''}
                    </p>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-period">{item.period}</span>
                    <span className="exp-badge">{item.tag}</span>
                  </div>
                </div>

                <ul className="exp-list">
                  {item.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
