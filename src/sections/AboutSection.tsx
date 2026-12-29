import { motion } from 'framer-motion';
import { PROFILE } from '../data/profile';
import { SectionHeader } from '../components/ui/SectionHeader';

const SPECS = [
  { key: 'ENTITY', value: PROFILE.name },
  { key: 'DEGREE', value: 'B.E. AI & Data Science' },
  { key: 'CAMPUS', value: 'VESIT, Mumbai' },
  { key: 'LOCATION', value: PROFILE.location },
  { key: 'DOMAINS', value: 'Backend · Cloud · DevOps · Systems' },
  { key: 'GITHUB', value: `@${PROFILE.githubUsername}` },
  { key: 'CHANNEL', value: PROFILE.email },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="flex min-h-[calc(100svh-56px)] scroll-mt-14 items-center border-b border-border-main py-8 sm:py-10"
    >
      <div className="container-deck">
        <SectionHeader command="01 // KERNEL_PROFILE" title="About" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4 border-l-2 border-accent/60 pl-5 text-[15.5px] leading-[1.72] text-fg-secondary lg:col-span-7"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="max-w-[64ch]">
                {paragraph}
              </p>
            ))}

            <div className="flex flex-wrap gap-2 pt-3">
              {PROFILE.focusAreas.map((area) => (
                <span
                  key={area}
                  className="border border-border-main bg-surface px-2.5 py-1 font-mono text-[10.5px] tracking-wider text-fg-secondary uppercase"
                >
                  {area}
                </span>
              ))}
            </div>
          </motion.div>

          {/* System Spec Readout Table */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.28, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="hud-corners spotlight-card h-fit border border-border-main bg-surface lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-border-main bg-surface-elevated px-4 py-2.5 font-mono text-[10.5px] tracking-widest uppercase">
              <span className="text-fg-secondary">SYS_SPEC.CFG</span>
              <span className="text-fg-muted">READONLY</span>
            </div>
            <dl className="divide-y divide-border-subtle font-mono text-[12px]">
              {SPECS.map((row) => (
                <div key={row.key} className="grid grid-cols-12 gap-2 px-4 py-2.5">
                  <dt className="col-span-4 text-[10.5px] tracking-wider text-fg-muted">
                    {row.key}
                  </dt>
                  <dd className="col-span-8 break-words text-fg">{row.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
