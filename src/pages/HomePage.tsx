import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Theme } from '../types';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { HeroSection } from '../sections/HeroSection';
import { AboutSection } from '../sections/AboutSection';
import { ExperienceSection } from '../sections/ExperienceSection';
import { ProjectsSection } from '../sections/ProjectsSection';
import { SkillsSection } from '../sections/SkillsSection';
import { GitHubActivitySection } from '../sections/GitHubActivitySection';
import { ContactSection } from '../sections/ContactSection';

interface HomePageProps {
  theme: Theme;
  onToggleTheme?: () => void;
  startTyping?: boolean;
}

export function HomePage({ theme, onToggleTheme, startTyping = true }: HomePageProps) {
  const { hash } = useLocation();

  useDocumentMeta({
    title: 'Sagar Jadhav // Backend, Cloud & Distributed Systems',
    description:
      'Engineering portfolio of Sagar Jadhav — B.E. AI & Data Science at VESIT, Mumbai. Backend engineering, cloud infrastructure, DevOps, and distributed systems.',
  });

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <HeroSection
        theme={theme}
        onToggleTheme={onToggleTheme}
        startTyping={startTyping}
      />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsSection />
      <GitHubActivitySection />
      <ContactSection />
    </motion.main>
  );
}
