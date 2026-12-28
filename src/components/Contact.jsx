import React, { useState } from 'react';
import { Check, Copy, Download, Eye, Github, Linkedin, Phone } from 'lucide-react';
import { profile } from '../data/profile';
import Reveal from './Reveal';
import TiltCard from './TiltCard';

export default function Contact({ onPreviewResume }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="section" style={{ paddingBottom: 72 }}>
      <div className="container">
        <Reveal>
          <TiltCard className="contact-panel" maxTilt={1.8}>
            <span className="eyebrow">06 / Contact</span>
            <h2 className="contact-title">
              Let&apos;s build <em>great teams</em> together.
            </h2>
            <p className="contact-copy">
              Open to conversations around IT recruitment, technical hiring, and HR operations
              opportunities. Reach out anytime via email, phone, or LinkedIn.
            </p>

            <div className="contact-email-row">
              <a href={`mailto:${profile.email}`} className="contact-email-link">
                {profile.email}
              </a>
              <button type="button" className="copy-btn" onClick={handleCopy}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>
            </div>

            <div className="contact-resume-row">
              <a
                href="/A_Soumya_Resume.pdf"
                download="A_Soumya_Resume.pdf"
                className="btn-primary btn-sm"
              >
                <Download size={14} />
                <span>Download Resume PDF</span>
              </a>
              <button
                type="button"
                onClick={onPreviewResume}
                className="btn-secondary btn-sm"
              >
                <Eye size={14} />
                <span>Preview Resume</span>
              </button>
            </div>

            <div className="contact-links-grid">
              <a href={profile.phoneHref} className="contact-link-card">
                <Phone size={18} className="contact-link-icon" strokeWidth={1.6} />
                <span className="contact-link-label">Phone</span>
                <span className="contact-link-value">{profile.phoneDisplay}</span>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card"
              >
                <Linkedin size={18} className="contact-link-icon" strokeWidth={1.6} />
                <span className="contact-link-label">LinkedIn</span>
                <span className="contact-link-value">{profile.linkedinLabel}</span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-card"
              >
                <Github size={18} className="contact-link-icon" strokeWidth={1.6} />
                <span className="contact-link-label">GitHub</span>
                <span className="contact-link-value">{profile.githubLabel}</span>
              </a>
            </div>
          </TiltCard>
        </Reveal>

        <footer className="footer">
          <span className="footer-brand">{profile.name}</span>
          <span>IT Recruitment · HR Operations · AI &amp; Data Science</span>
          <span>© {new Date().getFullYear()} {profile.name}</span>
        </footer>
      </div>
    </section>
  );
}
