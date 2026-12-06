import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import SectionParisBackdrop from './SectionParisBackdrop';

export default function EducationSection() {
  return (
    <section
      id="education"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0d0e11 0%, #101715 100%)',
      }}
    >
      <SectionParisBackdrop location="orsay" />

      <div className="section-shell">
        <span className="section-eyebrow">Musée d'Orsay at Night • Education</span>
        <h2 className="section-heading">Academic Background</h2>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="cinematic-card"
          style={{
            marginTop: '2rem',
            padding: '2rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1.5rem',
            borderColor: 'var(--border-gold)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.1rem', maxWidth: '720px' }}>
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ repeat: Infinity, duration: 3.8, ease: 'easeInOut' }}
              style={{
                width: '54px',
                height: '54px',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, #e6b86a 0%, #c79040 100%)',
                color: '#110f0c',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <GraduationCap size={26} />
            </motion.div>
            <div>
              <h3
                className="font-display"
                style={{ margin: '0 0 0.35rem', fontSize: '1.45rem', color: 'var(--cream)' }}
              >
                {EDUCATION.degree}
              </h3>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1.1rem',
                  color: 'var(--cream-muted)',
                  fontSize: '0.96rem',
                  fontWeight: 600,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={16} style={{ color: 'var(--gold)' }} />
                  {EDUCATION.institution}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Calendar size={16} style={{ color: 'var(--teal)' }} />
                  {EDUCATION.period}
                </span>
              </div>

              {/* Animated Academic Timeline Bar */}
              <div style={{ marginTop: '1.15rem', maxWidth: '420px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.74rem',
                    fontFamily: 'var(--font-mono)',
                    color: 'var(--gold)',
                    marginBottom: '0.35rem',
                  }}
                >
                  <span>2024 • Enrollment</span>
                  <span>2028 • Graduation Track</span>
                </div>
                <div
                  style={{
                    height: '6px',
                    borderRadius: '999px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    overflow: 'hidden',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '72%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    style={{
                      height: '100%',
                      borderRadius: '999px',
                      background: 'linear-gradient(90deg, #3e7c75, #e6b86a)',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
