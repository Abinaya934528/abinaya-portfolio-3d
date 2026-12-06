import React from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, Sparkles, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS, STUDENT_ACTIVITIES } from '../data/portfolioData';
import SectionParisBackdrop from './SectionParisBackdrop';

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #121519 0%, #101318 100%)',
      }}
    >
      <SectionParisBackdrop location="arcdetriomphe" />

      <div className="section-shell">
        <span className="section-eyebrow">Arc de Triomphe at Night • Achievements</span>
        <h2 className="section-heading">Awards, Recognitions &amp; Campus Life</h2>
        <p className="section-subtitle">
          Every competition prize and institutional recognition recorded separately, alongside
          student club participation and event coordination.
        </p>

        {/* Individual Awards Grid */}
        <div
          style={{
            marginTop: '2.3rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: '1.25rem',
          }}
        >
          {ACHIEVEMENTS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="cinematic-card"
              style={{
                padding: '1.45rem',
                borderColor: item.highlight ? 'var(--border-gold)' : 'var(--border-subtle)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.85rem',
                }}
              >
                <motion.span
                  animate={
                    item.highlight
                      ? { boxShadow: ['0 0 0px rgba(230,184,106,0.2)', '0 0 18px rgba(230,184,106,0.65)', '0 0 0px rgba(230,184,106,0.2)'] }
                      : undefined
                  }
                  transition={{ repeat: Infinity, duration: 2.8, ease: 'easeInOut' }}
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '14px',
                    background: item.highlight ? 'rgba(230, 184, 106, 0.2)' : 'rgba(62, 124, 117, 0.16)',
                    color: item.highlight ? 'var(--gold)' : 'var(--teal)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {item.highlight ? (
                    <Trophy size={20} />
                  ) : idx < 5 ? (
                    <Medal size={20} />
                  ) : (
                    <Award size={20} />
                  )}
                </motion.span>

                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 700,
                    padding: '0.28rem 0.7rem',
                    borderRadius: '999px',
                    background: item.highlight ? 'rgba(230, 184, 106, 0.16)' : 'rgba(13, 14, 17, 0.75)',
                    color: item.highlight ? 'var(--gold)' : 'var(--cream)',
                    border: '1px solid var(--border-gold)',
                  }}
                >
                  {item.prize}
                </span>
              </div>

              <h3
                className="font-display"
                style={{ margin: '0 0 0.35rem', fontSize: '1.18rem', color: 'var(--cream)' }}
              >
                {item.event}
              </h3>
              <p style={{ margin: 0, color: 'var(--cream-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                {item.institution}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Student Activities & Campus Life with Realistic Animated Campus Scene */}
        <div style={{ marginTop: '3.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.1rem' }}>
            <Users size={20} style={{ color: 'var(--gold)' }} />
            <h3
              className="font-display"
              style={{ margin: 0, fontSize: '1.55rem', color: 'var(--cream)' }}
            >
              Student Activities &amp; Campus Life
            </h3>
          </div>

          <div
            style={{
              width: '100%',
              height: '220px',
              borderRadius: '20px',
              overflow: 'hidden',
              border: '1px solid var(--border-gold)',
              background: '#12151b',
              marginBottom: '1.4rem',
              position: 'relative',
            }}
          >
            <motion.img
              src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80"
              alt="University Campus Pathway with Students Walking"
              animate={{ scale: [1.02, 1.09, 1.02], x: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 22, ease: 'easeInOut' }}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center',
                opacity: 0.72,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(13, 14, 17, 0.22) 0%, rgba(13, 14, 17, 0.72) 100%)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                left: '16px',
                zIndex: 3,
                padding: '0.3rem 0.8rem',
                borderRadius: '999px',
                background: 'rgba(13, 14, 17, 0.82)',
                border: '1px solid var(--border-gold)',
                color: 'var(--gold-soft)',
                fontSize: '0.74rem',
                fontWeight: 600,
              }}
            >
              Campus Life • Clubs, Events &amp; Community
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '1.25rem',
            }}
          >
            {STUDENT_ACTIVITIES.map((group) => (
              <div key={group.id} className="cinematic-card" style={{ padding: '1.4rem' }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    marginBottom: '0.9rem',
                    color: 'var(--gold)',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                  }}
                >
                  <Sparkles size={16} />
                  <span>{group.category}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {group.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        padding: '0.42rem 0.85rem',
                        borderRadius: '12px',
                        background: 'rgba(13, 14, 17, 0.72)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--cream)',
                        fontSize: '0.88rem',
                        fontWeight: 600,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
