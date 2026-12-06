import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  Award,
  BarChart3,
  Briefcase,
  Building2,
  Compass,
  Cpu,
  ExternalLink,
  Eye,
  Film,
  FlaskConical,
  GraduationCap,
  Landmark,
  Lightbulb,
  Music,
  ShoppingBag,
  Sprout,
  Terminal,
  Utensils,
  X,
} from 'lucide-react';
import { PROJECT_CONCEPTS, PROJECTS } from '../data/portfolioData';
import SectionParisBackdrop from './SectionParisBackdrop';

const CATEGORIES = ['All', 'AI / ML', 'Data Analytics', 'Web & Software', 'C Programming'];

// Individual 3D-inspired environment theme per project (never identical!)
const PROJECT_ENVIRONMENTS = {
  afmn: { label: 'Dark AI Research Lab', icon: Cpu, gradient: 'linear-gradient(135deg, #1b1710 0%, #10211c 100%)', color: '#e6b86a' },
  'academic-risk-tutor': { label: 'Academic Intelligence Studio', icon: GraduationCap, gradient: 'linear-gradient(135deg, #10211c 0%, #16181f 100%)', color: '#3e7c75' },
  'ai-travel-planner': { label: 'World Travel Destination', icon: Compass, gradient: 'linear-gradient(135deg, #211a12 0%, #13181c 100%)', color: '#e6b86a' },
  'movie-night-matcher': { label: 'Cinematic Movie Theatre', icon: Film, gradient: 'linear-gradient(135deg, #231612 0%, #121318 100%)', color: '#f5d89e' },
  'ai-resume-analyzer': { label: 'Career Alignment Studio', icon: Briefcase, gradient: 'linear-gradient(135deg, #131b1a 0%, #191b20 100%)', color: '#3e7c75' },
  'upi-analytics': { label: 'Digital Financial District', icon: Landmark, gradient: 'linear-gradient(135deg, #10211c 0%, #1c1912 100%)', color: '#e6b86a' },
  'linkedin-analytics': { label: 'Professional City Office', icon: Building2, gradient: 'linear-gradient(135deg, #15191e 0%, #10211c 100%)', color: '#3e7c75' },
  'ecommerce-analytics': { label: 'Virtual Shopping District', icon: ShoppingBag, gradient: 'linear-gradient(135deg, #221912 0%, #16181c 100%)', color: '#e6b86a' },
  'food-delivery-analytics': { label: 'City Culinary District', icon: Utensils, gradient: 'linear-gradient(135deg, #211812 0%, #121816 100%)', color: '#f5d89e' },
  'airbnb-analytics': { label: 'European Accommodation', icon: Building2, gradient: 'linear-gradient(135deg, #1b1713 0%, #14191e 100%)', color: '#e6b86a' },
  'personal-finance-dashboard': { label: 'Wealth Analytics Suite', icon: BarChart3, gradient: 'linear-gradient(135deg, #10211c 0%, #17191d 100%)', color: '#3e7c75' },
  'blood-bank': { label: 'Cinematic Medical Lab', icon: FlaskConical, gradient: 'linear-gradient(135deg, #241414 0%, #15171c 100%)', color: '#e6b86a' },
  'habit-garden': { label: 'Interactive Growth Terrace', icon: Sprout, gradient: 'linear-gradient(135deg, #0f2219 0%, #15171c 100%)', color: '#3e7c75' },
  'live-sports-tracker': { label: 'Night Sports Arena', icon: Activity, gradient: 'linear-gradient(135deg, #191b22 0%, #1d1811 100%)', color: '#e6b86a' },
  'campus-study-spot-finder': { label: 'University Campus', icon: GraduationCap, gradient: 'linear-gradient(135deg, #141a18 0%, #1b1712 100%)', color: '#f5d89e' },
};

