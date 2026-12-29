import { useId, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info } from 'lucide-react';
import type { ArchEdge, ArchNode, ArchitectureDiagramData } from '../../types';
import { cn } from '../../utils';

interface ArchitectureDiagramProps {
  data: ArchitectureDiagramData;
}

function getAnchor(node: ArchNode, side: ArchEdge['fromSide']) {
  switch (side) {
    case 'top':
      return { x: node.x + node.w / 2, y: node.y };
    case 'bottom':
      return { x: node.x + node.w / 2, y: node.y + node.h };
    case 'left':
      return { x: node.x, y: node.y + node.h / 2 };
    case 'right':
    default:
      return { x: node.x + node.w, y: node.y + node.h / 2 };
  }
}

function buildEdgePath(from: ArchNode, to: ArchNode, edge: ArchEdge) {
  const start = getAnchor(from, edge.fromSide ?? 'right');
  const end = getAnchor(to, edge.toSide ?? 'left');

  if (edge.waypoints && edge.waypoints.length > 0) {
    const pts = [start, ...edge.waypoints, end];
    return {
      d: pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' '),
      midX: (start.x + end.x) / 2,
      midY: (start.y + end.y) / 2,
    };
  }

  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const vertical =
    (edge.fromSide === 'top' || edge.fromSide === 'bottom') &&
    (edge.toSide === 'top' || edge.toSide === 'bottom');

  const d = vertical
    ? `M ${start.x} ${start.y} C ${start.x} ${start.y + dy * 0.5}, ${end.x} ${end.y - dy * 0.5}, ${end.x} ${end.y}`
    : `M ${start.x} ${start.y} C ${start.x + dx * 0.45} ${start.y}, ${end.x - dx * 0.45} ${end.y}, ${end.x} ${end.y}`;

  return {
    d,
    midX: (start.x + end.x) / 2,
    midY: (start.y + end.y) / 2,
  };
}

