import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Download, Eye, FileText } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useAssetExists } from '../hooks/useAssetExists';
import SectionParisBackdrop from './SectionParisBackdrop';

export default function ResumeSection() {
  const resumeExists = useAssetExists(PROFILE.resumePath);
  const [notice, setNotice] = useState(false);

  const handleResumeAction = (e) => {
    if (resumeExists === false) {
      e.preventDefault();
      setNotice(true);
    }
  };

  return (
    <section
      id="resume"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#0d0e11',
      }}
    >
      <SectionParisBackdrop location="pariswalk" />

      <div className="section-shell">
        <span className="section-eyebrow">Professional Workspace • Resume</span>
        <h2 className="section-heading">Curriculum Vitae</h2>
        <p className="section-subtitle">
          View or download my verified resume PDF with complete academic, project, internship, and
          achievement records.
        </p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="cinematic-card"
          style={{
            marginTop: '2rem',
            padding: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            borderColor: 'var(--border-gold)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '16px',
                background: 'rgba(230, 184, 106, 0.16)',
                color: 'var(--gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <FileText size={25} />
            </div>
            <div>
              <h3
                className="font-display"
                style={{ margin: 0, fontSize: '1.3rem', color: 'var(--cream)' }}
              >
                {PROFILE.name} — Resume PDF
              </h3>
              <p style={{ margin: '0.25rem 0 0', color: 'var(--cream-muted)', fontSize: '0.9rem' }}>
                {resumeExists
                  ? 'Verified PDF ready to view or download.'
                  : <>Place your PDF at <code>public{PROFILE.resumePath}</code> for instant viewing &amp; download.</>}
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
            <a
              href={PROFILE.resumePath}
              target="_blank"
              rel="noreferrer"
              onClick={handleResumeAction}
              className="btn-outline-gold"
            >
              <Eye size={17} /> Preview Resume
            </a>
            <a
              href={PROFILE.resumePath}
              download="Abinaya_GC_Resume.pdf"
              onClick={handleResumeAction}
              className="btn-gold"
            >
              <Download size={17} /> Download Resume
            </a>
          </div>

          {notice && resumeExists === false && (
            <div
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                padding: '0.8rem 1rem',
                borderRadius: '14px',
                background: 'rgba(230, 184, 106, 0.12)',
                border: '1px solid var(--border-gold)',
                color: 'var(--cream)',
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              <AlertCircle size={17} style={{ color: 'var(--gold)', flexShrink: 0 }} />
              <span>
                Resume PDF file is not yet placed at <code>public{PROFILE.resumePath}</code>. Add
                your PDF file there to enable Preview &amp; Download.
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
