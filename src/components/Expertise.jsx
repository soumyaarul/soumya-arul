import React, { useState } from 'react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function Expertise() {
  const [selectedId, setSelectedId] = useState(profile.skillGroups[0].id);
  const activeGroup =
    profile.skillGroups.find((group) => group.id === selectedId) || profile.skillGroups[0];

  return (
    <section id="expertise" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="eyebrow">02 / Core Skills</span>
            <h2 className="section-heading">
              Crafted across <em>hiring, operations</em> &amp; data.
            </h2>
            <p className="section-lead">
              Select a pillar to explore the core capabilities, tools, and technical fluency
              behind every stage of the talent lifecycle.
            </p>
          </div>
        </Reveal>

        <Reveal delay={70}>
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">
            {profile.skillGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={group.id === selectedId}
                className={`skill-tab ${group.id === selectedId ? 'active' : ''}`}
                onClick={() => setSelectedId(group.id)}
              >
                <span className="skill-tab-idx">{group.index}</span>
                <span>{group.title}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <TiltCard className="skill-spotlight" maxTilt={3}>
            <div className="skill-spotlight-grid">
              <div>
                <span className="eyebrow" style={{ marginBottom: 4 }}>
                  Pillar {activeGroup.index}
                </span>
                <h3 className="skill-spotlight-title">{activeGroup.title}</h3>
                <p className="skill-spotlight-sub">{activeGroup.subtitle}</p>
                <p className="skill-spotlight-desc">{activeGroup.description}</p>
              </div>
              <div className="chip-grid" aria-label={`${activeGroup.title} skills`}>
                {activeGroup.items.map((item) => (
                  <span key={item} className="skill-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </TiltCard>
        </Reveal>

        <Reveal delay={170}>
          <div className="skill-overview-grid">
            {profile.skillGroups.map((group) => {
              const isSelected = group.id === selectedId;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setSelectedId(group.id)}
                  className="skill-mini-btn"
                >
                  <TiltCard
                    className={`skill-mini-card ${isSelected ? 'selected' : ''}`}
                    maxTilt={4.5}
                  >
                    <div className="skill-mini-top">
                      <span className="skill-mini-idx">{group.index}</span>
                      <span className="skill-mini-count">{group.items.length} skills</span>
                    </div>
                    <h4 className="skill-mini-title">{group.title}</h4>
                    <p className="skill-mini-sub">{group.subtitle}</p>
                  </TiltCard>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
