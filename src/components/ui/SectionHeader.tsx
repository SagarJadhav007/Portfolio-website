import { motion } from 'framer-motion';

interface SectionHeaderProps {
  command: string;
  title: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({ command, title, rightSlot }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="mb-5 flex flex-wrap items-end justify-between gap-4 border-b border-border-main pb-3"
    >
      <div>
        <div className="mb-1.5 flex items-center gap-2 font-mono text-[10.5px] tracking-[0.14em] text-fg-muted uppercase">
          <span className="inline-block h-1.5 w-1.5 bg-border-strong" aria-hidden="true" />
          <span>{command}</span>
        </div>
        <h2 className="metallic-title text-[24px] leading-[1.06] font-bold tracking-[-0.03em] uppercase sm:text-[30px]">
          {title}
        </h2>
      </div>
      {rightSlot && <div className="flex items-center gap-2">{rightSlot}</div>}
    </motion.div>
  );
}
