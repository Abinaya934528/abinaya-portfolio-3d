import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, CheckCircle2, Download, Eye, FileText, MapPin } from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';
import SectionParisBackdrop from './SectionParisBackdrop';

export default function InternshipsSection() {
  return (
    <section
      id="internships"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#0d0e11',
      }}
    >
      <SectionParisBackdrop location="champselysees" />

      <div className="section-shell">
        <span className="section-eyebrow">Champs-Élysées at Night • Internships &amp; Offers</span>
        <h2 className="section-heading">Industry Experience &amp; Offer Letters</h2>
        <p className="section-subtitle">
          Verified internship experiences and official offer letters across AI/ML, Data Science with
          Python, and Business Development.
        </p>

        <div
          style={{
            marginTop: '2.3rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '1.5rem',
          }}
        >
          {INTERNSHIPS.map((intern, idx) => (
            <motion.div
              key={intern.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className="cinematic-card"
              style={{
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '0.75rem',
                  marginBottom: '0.9rem',
                }}
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '14px',
                    background: idx % 2 === 0 ? 'rgba(230, 184, 106, 0.16)' : 'rgba(62, 124, 117, 0.18)',
                    color: idx % 2 === 0 ? 'var(--gold)' : 'var(--teal)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Building2 size={22} />
                </div>

                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 600,
                    padding: '0.3rem 0.75rem',
                    borderRadius: '999px',
                    background: 'rgba(13, 14, 17, 0.78)',
                    border: '1px solid var(--border-gold)',
                    color: 'var(--gold-soft)',
                  }}
                >
                  {intern.mode}
                </span>
              </div>

              <h3
                className="font-display"
                style={{ margin: '0 0 0.25rem', fontSize: '1.35rem', color: 'var(--cream)' }}
              >
                {intern.company}
              </h3>
              <div
                style={{
                  fontWeight: 700,
                  color: 'var(--gold)',
                  fontSize: '0.98rem',
                  marginBottom: '0.85rem',
                }}
              >
                {intern.role}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  fontSize: '0.84rem',
                  color: 'var(--cream-muted)',
                  marginBottom: '0.9rem',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Calendar size={15} /> {intern.duration}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={15} /> {intern.location}
                </span>
              </div>

              <div
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--cream)',
                  marginBottom: '0.85rem',
                  padding: '0.45rem 0.75rem',
                  borderRadius: '10px',
                  background: 'rgba(13, 14, 17, 0.68)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                Domain: {intern.domain}
                {intern.offerNo ? ` • Offer No: ${intern.offerNo}` : ''}
              </div>

              {intern.companyAbout && (
                <p
                  style={{
                    margin: '0 0 0.85rem',
                    fontSize: '0.86rem',
                    color: 'var(--cream-muted)',
                    lineHeight: 1.55,
                    fontStyle: 'italic',
                  }}
                >
                  {intern.companyAbout}
                </p>
              )}

              <ul style={{ margin: '0 0 1.1rem', padding: 0, listStyle: 'none', display: 'grid', gap: '0.6rem' }}>
                {intern.highlights.map((point, i) => (
                  <li
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.55rem',
                      color: 'var(--cream-muted)',
                      fontSize: '0.9rem',
                      lineHeight: 1.55,
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      style={{ color: 'var(--gold)', marginTop: '3px', flexShrink: 0 }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {intern.offerLetterUrl && (
                <div
                  style={{
                    marginTop: 'auto',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.55rem',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.78rem',
                      fontWeight: 600,
                      color: 'var(--gold-soft)',
                      marginRight: 'auto',
                    }}
                  >
                    <FileText size={14} /> Official Offer Letter
                  </span>
                  <a
                    href={intern.offerLetterUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline-gold"
                    style={{ padding: '0.42rem 0.82rem', fontSize: '0.78rem' }}
                  >
                    <Eye size={13} /> View PDF
                  </a>
                  <a
                    href={intern.offerLetterUrl}
                    download
                    className="btn-gold"
                    style={{ padding: '0.42rem 0.82rem', fontSize: '0.78rem' }}
                  >
                    <Download size={13} /> Download
                  </a>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
