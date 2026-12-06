import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BrainCircuit, BarChart3, Code2, Sparkles } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolioData';
import SectionParisBackdrop from './SectionParisBackdrop';

const ORBIT_BADGES = [
  { label: 'AI & ML', top: '16%', left: '4%', delay: 0 },
  { label: 'Data Analytics', top: '34%', right: '2%', delay: 0.7 },
  { label: 'CSBS • RIT', bottom: '22%', left: '2%', delay: 1.3 },
];

export default function AboutSection() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 4, y: nx * 5 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const pillars = [
    {
      icon: BrainCircuit,
      title: 'Artificial Intelligence & ML',
      text: 'Building intelligent predictive models and NLP-assisted solutions with Scikit-learn and Python.',
      color: 'var(--gold)',
    },
    {
      icon: BarChart3,
      title: 'Data Analytics & Insights',
      text: 'Transforming raw datasets into actionable decisions through cleaning, EDA, and visualization.',
      color: 'var(--teal)',
    },
    {
      icon: Code2,
      title: 'Software Development',
      text: 'Crafting practical applications across Python, Java, SQL, and modern React web interfaces.',
      color: 'var(--gold-soft)',
    },
  ];

  return (
    <section
      id="about"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#0d0e11',
      }}
    >
      <SectionParisBackdrop location="montmartre" />

      <div className="section-shell" style={{ paddingBottom: 0 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '3rem',
            alignItems: 'end',
          }}
        >
          {/* Left Column: Interactive Paris Spotlight Stage + Animated Full-Body Standing Character */}
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ rotateX: tilt.x, rotateY: tilt.y }}
            transition={{ type: 'spring', stiffness: 140, damping: 20 }}
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              alignSelf: 'end',
              transformStyle: 'preserve-3d',
              minHeight: '560px',
            }}
          >
            {/* Glowing Parisian Arch Halo Behind Character */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.55, 0.88, 0.55], scale: [0.98, 1.03, 0.98] }}
              transition={{ repeat: Infinity, duration: 4.8, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                width: '360px',
                height: '520px',
                bottom: '24px',
                borderRadius: '200px 200px 20px 20px',
                border: '1px solid rgba(230, 184, 106, 0.28)',
                background:
                  'radial-gradient(ellipse at 50% 35%, rgba(230, 184, 106, 0.24) 0%, rgba(62, 124, 117, 0.08) 52%, transparent 78%)',
                boxShadow: 'inset 0 0 42px rgba(230, 184, 106, 0.12)',
                pointerEvents: 'none',
              }}
            />

            {/* Floating Interactive Skill/Identity Badges */}
            {ORBIT_BADGES.map((badge) => (
              <motion.div
                key={badge.label}
                aria-hidden="true"
                animate={{ y: [0, -8, 0], opacity: [0.85, 1, 0.85] }}
                transition={{
                  repeat: Infinity,
                  duration: 3.8,
                  delay: badge.delay,
                  ease: 'easeInOut',
                }}
                style={{
                  position: 'absolute',
                  top: badge.top,
                  bottom: badge.bottom,
                  left: badge.left,
                  right: badge.right,
                  zIndex: 4,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.42rem 0.85rem',
                  borderRadius: '999px',
                  background: 'rgba(13, 14, 17, 0.85)',
                  border: '1px solid var(--border-gold)',
                  color: 'var(--gold-soft)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  boxShadow: '0 10px 24px rgba(0, 0, 0, 0.5)',
                  pointerEvents: 'none',
                }}
              >
                <Sparkles size={12} style={{ color: 'var(--gold)' }} />
                <span>{badge.label}</span>
              </motion.div>
            ))}

            {/* Animated Standing Character: natural breathing, gentle weight shift & posture sway */}
            <motion.img
              src="/photos/abinaya-fullbody-transparent.png"
              alt="Abinaya G C — Full-Body Standing 3D Character"
              animate={{
                scaleY: [1, 1.012, 1],
                scaleX: [1, 0.996, 1],
                rotate: [0, 0.65, 0, -0.65, 0],
                x: [0, 2, 0, -2, 0],
              }}
              transition={{ repeat: Infinity, duration: 5.2, ease: 'easeInOut' }}
              style={{
                position: 'relative',
                zIndex: 3,
                width: '100%',
                maxWidth: '470px',
                height: 'auto',
                maxHeight: '720px',
                objectFit: 'contain',
                objectPosition: 'center bottom',
                transformOrigin: 'bottom center',
                display: 'block',
                filter:
                  'drop-shadow(0 20px 36px rgba(0, 0, 0, 0.9)) drop-shadow(0 0 24px rgba(230, 184, 106, 0.22))',
              }}
            />

            {/* Illuminated Paris Terrace Stage / Ground Contact Reflection */}
            <div
              aria-hidden="true"
              style={{
                position: 'relative',
                width: '320px',
                height: '28px',
                marginTop: '-12px',
                borderRadius: '50%',
                background:
                  'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.95) 0%, rgba(230, 184, 106, 0.22) 56%, transparent 78%)',
                borderTop: '1px solid rgba(230, 184, 106, 0.3)',
                zIndex: 2,
                pointerEvents: 'none',
              }}
            />
          </motion.div>

          {/* Right Column: Bio & Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            style={{ paddingBottom: '5.5rem' }}
          >
            <span className="section-eyebrow">Montmartre Streets • About Me</span>

            <h2 className="section-heading">
              Blending Engineering Curiosity with Business &amp; Data Thinking
            </h2>
            <p
              style={{
                color: 'var(--cream)',
                fontSize: '1.05rem',
                lineHeight: 1.75,
                marginBottom: '0.95rem',
              }}
            >
              {PROFILE.aboutIntro}
            </p>
            <p
              style={{
                color: 'var(--cream-muted)',
                fontSize: '0.96rem',
                lineHeight: 1.7,
                marginBottom: '1.35rem',
              }}
            >
              {PROFILE.careerGoals}
            </p>

            <div
              className="cinematic-card"
              style={{
                padding: '1.1rem 1.25rem',
                marginBottom: '1.4rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.9rem',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '14px',
                  background: 'rgba(230, 184, 106, 0.14)',
                  color: 'var(--gold)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <GraduationCap size={22} />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: 'var(--cream)', fontSize: '0.98rem' }}>
                  {EDUCATION.degree}
                </div>
                <div style={{ color: 'var(--cream-muted)', fontSize: '0.88rem' }}>
                  {EDUCATION.institution}
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {pillars.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="cinematic-card"
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.85rem',
                      padding: '0.85rem 1rem',
                    }}
                  >
                    <Icon size={20} style={{ color: p.color, marginTop: '2px', flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--cream)' }}>
                        {p.title}
                      </div>
                      <div style={{ fontSize: '0.88rem', color: 'var(--cream-muted)', lineHeight: 1.5 }}>
                        {p.text}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle Ground Horizon Line */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '6px',
          background:
            'linear-gradient(90deg, rgba(230, 184, 106, 0.05), rgba(230, 184, 106, 0.25), rgba(230, 184, 106, 0.05))',
          pointerEvents: 'none',
        }}
      />
    </section>
  );
}
