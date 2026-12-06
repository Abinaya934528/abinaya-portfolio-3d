import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Compass, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useAssetExists } from '../hooks/useAssetExists';

const EIFFEL_SPARKLES = [
  { left: '56.4%', top: '10%', delay: 0 },
  { left: '56.0%', top: '21%', delay: 0.7 },
  { left: '56.8%', top: '33%', delay: 1.4 },
];

export default function HeroSection() {
  const resumeExists = useAssetExists(PROFILE.resumePath);

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        background: '#0a0b0e',
      }}
    >
      {/* Full-Width Reference Composition: Abinaya Sitting at Laptop + Eiffel Tower + Moon */}
      <img
        src="/photos/abinaya-2.jpg"
        alt="Abinaya G C — Sitting at Laptop in Paris Night Workspace with Eiffel Tower"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center center',
          zIndex: 0,
        }}
      />

      {/* Soft Top-Left Shadow Blend to Remove Baked-In Greeting Bubble Cleanly */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '34%',
          height: '36%',
          background:
            'radial-gradient(ellipse at 15% 15%, rgba(11, 12, 16, 0.94) 0%, rgba(11, 12, 16, 0.72) 52%, transparent 80%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Eiffel Tower Animated Beacon & Subtle Lattice Shimmer */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.85, 0.35], scale: [0.92, 1.2, 0.92] }}
        transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          left: '55.5%',
          top: '3.5%',
          width: '28px',
          height: '28px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 232, 165, 0.9) 0%, transparent 72%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {EIFFEL_SPARKLES.map((pt, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          animate={{ opacity: [0.15, 0.8, 0.15], scale: [0.8, 1.2, 0.8] }}
          transition={{
            repeat: Infinity,
            duration: 2.6 + i * 0.5,
            delay: pt.delay,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: pt.left,
            top: pt.top,
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: '#fff3cc',
            boxShadow: '0 0 8px 2px rgba(230, 184, 106, 0.7)',
            zIndex: 1,
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Subtle Moon Glow Halo */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.35, 0.7, 0.35] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          left: '67.5%',
          top: '5%',
          width: '84px',
          height: '84px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255, 246, 224, 0.38) 0%, transparent 72%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Right-Side Clean Backdrop Panel */}
      <div
        aria-hidden="true"
        className="hero-right-scrim"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(90deg, rgba(10, 11, 14, 0.04) 0%, rgba(10, 11, 14, 0.08) 52%, rgba(10, 11, 14, 0.82) 66%, rgba(10, 11, 14, 0.94) 100%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Foreground Grid */}
      <div
        className="hero-grid"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '2.5rem 1.75rem',
          display: 'grid',
          gridTemplateColumns: '1.15fr minmax(min(100%, 440px), 0.85fr)',
          gap: '2rem',
          alignItems: 'center',
        }}
      >
        {/* Left/Center Zone: Completely Open for Character, Desk & Eiffel Tower */}
        <div className="hero-left-open" style={{ minHeight: '460px' }} aria-hidden="true" />

        {/* Right Zone: Clean Interactive Identity, Tagline & Action Buttons */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          style={{
            padding: '1.75rem 1.85rem',
            borderRadius: '24px',
            background: 'rgba(13, 14, 17, 0.72)',
            border: '1px solid var(--border-gold)',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
          }}
        >
          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(2.35rem, 4.2vw, 3.6rem)',
              lineHeight: 1.04,
              margin: '0 0 0.5rem',
              color: 'var(--cream)',
              letterSpacing: '0.03em',
            }}
          >
            {PROFILE.name}
          </h1>

          <p
            className="font-display"
            style={{
              fontStyle: 'italic',
              fontSize: '1.35rem',
              color: 'var(--gold-soft)',
              margin: '0 0 1rem',
            }}
          >
            Ideas, meet execution.
          </p>

          <div
            style={{
              height: '1px',
              width: '100%',
              background: 'linear-gradient(90deg, var(--gold), transparent)',
              marginBottom: '1rem',
            }}
          />

          <p
            style={{
              margin: '0 0 0.35rem',
              fontSize: '1.05rem',
              fontWeight: 700,
              color: 'var(--cream)',
            }}
          >
            {PROFILE.degree}
          </p>

          <p
            style={{
              margin: '0 0 1.45rem',
              fontSize: '0.9rem',
              fontWeight: 600,
              color: 'var(--gold)',
            }}
          >
            AI &amp; Machine Learning | Data Analytics | Software Development
          </p>

          {/* Row 1: Primary CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginBottom: '0.85rem' }}>
            <a
              href="#about"
              className="btn-gold"
              style={{ padding: '0.72rem 1.25rem', fontSize: '0.88rem' }}
            >
              <Compass size={16} /> Explore My World
            </a>

            <a
              href="#projects"
              className="btn-outline-gold"
              style={{ padding: '0.72rem 1.15rem', fontSize: '0.88rem' }}
            >
              View Projects <ArrowDownRight size={16} />
            </a>
          </div>

          {/* Row 2: GitHub, LinkedIn, Download Resume */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.6rem' }}>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="btn-outline-gold"
              style={{ padding: '0.58rem 0.9rem', fontSize: '0.82rem' }}
            >
              <Github size={15} /> GitHub
            </a>

            <span
              title="LinkedIn URL pending confirmation"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.56rem 0.88rem',
                borderRadius: '999px',
                border: '1px dashed var(--border-gold)',
                color: 'var(--cream-muted)',
                fontSize: '0.8rem',
                fontWeight: 600,
              }}
            >
              <Linkedin size={14} /> LinkedIn (Pending)
            </span>

            <a
              href={resumeExists === false ? '#resume' : PROFILE.resumePath}
              download={resumeExists === false ? undefined : 'Abinaya_GC_Resume.pdf'}
              className="btn-outline-gold"
              style={{ padding: '0.58rem 0.9rem', fontSize: '0.82rem' }}
            >
              <Download size={15} /> Resume
            </a>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 980px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-left-open {
            min-height: 240px !important;
          }
          .hero-right-scrim {
            background: linear-gradient(180deg, rgba(10,11,14,0.18) 0%, rgba(10,11,14,0.82) 100%) !important;
          }
        }
      `}</style>
    </section>
  );
}
