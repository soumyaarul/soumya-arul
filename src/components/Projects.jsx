import React from 'react';
import { Cpu, Globe, GraduationCap, MapPin, Calendar } from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function Projects() {
  const { education } = profile;

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">04 / Projects &amp; Education</span>
            <h2 className="section-heading">
              Technical roots behind the <em>craft</em>.
            </h2>
            <p className="section-lead">
              Applied machine learning and web engineering projects alongside academic training in
              Artificial Intelligence &amp; Data Science.
            </p>
          </div>
        </Reveal>

        <div className="projects-grid">
          {profile.projects.map((project, idx) => {
            const Icon = idx === 0 ? Cpu : Globe;
            return (
              <Reveal key={project.index} delay={idx * 100}>
                <TiltCard className="project-card" maxTilt={4.5}>
                  <div>
                    <div className="project-top">
                      <span className="project-idx">PROJECT {project.index}</span>
                      <div className="project-icon-box">
                        <Icon size={20} strokeWidth={1.6} />
                      </div>
                    </div>
                    <p className="project-category">{project.category}</p>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-summary">{project.summary}</p>
                  </div>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={180}>
          <TiltCard className="education-card" maxTilt={2.5}>
            <div className="education-grid">
              <div>
                <span className="eyebrow">
                  <GraduationCap size={14} style={{ marginRight: 2 }} />
                  Academic Foundation
                </span>
                <h3 className="edu-degree">{education.degree}</h3>
                <p className="edu-school">{education.institution}</p>
                <div className="edu-meta-row">
                  <span>
                    <Calendar size={14} />
                    {education.period}
                  </span>
                  <span>
                    <MapPin size={14} />
                    {education.location}
                  </span>
                </div>
              </div>

              <div className="edu-cgpa-box">
                <p className="edu-cgpa-label">CGPA</p>
                <p className="edu-cgpa-value">8.5</p>
                <p className="edu-cgpa-scale">out of 10</p>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
