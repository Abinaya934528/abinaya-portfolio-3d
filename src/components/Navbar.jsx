import React, { useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Me', href: '#about' },
  { label: 'My Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Internships', href: '#internships' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Education', href: '#education' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(13, 14, 17, 0.92)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-gold)',
      }}
    >
      <div
        style={{
          maxWidth: '1320px',
          margin: '0 auto',
          padding: '0.8rem 1.35rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.85rem',
        }}
      >
        <a
          href="#home"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.55rem',
            textDecoration: 'none',
            color: 'var(--cream)',
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #e6b86a 0%, #c79040 100%)',
              color: '#110f0c',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Sparkles size={16} />
          </span>
          <span className="font-display" style={{ fontWeight: 700, fontSize: '1.05rem', letterSpacing: '0.03em' }}>
            {PROFILE.name}
          </span>
        </a>

        <nav
          aria-label="Primary Navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.95rem',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
          className="desktop-nav"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{
                textDecoration: 'none',
                color: 'var(--cream-muted)',
                fontSize: '0.83rem',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--gold)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--cream-muted)')}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          style={{
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            border: '1px solid var(--border-gold)',
            background: 'var(--charcoal-card)',
            color: 'var(--cream)',
            cursor: 'pointer',
          }}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <div
          style={{
            padding: '0.75rem 1.35rem 1.2rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.55rem',
            background: 'var(--charcoal-elevated)',
          }}
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              style={{
                textDecoration: 'none',
                color: 'var(--cream)',
                background: 'var(--charcoal-card)',
                border: '1px solid var(--border-gold)',
                padding: '0.42rem 0.85rem',
                borderRadius: '999px',
                fontSize: '0.82rem',
                fontWeight: 600,
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 1080px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: inline-flex !important; }
        }
      `}</style>
    </header>
  );
}