function getProjectEnv(project) {
  return (
    PROJECT_ENVIRONMENTS[project.id] || {
      label: 'C Systems Terminal',
      icon: Terminal,
      gradient: 'linear-gradient(135deg, #14161b 0%, #10211c 100%)',
      color: '#e6b86a',
    }
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: '#0d0e11',
      }}
    >
      <SectionParisBackdrop location="louvre" />
      <div className="section-shell">
        <span className="section-eyebrow">Louvre Museum at Night • Projects</span>
        <h2 className="section-heading">Featured Engineering &amp; Analytics Work</h2>
        <p className="section-subtitle">
          Each project sits inside its own themed virtual environment. Click any project to inspect
          its problem statement, solution, and verified stack.
        </p>

        {/* Filter Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginTop: '1.85rem',
            marginBottom: '2.2rem',
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              style={{
                padding: '0.52rem 1.05rem',
                borderRadius: '999px',
                border: '1px solid var(--border-gold)',
                background: filter === cat ? 'var(--gold)' : 'var(--charcoal-card)',
                color: filter === cat ? '#110f0c' : 'var(--cream)',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))',
            gap: '1.5rem',
          }}
        >
          {filtered.map((project, idx) => {
            const env = getProjectEnv(project);
            const EnvIcon = env.icon;
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
                className="cinematic-card"
                style={{
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Individual Project Environment Header */}
                <div
                  style={{
                    height: '132px',
                    padding: '1.15rem 1.35rem',
                    background: env.gradient,
                    borderBottom: '1px solid var(--border-gold)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      right: '-14px',
                      top: '-14px',
                      width: '96px',
                      height: '96px',
                      borderRadius: '24px',
                      transform: 'rotate(20deg)',
                      background: `${env.color}18`,
                      border: `1px solid ${env.color}44`,
                    }}
                  />
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      zIndex: 1,
                    }}
                  >
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 600,
                        color: env.color,
                        background: 'rgba(13, 14, 17, 0.78)',
                        padding: '0.26rem 0.65rem',
                        borderRadius: '999px',
                        border: `1px solid ${env.color}44`,
                      }}
                    >
                      {env.label}
                    </span>
                    <EnvIcon size={19} style={{ color: env.color }} />
                  </div>

                  {project.badge && (
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: '#110f0c',
                        background: 'var(--gold)',
                        padding: '0.26rem 0.7rem',
                        borderRadius: '999px',
                        width: 'fit-content',
                        zIndex: 1,
                      }}
                    >
                      <Award size={14} /> {project.badge}
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div
                  style={{
                    padding: '1.35rem 1.4rem',
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1,
                    gap: '0.7rem',
                  }}
                >
                  <div>
                    <h3
                      className="font-display"
                      style={{ margin: 0, fontSize: '1.24rem', color: 'var(--cream)' }}
                    >
                      {project.title}
                    </h3>
                    <p
                      style={{
                        margin: '0.22rem 0 0',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        color: 'var(--gold)',
                      }}
                    >
                      {project.subtitle}
                    </p>
                  </div>

                  <p style={{ margin: 0, color: 'var(--cream-muted)', fontSize: '0.9rem', lineHeight: 1.58 }}>
                    {project.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto' }}>
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono"
                        style={{
                          fontSize: '0.72rem',
                          padding: '0.24rem 0.58rem',
                          borderRadius: '8px',
                          background: 'rgba(13, 14, 17, 0.75)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--cream)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', paddingTop: '0.35rem' }}>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="btn-gold"
                      style={{ padding: '0.52rem 0.95rem', fontSize: '0.82rem' }}
                    >
                      <Eye size={14} /> View Details
                    </button>

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-outline-gold"
                        style={{ padding: '0.52rem 0.95rem', fontSize: '0.82rem' }}
                      >
                        GitHub <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Concept Explorations */}
        <div style={{ marginTop: '3.2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '0.45rem' }}>
            <Lightbulb size={20} style={{ color: 'var(--gold)' }} />
            <h3
              className="font-display"
              style={{ margin: 0, fontSize: '1.45rem', color: 'var(--cream)' }}
            >
              Concept Explorations
            </h3>
          </div>
          <p style={{ margin: '0 0 1.25rem', color: 'var(--cream-muted)', fontSize: '0.92rem' }}>
            Early-stage ideas and concept explorations from my previous portfolio (not presented as
            completed builds).
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 230px), 1fr))',
              gap: '1rem',
            }}
          >
            {PROJECT_CONCEPTS.map((concept) => (
              <div key={concept.id} className="cinematic-card" style={{ padding: '1.15rem' }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: 'var(--teal)',
                    background: 'rgba(62, 124, 117, 0.16)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                  }}
                >
                  {concept.category}
                </span>
                <h4
                  className="font-display"
                  style={{ margin: '0.55rem 0 0.3rem', fontSize: '1.08rem', color: 'var(--cream)' }}
                >
                  {concept.title}
                </h4>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--cream-muted)', lineHeight: 1.5 }}>
                  {concept.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Project Details Popup Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            onClick={() => setSelectedProject(null)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 120,
              background: 'rgba(0, 0, 0, 0.78)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '1rem',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="cinematic-card"
              style={{
                width: '100%',
                maxWidth: '580px',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: '1.75rem',
                borderColor: 'var(--border-gold)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '1rem',
                  marginBottom: '1rem',
                }}
              >
                <div>
                  <span className="section-eyebrow">{selectedProject.category}</span>
                  <h3
                    className="font-display"
                    style={{ margin: '0.6rem 0 0.2rem', fontSize: '1.55rem', color: 'var(--cream)' }}
                  >
                    {selectedProject.title}
                  </h3>
                  <div style={{ fontWeight: 600, color: 'var(--gold)', fontSize: '0.94rem' }}>
                    {selectedProject.subtitle}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '50%',
                    border: '1px solid var(--border-gold)',
                    background: 'var(--charcoal)',
                    color: 'var(--cream)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    flexShrink: 0,
                  }}
                >
                  <X size={17} />
                </button>
              </div>

              <div style={{ display: 'grid', gap: '1rem' }}>
                <div
                  style={{
                    padding: '0.95rem 1.1rem',
                    borderRadius: '14px',
                    background: 'rgba(13, 14, 17, 0.72)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--gold)', marginBottom: '0.25rem' }}>
                    PROBLEM STATEMENT
                  </div>
                  <p style={{ margin: 0, fontSize: '0.93rem', color: 'var(--cream)', lineHeight: 1.55 }}>
                    {selectedProject.problemStatement}
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--cream-muted)', marginBottom: '0.25rem' }}>
                    DESCRIPTION &amp; SOLUTION
                  </div>
                  <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--cream-muted)', lineHeight: 1.65 }}>
                    {selectedProject.description}
                  </p>
                </div>

                <div
                  style={{
                    padding: '0.85rem 1rem',
                    borderRadius: '14px',
                    background: 'rgba(16, 33, 28, 0.65)',
                    border: '1px solid var(--border-gold)',
                    fontSize: '0.9rem',
                    color: 'var(--cream)',
                  }}
                >
                  <strong>Contribution:</strong> {selectedProject.contribution}
                </div>

                <div>
                  <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--cream-muted)', marginBottom: '0.45rem' }}>
                    TECHNOLOGIES
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {selectedProject.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono"
                        style={{
                          fontSize: '0.76rem',
                          padding: '0.3rem 0.7rem',
                          borderRadius: '999px',
                          background: 'rgba(13, 14, 17, 0.8)',
                          border: '1px solid var(--border-gold)',
                          color: 'var(--gold-soft)',
                          fontWeight: 600,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-gold"
                    >
                      Open GitHub Repository <ExternalLink size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="btn-outline-gold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
