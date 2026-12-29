import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILL_CATEGORIES, SKILLS } from '../data/skills';
import type { SkillCategory } from '../types';
import { SectionHeader } from '../components/ui/SectionHeader';
import { SkillIcon } from '../components/ui/SkillIcon';
import { cn } from '../utils';

const CATEGORY_CODE: Record<Exclude<SkillCategory, 'All'>, string> = {
  Languages: 'LANG',
  Backend: 'BACK',
  Cloud: 'CLD',
  'DevOps & Infrastructure': 'OPS',
  Databases: 'DB',
  Tools: 'TOOL',
};

const BRAND_HOVER_BORDER: Record<string, string> = {
  java: '#E76F00',
  javascript: '#F7DF1E',
  typescript: '#3178C6',
  python: '#3776AB',
  spring: '#6DB33F',
  node: '#539E43',
  express: '#D4D9DF',
  aws: '#FF9900',
  docker: '#2496ED',
  kubernetes: '#326CE5',
  jenkins: '#D24939',
  terraform: '#7B42BC',
  argocd: '#EF7B4D',
  prometheus: '#E6522C',
  grafana: '#F46800',
  postgres: '#336791',
  mongo: '#47A248',
  redis: '#DC382D',
  supabase: '#3ECF8E',
  git: '#F05032',
  github: '#F0F2F5',
  linux: '#FCC624',
  postman: '#FF6C37',
};

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [alfredInJenkins, setAlfredInJenkins] = useState(false);
  const jenkinsSlotRef = useRef<HTMLDivElement>(null);

  const visibleSkills =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  // Sync whether Alfred currently occupies the Jenkins slot
  useEffect(() => {
    const onState = (e: Event) => {
      const detail = (e as CustomEvent<{ occupied: boolean }>).detail;
      setAlfredInJenkins(Boolean(detail?.occupied));
    };
    window.addEventListener('alfred-jenkins-occupied', onState);
    return () => window.removeEventListener('alfred-jenkins-occupied', onState);
  }, []);

  // Re-sync Alfred's dock immediately & as layout animation settles whenever category tab changes
  useEffect(() => {
    window.dispatchEvent(new Event('alfred-resync-dock'));
    const t1 = window.setTimeout(() => window.dispatchEvent(new Event('alfred-resync-dock')), 120);
    const t2 = window.setTimeout(() => window.dispatchEvent(new Event('alfred-resync-dock')), 280);
    const t3 = window.setTimeout(() => window.dispatchEvent(new Event('alfred-resync-dock')), 500);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [activeCategory]);

  return (
    <section
      id="skills"
      className="flex min-h-[calc(100svh-56px)] scroll-mt-14 items-center border-b border-border-main py-8 sm:py-10"
    >
      <div className="container-deck">
        <SectionHeader
          command="04 // MODULE_REGISTRY"
          title="Tech Stack"
          rightSlot={
            <span className="font-mono text-[11px] text-fg-muted">
              [{String(visibleSkills.length).padStart(2, '0')} MODULES LOADED]
            </span>
          }
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="no-scrollbar mb-5 flex items-center gap-0 overflow-x-auto border border-border-main bg-surface"
        >
          {SKILL_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'relative shrink-0 cursor-pointer border-r border-border-main px-4 py-2.5 font-mono text-[11px] tracking-[0.06em] uppercase transition-colors last:border-r-0',
                  isActive
                    ? 'bg-accent-soft text-accent'
                    : 'text-fg-muted hover:bg-surface-elevated hover:text-fg',
                )}
              >
                {category}
                {isActive && (
                  <motion.span
                    layoutId="skills-active-bar"
                    transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                    className="absolute right-0 bottom-0 left-0 h-[2px] bg-accent"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Exposed Matrix Grid with real logos revealing brand color on hover */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-px border border-border-main bg-border-main sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => {
              const isJenkins = skill.iconKey === 'jenkins';
              const isHovered = hoveredKey === skill.iconKey;
              const brandColor = BRAND_HOVER_BORDER[skill.iconKey];

              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  onMouseEnter={() => setHoveredKey(skill.iconKey)}
                  onMouseLeave={() => setHoveredKey(null)}
                  style={{
                    boxShadow:
                      isHovered && brandColor
                        ? `inset 0 -2px 0 0 ${brandColor}`
                        : 'none',
                  }}
                  className="spotlight-card group relative flex flex-col justify-between bg-surface p-3.5 transition-all duration-200 hover:bg-surface-elevated"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      ref={isJenkins ? jenkinsSlotRef : undefined}
                      data-alfred-jenkins-slot={isJenkins ? 'true' : undefined}
                      className="flex h-8 w-8 items-center justify-center"
                    >
                      <SkillIcon
                        iconKey={skill.iconKey}
                        name={skill.name}
                        className="h-6 w-6"
                        hiddenForAlfred={isJenkins && alfredInJenkins}
                      />
                    </div>
                    <span className="font-mono text-[9px] tracking-wider text-fg-muted transition-colors group-hover:text-fg-secondary">
                      [{CATEGORY_CODE[skill.category]}]
                    </span>
                  </div>

                  <p className="mt-3 flex items-center justify-between font-sans text-[13.5px] font-semibold tracking-[-0.01em] text-fg">
                    <span>{skill.name}</span>
                    {isJenkins && (
                      <span
                        className={cn(
                          'font-mono text-[9px] font-normal tracking-wider transition-opacity',
                          alfredInJenkins ? 'text-[#D24939] opacity-100' : 'text-fg-muted opacity-0 group-hover:opacity-100',
                        )}
                      >
                        ALFRED
                      </span>
                    )}
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
