import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function EntryCover({ visible, onEnter }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="button"
          tabIndex={0}
          aria-label="Open Abinaya G C Portfolio"
          onClick={onEnter}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onEnter();
          }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.65, ease: 'easeInOut' } }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 999,
            background:
              'radial-gradient(circle at 50% 40%, rgba(230, 184, 106, 0.12) 0%, rgba(13, 14, 17, 0.98) 65%, #08090c 100%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '2rem',
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          {/* Subtle Eiffel Tower Background Silhouette */}
          <img
            src="/photos/paris-eiffel-skyline.jpg"
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.28,
              pointerEvents: 'none',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            style={{
              position: 'relative',
              zIndex: 2,
              maxWidth: '620px',
              padding: '2.75rem 2.25rem',
              borderRadius: '28px',
              background: 'rgba(13, 14, 17, 0.76)',
              border: '1px solid var(--border-gold)',
              boxShadow: '0 28px 70px rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(10px)',
            }}
          >
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.78rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--gold)',
                marginBottom: '1rem',
              }}
            >
              <Sparkles size={14} /> Interactive Paris Night Portfolio
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 5.5vw, 4rem)',
                lineHeight: 1.05,
                margin: '0 0 0.55rem',
                color: 'var(--cream)',
                letterSpacing: '0.04em',
              }}
            >
              {PROFILE.name}
            </h1>

            <div
              className="font-mono"
              style={{
                fontSize: '0.95rem',
                letterSpacing: '0.26em',
                color: 'var(--gold-soft)',
                marginBottom: '1rem',
              }}
            >
              PORTFOLIO
            </div>

            <p
              className="font-display"
              style={{
                fontStyle: 'italic',
                fontSize: '1.15rem',
                color: 'var(--cream-muted)',
                margin: '0 0 2rem',
              }}
            >
              “Ideas, meet execution.”
            </p>

            <motion.span
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-gold"
              style={{ padding: '0.9rem 2rem', fontSize: '0.98rem' }}
            >
              Open Portfolio <ArrowRight size={18} />
            </motion.span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
