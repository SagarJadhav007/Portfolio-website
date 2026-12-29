import { motion } from 'framer-motion';
import { TIMELINE_ENTRIES } from '../data/timeline';
import { SectionHeader } from '../components/ui/SectionHeader';

const TYPE_LABEL = {
  education: 'EDUCATION',
  'project-focus': 'FOCUS_TRACK',
  experience: 'EXPERIENCE',
  certification: 'CERT',
} as const;

export function TimelineSection() {
  return (
    <section id="timeline" className="scroll-mt-16 border-b border-border-main py-16 sm:py-20">
      <div className="container-deck">
        <SectionHeader command="05 // EXECUTION_LOG" title="Education & Focus" />

        <div className="divide-y divide-border-main border border-border-main bg-surface">
          {TIMELINE_ENTRIES.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.28,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 gap-4 p-5 transition-colors hover:bg-surface-elevated/60 md:grid-cols-12 md:p-6"
            >
              <div className="flex items-start gap-3 font-mono md:col-span-3">
                <span className="text-[12px] font-semibold text-accent">
                  [0{idx + 1}]
                </span>
                <div>
                  <p className="text-[11px] font-medium tracking-wider text-fg">
                    {TYPE_LABEL[entry.type]}
                  </p>
                  <p className="mt-0.5 text-[10.5px] text-fg-muted uppercase">
                    {entry.period}
                  </p>
                </div>
              </div>

              <div className="md:col-span-9">
                <h3 className="text-[18px] font-bold tracking-[-0.015em] text-fg">
                  {entry.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11.5px] text-fg-muted">
                  {entry.organization}
                  {entry.location ? ` // ${entry.location}` : ''}
                </p>

                <p className="mt-3 max-w-[68ch] text-[14px] leading-[1.68] text-fg-secondary">
                  {entry.description}
                </p>

                {entry.tags && entry.tags.length > 0 && (
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {entry.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-border-main bg-bg px-2 py-0.5 font-mono text-[10px] tracking-wider text-fg-secondary uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
