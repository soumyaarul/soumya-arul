import React, { useEffect } from 'react';
import { Download, ExternalLink, X, FileText } from 'lucide-react';
import { profile } from '../data/profile';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div className="resume-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-header">
          <div className="resume-modal-title-group">
            <span className="resume-modal-icon">
              <FileText size={16} />
            </span>
            <div>
              <h3 className="resume-modal-title">{profile.name} — Resume</h3>
              <p className="resume-modal-sub">A_Soumya_Resume.pdf</p>
            </div>
          </div>

          <div className="resume-modal-actions">
            <a
              href="/A_Soumya_Resume.pdf"
              download="A_Soumya_Resume.pdf"
              className="btn-primary btn-sm"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>
            <a
              href="/A_Soumya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-icon-btn"
              aria-label="Open Resume PDF in new tab"
              title="Open in new tab"
            >
              <ExternalLink size={16} />
            </a>
            <button
              type="button"
              className="resume-icon-btn"
              onClick={onClose}
              aria-label="Close resume preview"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="resume-modal-body">
          <iframe
            src="/A_Soumya_Resume.pdf#view=FitH"
            title="A. Soumya Resume PDF"
            className="resume-iframe"
          />
          <div className="resume-mobile-hint">
            <span>On mobile browsers, tap</span>
            <a
              href="/A_Soumya_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-hint-link"
            >
              Open PDF
            </a>
            <span>or</span>
            <a
              href="/A_Soumya_Resume.pdf"
              download="A_Soumya_Resume.pdf"
              className="resume-hint-link"
            >
              Download
            </a>
            <span>for full-screen reading.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
