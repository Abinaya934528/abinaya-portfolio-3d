import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Trophy } from 'lucide-react';
import { JOURNEY } from '../data/portfolioData';
import SectionParisBackdrop from './SectionParisBackdrop';

const CATEGORY_META = {
  Education: { icon: GraduationCap, color: '#e6b86a', bg: 'rgba(230, 184, 106, 0.14)' },
  Internship: { icon: Briefcase, color: '#3e7c75', bg: 'rgba(62, 124, 117, 0.18)' },
  Achievement: { icon: Trophy, color: '#f5d89e', bg: 'rgba(245, 216, 158, 0.14)' },
};

export default function JourneySection() {
  return (
    <section
      id="journey"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #0d0e11 0%, #13151a 100%)',
      }}
    >
      <SectionParisBackdrop location="sacrecoeur" />

      <div className="section-shell">
        <span className="section-eyebrow">Sacré-Cœur Basilica • My Journey</span>
        <h2 className="section-heading">Educational &amp; Professional Timeline</h2>
        <p className="section-subtitle">
          Every milestone from my Computer Science &amp; Business Systems foundation to hands-on
          internships and competitive innovation.
        </p>

        <div
          style={{
            marginTop: '2.75rem',
            position: 'relative',
            paddingLeft: '2.1rem',
            borderLeft: '2px dashed rgba(230, 184, 106, 0.35)',
            display: 'grid',
            gap: '1.5rem',
          }}
        >
          {JOURNEY.map((item, idx) => {
            const meta = CATEGORY_META[item.category] || CATEGORY_META.Education;
            const Icon = meta.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                style={{ position: 'relative' }}
              >
                <motion.span
                  animate={{ boxShadow: ['0 0 0 6px #0f1116', '0 0 14px 6px rgba(230,184,106,0.35)', '0 0 0 6px #0f1116'] }}
                  transition={{ repeat: Infinity, duration: 3, delay: idx * 0.4 }}
                  style={{
                    position: 'absolute',
                    left: '-3.1rem',
                    top: '1.25rem',
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: '#15171c',
                    border: `2px solid ${meta.color}`,
                    color: meta.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={15} />
                </motion.span>

                <div className="cinematic-card" style={{ padding: '1.4rem 1.55rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.5rem',
                      marginBottom: '0.45rem',
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        color: meta.color,
                        background: meta.bg,
                        padding: '0.25rem 0.7rem',
                        borderRadius: '999px',
                      }}
                    >
                      {item.category} • {item.period}
                    </span>
                  </div>
                  <h3
                    className="font-display"
                    style={{ margin: '0.25rem 0', fontSize: '1.3rem', color: 'var(--cream)' }}
                  >
                    {item.title}
                  </h3>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', color: 'var(--gold)', marginBottom: '0.5rem' }}>
                    {item.organization}
                  </div>
                  <p style={{ margin: 0, color: 'var(--cream-muted)', lineHeight: 1.6, fontSize: '0.94rem' }}>
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