export function ArchitectureDiagram({ data }: ArchitectureDiagramProps) {
  const rawId = useId();
  const safeId = rawId.replace(/[^a-zA-Z0-9_-]/g, '');
  const [selectedId, setSelectedId] = useState<string>(data.nodes[0]?.id ?? '');

  const nodeMap = new Map(data.nodes.map((n) => [n.id, n]));
  const selectedNode = nodeMap.get(selectedId) ?? data.nodes[0];

  return (
    <div className="hud-corners overflow-hidden border border-border-main bg-surface">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-main bg-surface-elevated px-4 py-3 sm:flex-nowrap">
        <div className="min-w-0">
          <h4 className="font-mono text-[13px] font-semibold tracking-wide text-fg uppercase">
            {data.title}
          </h4>
          <p className="mt-0.5 text-[12px] text-fg-muted">{data.caption}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border border-border-main bg-bg px-2.5 py-1 font-mono text-[10px] tracking-wider text-fg-muted uppercase">
          <Info className="h-3 w-3 text-accent" />
          Click node to inspect
        </span>
      </div>

      {/* Responsive SVG canvas */}
      <div className="diagram-canvas-bg overflow-x-auto px-3 py-4 sm:px-5 sm:py-5">
        <svg
          viewBox={`0 0 ${data.viewBox.w} ${data.viewBox.h}`}
          className="mx-auto block h-auto min-w-[680px] w-full max-w-[880px]"
          role="img"
          aria-label={data.title}
        >
          <defs>
            <marker
              id={`arrow-${safeId}`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diag-line)" />
            </marker>
            <marker
              id={`arrow-accent-${safeId}`}
              viewBox="0 0 10 10"
              refX="8.5"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent)" />
            </marker>
          </defs>

          {/* Zones */}
          {data.zones?.map((zone) => (
            <g key={zone.id}>
              <rect
                x={zone.x}
                y={zone.y}
                width={zone.w}
                height={zone.h}
                rx="0"
                fill="var(--diag-zone)"
                fillOpacity="0.65"
                stroke={zone.accent ? 'var(--accent)' : 'var(--diag-zone-stroke)'}
                strokeOpacity={zone.accent ? 0.35 : 0.9}
                strokeDasharray="4 4"
                strokeWidth="1"
              />
              <text
                x={zone.x + 12}
                y={zone.y + 16}
                fill={zone.accent ? 'var(--accent)' : 'var(--text-muted)'}
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="500"
                letterSpacing="0.06em"
              >
                {zone.label}
              </text>
            </g>
          ))}

          {/* Edges (lines & arrowheads behind nodes) */}
          {data.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const { d } = buildEdgePath(from, to, edge);
            const isHighlighted =
              selectedId === edge.from || selectedId === edge.to;

            return (
              <path
                key={`${edge.from}-${edge.to}-${idx}`}
                d={d}
                fill="none"
                stroke={edge.accent || isHighlighted ? 'var(--accent)' : 'var(--diag-line)'}
                strokeOpacity={edge.accent ? 0.85 : isHighlighted ? 0.85 : 0.65}
                strokeWidth={isHighlighted ? 1.5 : 1.15}
                strokeDasharray={edge.dashed ? '4 3' : undefined}
                markerEnd={
                  edge.accent || isHighlighted
                    ? `url(#arrow-accent-${safeId})`
                    : `url(#arrow-${safeId})`
                }
              />
            );
          })}

          {/* Nodes */}
          {data.nodes.map((node) => {
            const isSelected = node.id === selectedId;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.role}`}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
                className="cursor-pointer focus:outline-none"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="0"
                  fill={
                    isSelected
                      ? 'var(--accent-soft)'
                      : 'var(--diag-node)'
                  }
                  stroke={
                    isSelected
                      ? 'var(--accent)'
                      : node.accent
                        ? 'var(--accent)'
                        : 'var(--diag-node-stroke)'
                  }
                  strokeOpacity={isSelected ? 1 : node.accent ? 0.55 : 1}
                  strokeWidth={isSelected ? 1.6 : 1.1}
                  strokeDasharray={node.dashed ? '4 3' : undefined}
                />
                <text
                  x={node.x + node.w / 2}
                  y={node.y + (node.sublabel ? node.h / 2 - 4 : node.h / 2 + 4)}
                  textAnchor="middle"
                  fill={isSelected || node.accent ? 'var(--text-primary)' : 'var(--text-primary)'}
                  fontSize="10.5"
                  fontFamily="Inter, system-ui, sans-serif"
                  fontWeight="600"
                >
                  {node.label}
                </text>
                {node.sublabel && (
                  <text
                    x={node.x + node.w / 2}
                    y={node.y + node.h / 2 + 12}
                    textAnchor="middle"
                    fill={node.accent || isSelected ? 'var(--accent)' : 'var(--text-muted)'}
                    fontSize="8.2"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.sublabel}
                  </text>
                )}
              </g>
            );
          })}

          {/* Edge Label Pills (rendered on top so boxes never clip labels) */}
          {data.edges.map((edge, idx) => {
            if (!edge.label) return null;
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const { midX, midY } = buildEdgePath(from, to, edge);
            const isHighlighted =
              selectedId === edge.from || selectedId === edge.to;
            const lx = midX + (edge.labelOffsetX ?? 0);
            const ly = midY + (edge.labelOffsetY ?? -6);
            const pillW = Math.max(edge.label.length * 5.8 + 10, 28);
            return (
              <g key={`label-${edge.from}-${edge.to}-${idx}`} className="pointer-events-none">
                <rect
                  x={lx - pillW / 2}
                  y={ly - 9.5}
                  width={pillW}
                  height={13}
                  rx="0"
                  fill="var(--diag-bg)"
                  stroke={edge.accent || isHighlighted ? 'var(--accent)' : 'var(--diag-zone-stroke)'}
                  strokeOpacity={edge.accent || isHighlighted ? 0.45 : 0.7}
                  strokeWidth="0.75"
                />
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  fill={edge.accent || isHighlighted ? 'var(--accent)' : 'var(--text-muted)'}
                  fontSize="8.2"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="500"
                >
                  {edge.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Node Inspector Footer */}
      <div className="border-t border-border-main bg-surface-elevated px-4 py-3.5">
        <AnimatePresence mode="wait">
          {selectedNode && (
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
              className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[12px] font-medium text-accent">
                    {selectedNode.label}
                  </span>
                  <span className="text-[12px] text-fg-muted">//</span>
                  <span className="text-[12.5px] font-medium text-fg">
                    {selectedNode.role}
                  </span>
                  {selectedNode.dashed && (
                    <span className="border border-accent/40 bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] text-accent uppercase">
                      planned
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-fg-secondary">
                  {selectedNode.detail}
                </p>
              </div>
              {selectedNode.stack && (
                <span
                  className={cn(
                    'shrink-0 self-start border border-border-main bg-bg px-2.5 py-1 font-mono text-[11px] text-fg-secondary',
                  )}
                >
                  {selectedNode.stack}
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
