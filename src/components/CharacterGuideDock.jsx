import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const POSE_MESSAGES = {
  wave: 'Eiffel Tower & Trocadéro',
  coding: 'Louvre Pyramid & Skills',
  explaining: 'Paris Project Worlds',
  celebrating: 'Arc de Triomphe Trophies',
  reading: 'Sorbonne Campus',
  certificate: 'Paris Art Gallery',
};

export default function CharacterGuideDock({
  visible,
  pose,
  activeSectionLabel,
}) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: 80,
            background: 'rgba(21, 23, 28, 0.95)',
            border: '1px solid var(--border-gold)',
            borderRadius: '20px',
            padding: '0.75rem 1rem',
            boxShadow: '0 18px 42px -12px rgba(0, 0, 0, 0.75)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            maxWidth: '300px',
          }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '11px',
              background: '#1f4e79',
              color: '#ffffff',
              border: '1px solid var(--border-gold)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: '0.85rem',
              flexShrink: 0,
            }}
          >
            AG
          </div>

          <div style={{ minWidth: 0, flexGrow: 1 }}>
            <div
              className="font-mono"
              style={{
                fontSize: '0.67rem',
                textTransform: 'uppercase',
                letterSpacing: '0.07em',
                color: 'var(--gold)',
                fontWeight: 700,
              }}
            >
              {activeSectionLabel}
            </div>
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 600,
                color: 'var(--cream)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {POSE_MESSAGES[pose] || POSE_MESSAGES.wave}
            </div>
          </div>

          <a
            href="#home"
            aria-label="Back to Paris Home"
            title="Back to Paris Home"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: '1px solid var(--border-gold)',
              background: 'var(--charcoal)',
              color: 'var(--cream)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <ArrowUp size={14} />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
