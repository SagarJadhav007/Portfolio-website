import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ProjectPreview } from '../components/ui/ProjectPreview';

export function ProjectsSection() {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  return (
    <section
      id="projects"
      className="scroll-mt-14 border-b border-border-main py-10 sm:py-12"
    >
      <div className="container-deck">
        <SectionHeader
          command="03 // DEPLOYED_SYSTEMS"
          title="Projects"
          rightSlot={
            <span className="font-mono text-[11px] text-fg-muted">
              [0{PROJECTS.length} INDEXED]
            </span>
          }
        />

        {/* Compact, scannable 2×2 project grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PROJECTS.map((project, index) => {
            const isHovered = hoveredSlug === project.slug;
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.26,
                  delay: (index % 2) * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredSlug(project.slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onFocus={() => setHoveredSlug(project.slug)}
                onBlur={() => setHoveredSlug(null)}
                className="hud-corners spotlight-card group flex flex-col border border-border-main bg-surface transition-colors duration-200 hover:border-accent/60"
              >
                {/* Compact Top Telemetry Bar */}
                <div className="flex items-center justify-between border-b border-border-main bg-surface-elevated px-3 py-1.5 font-mono text-[10px]">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="font-semibold text-fg-secondary transition-colors group-hover:text-accent">PROC_{project.number}</span>
                    <span className="text-border-strong">//</span>
                    <span className="truncate text-fg-muted">{project.domainLabel}</span>
                  </div>
                </div>

                {/* Blueprint Preview + Animated Hover Demo Reel */}
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={`Read ${project.title} case study`}
                  className="block aspect-[16/6.2] w-full overflow-hidden border-b border-border-main"
                >
                  <ProjectPreview
                    variant={project.previewVariant}
                    previewImage={project.previewImage}
                    hoverGif={project.hoverGif}
                    title={project.title}
                    isHovered={isHovered}
                  />
                </Link>

              {/* Compact Card Body */}
              <div className="flex flex-1 flex-col p-3.5">
                <Link
                  to={`/projects/${project.slug}`}
                  className="inline-flex items-center justify-between gap-2 text-[17px] font-bold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-fg-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                </Link>

                <p className="mt-1.5 line-clamp-2 flex-1 text-[13px] leading-[1.55] text-fg-secondary">
                  {project.shortDescription}
                </p>

                {/* Tech badges */}
                <div className="mt-3 flex flex-wrap gap-1">
                  {project.cardTech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="border border-border-main bg-bg px-1.5 py-0.5 font-mono text-[9.5px] text-fg-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="border border-border-subtle bg-bg/60 px-1.5 py-0.5 font-mono text-[9.5px] text-fg-muted">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Action Strip */}
                <div className="mt-3 flex items-center justify-between border-t border-border-subtle pt-2.5 font-mono">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="text-[10.5px] font-medium tracking-wider text-fg-secondary uppercase transition-colors hover:text-accent hover:underline"
                  >
                    CASE_STUDY -&gt;
                  </Link>

                  <div className="flex items-center gap-1.5">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        title="Source on GitHub"
                        className="flex h-6 w-6 items-center justify-center border border-border-main bg-bg text-fg-secondary transition-colors hover:border-accent hover:text-accent"
                      >
                        <Github className="h-3 w-3" />
                      </a>
                    ) : (
                      <span
                        title="Repository not public yet"
                        className="text-[9.5px] tracking-wider text-fg-muted uppercase"
                      >
                        PRIVATE
                      </span>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        title="Live demo"
                        className="flex h-6 w-6 items-center justify-center border border-border-main bg-bg text-fg-secondary transition-colors hover:border-accent hover:text-accent"
                      >
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
