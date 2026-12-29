import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleDashed,
  Clock,
  ExternalLink,
  Github,
} from 'lucide-react';
import { getAdjacentProjects, getProjectBySlug } from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ArchitectureDiagram } from '../components/ui/ArchitectureDiagram';
import { NotFoundPage } from './NotFoundPage';
import { cn } from '../utils';

function FeatureStatusBadge({ status }: { status?: 'implemented' | 'in-progress' | 'planned' }) {
  if (!status || status === 'implemented') {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 border border-[var(--teal-border)] bg-status-soft px-2 py-0.5 font-mono text-[9.5px] tracking-wider text-status uppercase">
        <CheckCircle2 className="h-3 w-3 text-status" />
        DONE
      </span>
    );
  }
  if (status === 'in-progress') {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 border border-[var(--amber-border)] bg-accent-soft px-2 py-0.5 font-mono text-[9.5px] tracking-wider text-accent uppercase">
        <Clock className="h-3 w-3" />
        WIP
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center gap-1 border border-dashed border-[var(--amber-border)] bg-bg px-2 py-0.5 font-mono text-[9.5px] tracking-wider text-fg-muted uppercase">
      <CircleDashed className="h-3 w-3 text-accent" />
      PLANNED
    </span>
  );
}

export default function ProjectDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  const { prev, next } = getAdjacentProjects(slug);

  useDocumentMeta({
    title: project
      ? `${project.title} // Case Study | Sagar Jadhav`
      : 'Project Not Found | Sagar Jadhav',
    description: project?.shortDescription,
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!project) {
    return <NotFoundPage message="This system case study could not be located." />;
  }

  return (
    <motion.main
      key={project.slug}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="pt-10 pb-16 sm:pt-14"
    >
      <div className="container-deck">
        {/* Back Breadcrumb */}
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 border border-border-main bg-surface px-3 py-1.5 font-mono text-[11px] tracking-wider text-fg-secondary uppercase transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>cd ../projects</span>
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-border-main pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.1em] uppercase">
            <span className="inline-flex items-center gap-2 text-accent">
              <span className="h-1.5 w-1.5 bg-accent" />
              PROC_{project.number} // {project.slug}.md
            </span>
            <span
              className={cn(
                'border px-2 py-0.5 text-[10px]',
                project.status === 'Completed'
                  ? 'border-[var(--teal-border)] bg-status-soft text-status'
                  : 'border-[var(--amber-border)] bg-accent-soft text-accent',
              )}
            >
              {project.status}
            </span>
          </div>

          <h1 className="mt-4 text-[36px] leading-[1.02] font-bold tracking-[-0.035em] text-fg uppercase sm:text-[52px]">
            {project.title}
          </h1>
          <p className="mt-3 max-w-[66ch] text-[17px] leading-[1.6] text-fg-secondary">
            {project.tagline}
          </p>

          {/* Status Disclaimer */}
          {project.statusNote && (
            <div className="mt-6 border-l-2 border-accent bg-accent-soft px-4 py-3 font-mono text-[12px] leading-relaxed text-fg-secondary">
              <span className="font-semibold text-accent uppercase">[STATUS_NOTE] </span>
              {project.statusNote}
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[var(--cta-bg)] px-5 py-2.5 font-mono text-[12px] font-semibold tracking-wider text-[var(--cta-fg)] uppercase transition-colors hover:bg-[var(--cta-hover)]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-border-strong bg-surface px-4 py-2.5 font-mono text-[12px] font-medium tracking-wider text-fg uppercase transition-colors hover:border-accent hover:text-accent"
              >
                <Github className="h-4 w-4" />
                <span>Source Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center border border-dashed border-border-main px-4 py-2.5 font-mono text-[11px] tracking-wider text-fg-muted uppercase">
                REPO: PRIVATE / PENDING
              </span>
            )}
          </div>

          {/* Meta Spec Strip */}
          <div className="mt-8 grid grid-cols-1 border border-border-main bg-surface font-mono sm:grid-cols-3">
            <div className="border-b border-border-main p-4 sm:border-r sm:border-b-0">
              <p className="text-[10px] tracking-widest text-fg-muted uppercase">ROLE_SCOPE</p>
              <p className="mt-1 font-sans text-[14px] font-semibold text-fg">{project.role}</p>
            </div>
            <div className="border-b border-border-main p-4 sm:border-r sm:border-b-0">
              <p className="text-[10px] tracking-widest text-fg-muted uppercase">FOCUS_DOMAINS</p>
              <p className="mt-1 font-sans text-[13.5px] text-fg-secondary">
                {project.focusAreas.join(' · ')}
              </p>
            </div>
            <div className="p-4">
              <p className="text-[10px] tracking-widest text-fg-muted uppercase">STATE</p>
              <p className="mt-1 text-[13px] font-medium text-accent uppercase">{project.status}</p>
            </div>
          </div>
        </header>

        {/* Body Sections */}
        <div className="mt-12 space-y-14">
          {/* 01 Overview */}
          <section>
            <h2 className="mb-3 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
              01 // OVERVIEW
            </h2>
            <p className="max-w-[78ch] text-[15.5px] leading-[1.78] text-fg-secondary">
              {project.overview}
            </p>
          </section>

          {/* 02 & 03 Problem & Solution */}
          <section className="grid grid-cols-1 gap-px border border-border-main bg-border-main md:grid-cols-2">
            <div className="bg-surface p-6">
              <h2 className="mb-3 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
                02 // PROBLEM
              </h2>
              <p className="text-[14.5px] leading-[1.72] text-fg-secondary">{project.problem}</p>
            </div>
            <div className="bg-surface p-6">
              <h2 className="mb-3 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
                03 // SOLUTION
              </h2>
              <p className="text-[14.5px] leading-[1.72] text-fg-secondary">{project.solution}</p>
            </div>
          </section>

          {/* 04 System Architecture */}
          <section>
            <h2 className="mb-4 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
              04 // SYSTEM_ARCHITECTURE
            </h2>
            <div className="space-y-6">
              <ArchitectureDiagram data={project.architecture} />
              {project.secondaryArchitecture && (
                <ArchitectureDiagram data={project.secondaryArchitecture} />
              )}
            </div>
          </section>

          {/* 05 Features */}
          <section>
            <h2 className="mb-4 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
              05 // CAPABILITIES
            </h2>
            <div className="grid grid-cols-1 gap-px border border-border-main bg-border-main md:grid-cols-2">
              {project.features.map((feat) => (
                <div key={feat.title} className="flex flex-col bg-surface p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[15px] font-semibold text-fg">{feat.title}</h3>
                    <FeatureStatusBadge status={feat.status} />
                  </div>
                  <p className="mt-2 text-[13.5px] leading-[1.65] text-fg-secondary">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 06 Tech Stack */}
          <section>
            <h2 className="mb-3 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
              06 // TECH_STACK
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="border border-border-main bg-surface px-3 py-1.5 font-mono text-[11.5px] text-fg-secondary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* 07 Engineering Decisions */}
          <section>
            <h2 className="mb-4 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
              07 // ENGINEERING_DECISIONS
            </h2>
            <div className="space-y-4">
              {project.engineeringDecisions.map((item, i) => (
                <div
                  key={item.title}
                  className="hud-corners border border-border-main bg-surface p-5 sm:p-6"
                >
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[12px] font-semibold text-accent">
                      ADR_0{i + 1}
                    </span>
                    <h3 className="text-[16px] font-bold text-fg">{item.title}</h3>
                  </div>
                  <dl className="mt-4 grid grid-cols-1 gap-4 text-[13.5px] leading-[1.65] md:grid-cols-3">
                    <div>
                      <dt className="font-mono text-[10px] tracking-widest text-fg-muted uppercase">
                        CONTEXT
                      </dt>
                      <dd className="mt-1 text-fg-secondary">{item.context}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-widest text-accent uppercase">
                        DECISION
                      </dt>
                      <dd className="mt-1 text-fg">{item.decision}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-widest text-fg-muted uppercase">
                        TRADE_OFF
                      </dt>
                      <dd className="mt-1 text-fg-secondary">{item.tradeoff}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </section>

          {/* 08 Challenges & Trade-offs */}
          <section>
            <h2 className="mb-4 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
              08 // CHALLENGES_AND_TRADEOFFS
            </h2>
            <div className="divide-y divide-border-main border border-border-main bg-surface">
              {project.challengesAndTradeoffs.map((row) => (
                <div key={row.challenge} className="p-5">
                  <h3 className="text-[14.5px] font-semibold text-fg">{row.challenge}</h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.68] text-fg-secondary">
                    {row.approach}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 09 Implementation Details */}
          <section>
            <h2 className="mb-4 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
              09 // IMPLEMENTATION_NOTES
            </h2>
            <div className="space-y-5">
              {project.implementationDetails.map((block) => (
                <div key={block.heading} className="border border-border-main bg-surface p-5 sm:p-6">
                  <h3 className="text-[15px] font-bold text-fg">{block.heading}</h3>
                  <ul className="mt-3 space-y-2 text-[14px] leading-[1.65] text-fg-secondary">
                    {block.points.map((pt, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  {block.snippet && (
                    <div className="mt-5 border border-border-main bg-bg">
                      <div className="border-b border-border-subtle bg-surface-elevated px-3.5 py-1.5 font-mono text-[10.5px] text-fg-muted">
                        {block.snippet.filename}
                      </div>
                      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed text-accent/95">
                        <code>{block.snippet.code}</code>
                      </pre>
                    </div>
                  )}
                </div>
              ))}

              {project.previewImage && (
                <figure className="hud-corners overflow-hidden border border-border-main bg-surface">
                  <img
                    src={project.previewImage}
                    alt={`${project.title} verified Jenkins CI pipeline stages run #115`}
                    loading="lazy"
                    className="block w-full bg-white"
                  />
                  <figcaption className="border-t border-border-main bg-surface-elevated px-4 py-2.5 font-mono text-[11px] text-fg-muted">
                    VERIFIED_ARTIFACT :: Jenkins pipeline run #115 — 11 stages green in 35s
                  </figcaption>
                </figure>
              )}
            </div>
          </section>

          {/* 10 Learnings */}
          <section>
            <h2 className="mb-3 font-mono text-[11.5px] tracking-[0.14em] text-accent uppercase">
              10 // TAKEAWAYS
            </h2>
            <ul className="divide-y divide-border-subtle border border-border-main bg-surface text-[14px] leading-[1.68] text-fg-secondary">
              {project.learnings.map((item, i) => (
                <li key={i} className="flex gap-4 p-4 sm:px-5">
                  <span className="font-mono text-[12px] font-semibold text-accent">
                    [0{i + 1}]
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {project.repoNote && (
              <p className="mt-3 font-mono text-[11px] text-fg-muted">{project.repoNote}</p>
            )}
          </section>

          {/* Adjacent Project Navigation */}
          <nav
            aria-label="Adjacent projects"
            className="grid grid-cols-1 gap-4 border-t border-border-main pt-8 sm:grid-cols-2"
          >
            {prev && (
              <Link
                to={`/projects/${prev.slug}`}
                className="group flex flex-col border border-border-main bg-surface p-5 transition-colors hover:border-accent"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-wider text-fg-muted uppercase">
                  <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
                  PREV_SYSTEM
                </span>
                <span className="mt-1.5 text-[18px] font-bold text-fg group-hover:text-accent">
                  {prev.title}
                </span>
                <span className="font-mono text-[11px] text-fg-muted">PROC_{prev.number}</span>
              </Link>
            )}
            {next && (
              <Link
                to={`/projects/${next.slug}`}
                className="group flex flex-col items-end border border-border-main bg-surface p-5 text-right transition-colors hover:border-accent"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] tracking-wider text-fg-muted uppercase">
                  NEXT_SYSTEM
                  <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-1.5 text-[18px] font-bold text-fg group-hover:text-accent">
                  {next.title}
                </span>
                <span className="font-mono text-[11px] text-fg-muted">PROC_{next.number}</span>
              </Link>
            )}
          </nav>
        </div>
      </div>
    </motion.main>
  );
}
