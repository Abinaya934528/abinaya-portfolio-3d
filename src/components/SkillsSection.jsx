import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionParisBackdrop from './SectionParisBackdrop';

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleCategories =
    activeCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <section
      id="skills"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #13151a 0%, #0f1614 100%)',
      }}
    >
      <SectionParisBackdrop location="notredame" />

      <div className="section-shell">
        <span className="section-eyebrow">Notre-Dame Cathedral • Skills</span>
        <h2 className="section-heading">Tools, Languages &amp; Craft</h2>
        <p className="section-subtitle">
          Core competencies across programming, Artificial Intelligence, Machine Learning, Data
          Analytics, Web Development, Databases, and Development Tools.
        </p>

        {/* Interactive Filter Tabs */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginTop: '1.85rem',
            marginBottom: '2.1rem',
          }}
        >
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '999px',
              border: '1px solid var(--border-gold)',
              background: activeCategory === 'all' ? 'var(--gold)' : 'var(--charcoal-card)',
              color: activeCategory === 'all' ? '#110f0c' : 'var(--cream)',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '999px',
                border: '1px solid var(--border-gold)',
                background: activeCategory === cat.id ? cat.accent : 'var(--charcoal-card)',
                color: activeCategory === cat.id ? '#110f0c' : 'var(--cream)',
                fontWeight: 600,
                fontSize: '0.84rem',
                cursor: 'pointer',
              }}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '1.35rem',
          }}
        >
          {visibleCategories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="cinematic-card"
              style={{ padding: '1.5rem' }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '1rem',
                }}
              >
                <h3
                  className="font-display"
                  style={{ margin: 0, fontSize: '1.22rem', color: 'var(--cream)' }}
                >
                  {cat.title}
                </h3>
                <motion.span
                  animate={{ opacity: [0.55, 1, 0.55], scale: [0.9, 1.15, 0.9] }}
                  transition={{ repeat: Infinity, duration: 2.8, delay: idx * 0.25 }}
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    background: cat.accent,
                    boxShadow: `0 0 12px ${cat.accent}`,
                  }}
                />
              </div>

              {/* Subtle Animated Category Accent Line */}
              <div
                style={{
                  height: '2px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.06)',
                  marginBottom: '1rem',
                  overflow: 'hidden',
                }}
              >
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: idx * 0.08 }}
                  style={{
                    height: '100%',
                    background: `linear-gradient(90deg, ${cat.accent}, transparent)`,
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.05, y: -2 }}
                    style={{
                      padding: '0.45rem 0.85rem',
                      borderRadius: '12px',
                      background: 'rgba(13, 14, 17, 0.72)',
                      border: `1px solid ${cat.accent}44`,
                      color: 'var(--cream)',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      cursor: 'default',
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
