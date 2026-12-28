import React from 'react';
import { Award } from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">05 / Credentials</span>
            <h2 className="section-heading">
              Certifications &amp; <em>workshops</em>.
            </h2>
          </div>
        </Reveal>

        <div className="certs-grid">
          {profile.certifications.map((cert, idx) => (
            <Reveal key={cert.index} delay={idx * 70} className="cert-reveal">
              <TiltCard className="cert-card" maxTilt={4.5}>
                <div>
                  <div className="cert-top">
                    <Award size={18} color="#d8b982" strokeWidth={1.6} />
                    <span className="cert-type">{cert.type}</span>
                  </div>
                  <h3 className="cert-title">{cert.title}</h3>
                </div>
                <div className="cert-bottom">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span>{cert.detail}</span>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
