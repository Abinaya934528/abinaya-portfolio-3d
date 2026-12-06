import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import SectionParisBackdrop from './SectionParisBackdrop';

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please enter a subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  return (
    <section
      id="contact"
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(180deg, #12141a 0%, #090a0d 100%)',
      }}
    >
      <SectionParisBackdrop location="seine" />

      <div className="section-shell">
        <span className="section-eyebrow">Seine River Cruise at Night • Contact</span>
        <h2 className="section-heading">Let’s Connect &amp; Build Together</h2>
        <p className="section-subtitle">
          Open to AI/ML, Data Analytics, and Software Development internships, collaborations, and
          meaningful technology projects.
        </p>

        <div
          style={{
            marginTop: '2.3rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: '1.75rem',
          }}
        >
          {/* Verified Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="cinematic-card"
            style={{ padding: '1.75rem', display: 'grid', gap: '1rem', alignContent: 'start' }}
          >
            <h3
              className="font-display"
              style={{ margin: 0, fontSize: '1.35rem', color: 'var(--cream)' }}
            >
              Direct Channels
            </h3>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              style={contactLinkStyle}
            >
              <Github size={18} style={{ color: 'var(--gold)' }} />
              <span>github.com/ab19536</span>
            </a>

            <a href={`mailto:${PROFILE.email}`} style={contactLinkStyle}>
              <Mail size={18} style={{ color: 'var(--gold)' }} />
              <span>{PROFILE.email}</span>
            </a>

            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} style={contactLinkStyle}>
              <Phone size={18} style={{ color: 'var(--teal)' }} />
              <span>{PROFILE.phone}</span>
            </a>

            <div
              style={{
                ...contactLinkStyle,
                borderStyle: 'dashed',
                color: 'var(--cream-muted)',
              }}
            >
              <Linkedin size={18} />
              <span>LinkedIn — URL will be added once confirmed</span>
            </div>
          </motion.div>

          {/* Contact Form with Validation */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.08 }}
            className="cinematic-card"
            style={{ padding: '1.75rem' }}
          >
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <CheckCircle2 size={40} style={{ color: 'var(--gold)', marginBottom: '0.75rem' }} />
                <h3
                  className="font-display"
                  style={{ margin: '0 0 0.4rem', fontSize: '1.35rem', color: 'var(--cream)' }}
                >
                  Message Validated!
                </h3>
                <p style={{ margin: '0 0 1.2rem', color: 'var(--cream-muted)', fontSize: '0.94rem' }}>
                  Thank you for reaching out. You can also connect directly via{' '}
                  <strong style={{ color: 'var(--gold)' }}>{PROFILE.email}</strong> or GitHub.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="btn-outline-gold"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.95rem' }} noValidate>
                <div>
                  <label style={labelStyle}>Your Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Enter your name"
                    style={inputStyle}
                  />
                  {errors.name && <div style={errorStyle}>{errors.name}</div>}
                </div>
                <div>
                  <label style={labelStyle}>Your Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com"
                    style={inputStyle}
                  />
                  {errors.email && <div style={errorStyle}>{errors.email}</div>}
                </div>
                <div>
                  <label style={labelStyle}>Subject</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
                    placeholder="Internship, Collaboration, or Project Inquiry"
                    style={inputStyle}
                  />
                  {errors.subject && <div style={errorStyle}>{errors.subject}</div>}
                </div>
                <div>
                  <label style={labelStyle}>Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Tell me about your project or opportunity..."
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                  {errors.message && <div style={errorStyle}>{errors.message}</div>}
                </div>
                <button type="submit" className="btn-gold" style={{ justifySelf: 'start' }}>
                  <Send size={16} /> Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const contactLinkStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: '0.75rem',
  padding: '0.85rem 1rem',
  borderRadius: '14px',
  background: 'rgba(13, 14, 17, 0.72)',
  border: '1px solid var(--border-subtle)',
  textDecoration: 'none',
  color: 'var(--cream)',
  fontWeight: 600,
  fontSize: '0.93rem',
};

const labelStyle = {
  display: 'block',
  fontSize: '0.84rem',
  fontWeight: 600,
  color: 'var(--cream)',
  marginBottom: '0.35rem',
};

const inputStyle = {
  width: '100%',
  padding: '0.72rem 0.9rem',
  borderRadius: '12px',
  border: '1px solid var(--border-gold)',
  background: 'rgba(13, 14, 17, 0.85)',
  color: 'var(--cream)',
  fontFamily: 'var(--font-sans)',
  fontSize: '0.92rem',
  outline: 'none',
};

const errorStyle = {
  marginTop: '0.3rem',
  fontSize: '0.8rem',
  color: '#f28b82',
  fontWeight: 600,
};
