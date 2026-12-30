import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, FileCode2, Folder, FolderOpen, MapPin } from 'lucide-react';
import { EXPERIENCE_FOLDERS } from '../data/experience';
import { SectionHeader } from '../components/ui/SectionHeader';
import { cn } from '../utils';

const KIND_BADGE = {
  WORK: 'ROLE',
  EDUCATION: 'DEGREE',
} as const;

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState<string>(EXPERIENCE_FOLDERS[0].id);
  const selected =
    EXPERIENCE_FOLDERS.find((f) => f.id === selectedId) ?? EXPERIENCE_FOLDERS[0];

  return (
    <section
      id="experience"
      className="flex min-h-[calc(100svh-56px)] scroll-mt-14 items-center border-b border-border-main py-8 sm:py-10"
    >
      <div className="container-deck">
        <SectionHeader
          command="02 // EXPERIENCE_ARCHIVE"
          title="Experience"
          rightSlot={
            <span className="font-mono text-[11px] text-fg-muted">
              [0{EXPERIENCE_FOLDERS.length} DIRECTORIES]
            </span>
          }
        />

        <div className="grid grid-cols-1 gap-px border border-border-main bg-border-main lg:grid-cols-12">
          {/* Left: Original Folder Explorer */}
          <div className="flex flex-col bg-surface lg:col-span-4">
            <div className="flex items-center justify-between border-b border-border-main bg-surface-elevated px-4 py-2.5 font-mono text-[10.5px] tracking-widest uppercase">
              <span className="text-fg-secondary">~/experience</span>
              <span className="text-fg-muted">LS -LA</span>
            </div>

            <div
              role="tablist"
              aria-label="Experience folders"
              className="no-scrollbar flex flex-row divide-x divide-border-subtle overflow-x-auto lg:flex-col lg:divide-x-0 lg:divide-y"
            >
              {EXPERIENCE_FOLDERS.map((folder, idx) => {
                const isActive = folder.id === selected.id;
                return (
                  <button
                    key={folder.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(folder.id)}
                    className={cn(
                      'group relative flex min-w-[220px] shrink-0 cursor-pointer flex-col gap-1.5 px-4 py-4 text-left transition-colors lg:w-full lg:min-w-0',
                      isActive
                        ? 'bg-accent-soft text-fg'
                        : 'text-fg-secondary hover:bg-surface-elevated/70 hover:text-fg',
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="exp-active-edge"
                        transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                        className="absolute right-0 bottom-0 left-0 h-[2px] bg-accent lg:top-0 lg:right-auto lg:bottom-0 lg:left-0 lg:h-auto lg:w-[2.5px]"
                      />
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex min-w-0 items-center gap-2 font-mono text-[12px] font-medium">
                        {isActive ? (
                          <FolderOpen className="h-4 w-4 shrink-0 text-accent" />
                        ) : (
                          <Folder className="h-4 w-4 shrink-0 text-fg-muted transition-colors group-hover:text-accent" />
                        )}
                        <span className="truncate">{folder.folderName}</span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        <img
                          src={folder.logo}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          className="h-4 w-4 object-contain"
                        />
                        <span className="font-mono text-[9.5px] text-fg-muted">
                          0{idx + 1}
                        </span>
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pl-6 font-mono text-[10px]">
                      <span
                        className={cn(
                          'truncate uppercase',
                          isActive ? 'text-accent' : 'text-fg-muted',
                        )}
                      >
                        {KIND_BADGE[folder.kind]}
                      </span>
                      <span className="shrink-0 text-fg-muted">{folder.period}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-auto hidden border-t border-border-subtle bg-bg/50 px-4 py-3 font-mono text-[10.5px] text-fg-muted lg:block">
              Select a folder to inspect details →
            </div>
          </div>

          {/* Right: Opened Folder Details */}
          <div className="hud-corners spotlight-card flex flex-col bg-bg lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-main bg-surface-elevated px-4 py-2.5 font-mono text-[10.5px]">
              <span className="inline-flex items-center gap-2 text-fg-secondary">
                <FileCode2 className="h-3.5 w-3.5 text-accent" />
                <span>~/experience/{selected.folderName}README.md</span>
              </span>
              <span className="border border-border-strong bg-bg px-2 py-0.5 text-[9.5px] tracking-wider text-fg-muted uppercase">
                {KIND_BADGE[selected.kind]}
              </span>
            </div>

            <div className="grid flex-1 p-5 sm:p-6">
              {/* Invisible sizer stack keeps the box height fixed to the tallest folder */}
              {EXPERIENCE_FOLDERS.map((folder) => (
                <div
                  key={`sizer-${folder.id}`}
                  aria-hidden="true"
                  className="pointer-events-none invisible col-start-1 row-start-1 select-none"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-5">
                    <div className="flex items-center gap-3.5">
                      <div className="h-10 w-10 shrink-0 border border-border-main" />
                      <div>
                        <p className="text-[22px] leading-tight font-bold tracking-[-0.02em] sm:text-[26px]">
                          {folder.companyName}
                        </p>
                        <p className="mt-0.5 text-[13.5px] font-medium">{folder.title}</p>
                        {folder.organization !== folder.companyName && (
                          <p className="mt-0.5 font-mono text-[11px]">{folder.organization}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-start gap-1 font-mono text-[11px] sm:items-end">
                      <span>{folder.period}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {folder.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 max-w-[66ch] text-[14.5px] leading-[1.72]">
                    {folder.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 text-[14px] leading-[1.65]">
                    {folder.highlights.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {folder.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-border-main px-2.5 py-1 font-mono text-[10.5px]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {folder.repoUrl && (
                      <span className="inline-flex shrink-0 items-center gap-1.5 border border-border-strong px-3 py-1.5 font-mono text-[11px]">
                        <span>VIEW_REPO</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              ))}

              <div className="col-start-1 row-start-1 flex flex-col">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={selected.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-1 flex-col"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-5">
                      <div className="flex items-center gap-3.5">
                        {/* Compact icon-only brand mark (no wordmark text) */}
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-border-main bg-surface p-1.5">
                          <img
                            src={selected.logo}
                            alt={selected.logoAlt}
                            className="h-full w-full object-contain"
                          />
                        </div>

                        <div className="min-w-0">
                          <h3 className="text-[22px] leading-tight font-bold tracking-[-0.02em] text-fg sm:text-[26px]">
                            {selected.companyName}
                          </h3>
                          <p className="mt-0.5 text-[13.5px] font-medium text-fg-secondary">
                            {selected.title}
                          </p>
                          {selected.organization !== selected.companyName && (
                            <p className="mt-0.5 font-mono text-[11px] text-fg-muted">
                              {selected.organization}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-col items-start gap-1 font-mono text-[11px] text-fg-muted sm:items-end">
                        <span className="text-fg-secondary">{selected.period}</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {selected.location}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 max-w-[66ch] text-[14.5px] leading-[1.72] text-fg-secondary">
                      {selected.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-[14px] leading-[1.65] text-fg-secondary">
                      {selected.highlights.map((item, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {selected.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-border-main bg-surface px-2.5 py-1 font-mono text-[10.5px] text-fg-secondary"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {selected.repoUrl && (
                        <a
                          href={selected.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 border border-border-strong bg-surface px-3 py-1.5 font-mono text-[11px] text-fg transition-colors hover:border-accent hover:text-accent"
                        >
                          <span>VIEW_REPO</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
