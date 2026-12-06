import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Real Paris night landmark photography URLs (with graceful dark atmospheric fallback)
const PARIS_LANDMARKS = {
  montmartre: {
    title: 'Montmartre Streets at Night',
    url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '18%',
    glowTop: '32%',
  },
  sacrecoeur: {
    title: 'Sacré-Cœur Basilica at Night',
    url: 'https://images.unsplash.com/photo-1550340499-a6c60fc8287c?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '78%',
    glowTop: '24%',
  },
  notredame: {
    title: 'Notre-Dame Cathedral at Night',
    url: 'https://images.unsplash.com/photo-1478391679764-b2d8b3cd1e94?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '25%',
    glowTop: '28%',
  },
  louvre: {
    title: 'Louvre Museum at Night',
    url: 'https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '52%',
    glowTop: '45%',
  },
  champselysees: {
    title: 'Champs-Élysées at Night',
    url: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '70%',
    glowTop: '38%',
  },
  arcdetriomphe: {
    title: 'Arc de Triomphe at Night',
    url: 'https://images.unsplash.com/photo-1509439581779-6298f75bf6e5?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '62%',
    glowTop: '30%',
  },
  versailles: {
    title: 'Palace of Versailles at Night',
    url: 'https://images.unsplash.com/photo-1590579491624-f98f36d4c763?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '36%',
    glowTop: '34%',
  },
  orsay: {
    title: "Musée d'Orsay at Night",
    url: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '74%',
    glowTop: '32%',
  },
  seine: {
    title: 'Seine River Cruise at Night',
    url: 'https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '50%',
    glowTop: '40%',
  },
  pariswalk: {
    title: 'Paris Evening Boulevard',
    url: 'https://images.unsplash.com/photo-1503917988258-f87a78e3c995?auto=format&fit=crop&w=1800&q=80',
    glowLeft: '30%',
    glowTop: '36%',
  },
};

export default function SectionParisBackdrop({ location = 'louvre' }) {
  const landmark = PARIS_LANDMARKS[location] || PARIS_LANDMARKS.louvre;
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {!imgFailed && (
        <motion.img
          src={landmark.url}
          alt={landmark.title}
          onError={() => setImgFailed(true)}
          animate={{ scale: [1.03, 1.1, 1.03], x: [0, -14, 0] }}
          transition={{ repeat: Infinity, duration: 28, ease: 'easeInOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center',
            opacity: 0.45,
          }}
        />
      )}

      {/* Animated Warm Golden Streetlamp / Landmark Glow Pulse */}
      <motion.div
        animate={{ opacity: [0.3, 0.65, 0.3], scale: [0.95, 1.12, 0.95] }}
        transition={{ repeat: Infinity, duration: 6.5, ease: 'easeInOut' }}
        style={{
          position: 'absolute',
          left: landmark.glowLeft,
          top: landmark.glowTop,
          width: '360px',
          height: '360px',
          transform: 'translate(-50%, -50%)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(230, 184, 106, 0.22) 0%, rgba(230, 184, 106, 0.04) 55%, transparent 75%)',
          filter: 'blur(26px)',
        }}
      />

      {/* Balanced readability overlay so Paris landmarks remain visible */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(13, 14, 17, 0.7) 0%, rgba(13, 14, 17, 0.54) 50%, rgba(13, 14, 17, 0.84) 100%)',
        }}
      />
    </div>
  );
}
