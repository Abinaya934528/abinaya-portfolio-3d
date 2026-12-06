import React, { useEffect, useState } from 'react';
import EntryCover from './components/EntryCover';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import JourneySection from './components/JourneySection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import InternshipsSection from './components/InternshipsSection';
import AchievementsSection from './components/AchievementsSection';
import CertificatesSection from './components/CertificatesSection';
import EducationSection from './components/EducationSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import CharacterGuideDock from './components/CharacterGuideDock';
import ParisAtmosphereOverlay from './components/ParisAtmosphereOverlay';
import { useParisAudioEngine } from './hooks/useParisAudioEngine';
import { PROFILE } from './data/portfolioData';

const SECTION_POSE_MAP = {
  home: { pose: 'wave', label: 'Eiffel Tower & Trocadéro' },
  about: { pose: 'wave', label: 'Montmartre Streets' },
  journey: { pose: 'explaining', label: 'Sacré-Cœur Basilica' },
  skills: { pose: 'coding', label: 'Notre-Dame Cathedral' },
  projects: { pose: 'explaining', label: 'Louvre Museum' },
  internships: { pose: 'coding', label: 'Champs-Élysées' },
  achievements: { pose: 'celebrating', label: 'Arc de Triomphe' },
  certificates: { pose: 'certificate', label: 'Palace of Versailles' },
  education: { pose: 'reading', label: "Musée d'Orsay" },
  resume: { pose: 'certificate', label: 'Paris Workspace' },
  contact: { pose: 'wave', label: 'Seine River Cruise' },
};

export default function App() {
  const [entered, setEntered] = useState(false);
  const [pose, setPose] = useState('wave');
  const [activeSection, setActiveSection] = useState('home');
  const [showGuideDock, setShowGuideDock] = useState(false);

  const { playGreeting } = useParisAudioEngine(activeSection);

  const handleOpenPortfolio = () => {
    setEntered(true);
    // Real user click gesture unlocks audible female welcome voice immediately
    playGreeting();
  };

  useEffect(() => {
    if (!entered) return undefined;
    const sectionIds = Object.keys(SECTION_POSE_MAP);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            setActiveSection(id);
            setShowGuideDock(id !== 'home');
            if (SECTION_POSE_MAP[id]) {
              setPose(SECTION_POSE_MAP[id].pose);
            }
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [entered]);

  return (
    <>
      <EntryCover visible={!entered} onEnter={handleOpenPortfolio} />
      <ParisAtmosphereOverlay />
      <Navbar />

      <main style={{ position: 'relative', zIndex: 2 }}>
        <HeroSection />
        <AboutSection />
        <JourneySection />
        <SkillsSection />
        <ProjectsSection />
        <InternshipsSection />
        <AchievementsSection />
        <CertificatesSection />
        <EducationSection />
        <ResumeSection />
        <ContactSection />
      </main>

      <CharacterGuideDock
        visible={entered && showGuideDock}
        pose={pose}
        activeSectionLabel={SECTION_POSE_MAP[activeSection]?.label || 'Paris Night'}
      />

      <footer
        style={{
          position: 'relative',
          zIndex: 2,
          background: '#08090c',
          borderTop: '1px solid var(--border-gold)',
          color: 'var(--cream-muted)',
          padding: '2rem 1.5rem',
          textAlign: 'center',
          fontSize: '0.88rem',
        }}
      >
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()} <strong style={{ color: 'var(--gold)' }}>{PROFILE.name}</strong> — “Ideas, meet execution.”
        </p>
      </footer>
    </>
  );
}
