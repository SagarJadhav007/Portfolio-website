import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Coffee, Server, Terminal } from 'lucide-react';
import type { Theme } from '../../types';
import { cn } from '../../utils';

interface IllustratedRoomProps {
  theme: Theme;
  onOpenTerminal: () => void;
  onOpenAlfred: () => void;
  onScrollToProjects: () => void;
  onScrollToBookshelf: () => void;
}

const CITY_LIGHTS = [
  { x: 222, y: 152, w: 3, h: 4, delay: 0.2 },
  { x: 230, y: 162, w: 3, h: 3, delay: 1.1 },
  { x: 248, y: 138, w: 3, h: 4, delay: 0.7 },
  { x: 256, y: 150, w: 2, h: 3, delay: 1.9 },
  { x: 256, y: 165, w: 3, h: 4, delay: 0.4 },
  { x: 280, y: 145, w: 3, h: 4, delay: 1.4 },
  { x: 288, y: 158, w: 3, h: 3, delay: 0.9 },
  { x: 308, y: 132, w: 3, h: 4, delay: 2.1 },
  { x: 316, y: 144, w: 3, h: 4, delay: 0.5 },
  { x: 316, y: 162, w: 3, h: 3, delay: 1.6 },
  { x: 344, y: 140, w: 3, h: 4, delay: 0.3 },
  { x: 352, y: 155, w: 3, h: 4, delay: 1.2 },
  { x: 374, y: 126, w: 3, h: 4, delay: 2.3 },
  { x: 382, y: 140, w: 3, h: 4, delay: 0.8 },
  { x: 382, y: 158, w: 2, h: 3, delay: 1.7 },
  { x: 406, y: 148, w: 3, h: 4, delay: 0.6 },
  { x: 416, y: 160, w: 3, h: 3, delay: 1.5 },
  { x: 432, y: 138, w: 3, h: 4, delay: 1.0 },
];

const DUST_MOTES = [
  { x: 215, y: 205, r: 1.3, delay: 0 },
  { x: 238, y: 186, r: 1.1, delay: 1.1 },
  { x: 256, y: 222, r: 1.4, delay: 2.2 },
  { x: 226, y: 234, r: 1.0, delay: 3.1 },
  { x: 274, y: 198, r: 1.2, delay: 1.7 },
];

interface HotspotDef {
  id: string;
  label: string;
  hint: string;
  style: React.CSSProperties;
  tooltipSide?: 'top' | 'left' | 'right';
  onActivate: () => void;
}

/**
 * Interactive hand-drawn illustrated developer room supporting both:
 *   - Dark mode: dusk twilight skyline, warm amber desk lamp ON, cozy shadows
 *   - Light mode: bright morning sky with soft clouds & sunbeams, desk lamp OFF
 *
 * Separate transparent layers: background, me (typing), cup (steam), foreground.
 * Alfred stays free as the normal cursor-following butler across the page.
 */
export function IllustratedRoom({
  theme,
  onOpenTerminal,
  onOpenAlfred,
  onScrollToProjects,
  onScrollToBookshelf,
}: IllustratedRoomProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const isLight = theme === 'light';
  const animateIdle = !prefersReducedMotion;

  const hotspots: HotspotDef[] = [
    {
      id: 'bookshelf',
      label: 'Bookshelf',
      hint: 'Tech Stack',
      style: { left: '3.5%', top: '13%', width: '20.5%', height: '69%' },
      tooltipSide: 'right',
      onActivate: onScrollToBookshelf,
    },
    {
      id: 'laptop',
      label: 'Laptop',
      hint: 'Open Terminal',
      style: { left: '41%', top: '44%', width: '18.5%', height: '18%' },
      tooltipSide: 'top',
      onActivate: onOpenTerminal,
    },
    {
      id: 'cup',
      label: 'Coffee Cup',
      hint: 'Ask Alfred',
      style: { left: '66.5%', top: '47%', width: '8%', height: '15%' },
      tooltipSide: 'top',
      onActivate: onOpenAlfred,
    },
    {
      id: 'server',
      label: 'Server Rack',
      hint: 'View Projects',
      style: { left: '78.5%', top: '41%', width: '18%', height: '42%' },
      tooltipSide: 'left',
      onActivate: onScrollToProjects,
    },
  ];

  // Theme-aware palette for instant dark-dusk <-> bright-morning switch
  const c = isLight
    ? {
        frameBg: 'bg-[#EBE7DF]',
        wallTop: '#F3EFE7',
        wallMid: '#EAE4D8',
        wallBot: '#DFD8C8',
        floor: '#CFC4B0',
        floorLine: '#B8AC96',
        plankLine: '#C4B8A2',
        winFrame: '#5C5248',
        winMullion: '#6A5F54',
        winSill: '#D6CCBC',
        curtain: '#DDD6C9',
        curtainStroke: '#B5AA9A',
        skyTop: '#7EC1EC',
        skyMid: '#B9E1F7',
        skyLow: '#FDE8C4',
        skyHoriz: '#FCE0A8',
        cityFar: '#8EA6BC',
        cityNear: '#6B8299',
        shelfFrame: '#9A7452',
        shelfBack: '#7A5B40',
        shelfBar: '#B38B67',
        deskL: '#A67C56',
        deskM: '#B88D66',
        deskR: '#8F6846',
        deskLeg: '#4F4942',
        deskStroke: '#523B28',
        deskSheen: '#FFE9BD',
        rackBody: '#3A404A',
        rackInner: '#232830',
        rackUnit: '#4A515E',
        rackVent: '#6A7382',
        laptopBack: '#3C424E',
        laptopScreen: '#242934',
        chairBack: '#3A3E48',
        chairStem: '#2A2E36',
        hoodie: '#2F3846',
        hoodieEdge: '#475468',
        head: '#252932',
        lampMetal: '#555A66',
        lampTrim: '#8A806E',
        bulbFill: '#D4D7DC',
        steam: '#6B7280',
        vignette: 'shadow-[inset_0_0_32px_rgba(60,48,32,0.12)]',
      }
    : {
        frameBg: 'bg-[#08090C]',
        wallTop: '#12141B',
        wallMid: '#0D0F14',
        wallBot: '#090A0D',
        floor: '#0B0C10',
        floorLine: '#1E2028',
        plankLine: '#111319',
        winFrame: '#232630',
        winMullion: '#1E212B',
        winSill: '#1B1D26',
        curtain: '#181922',
        curtainStroke: '#0C0D12',
        skyTop: '#0E1322',
        skyMid: '#1E2438',
        skyLow: '#3B2E3E',
        skyHoriz: '#6D4433',
        cityFar: '#0F121B',
        cityNear: '#090B12',
        shelfFrame: '#1A1513',
        shelfBack: '#120F0E',
        shelfBar: '#2A201B',
        deskL: '#2E2018',
        deskM: '#462F20',
        deskR: '#1E1510',
        deskLeg: '#13151B',
        deskStroke: '#0A0807',
        deskSheen: '#D9984A',
        rackBody: '#13151B',
        rackInner: '#0B0C10',
        rackUnit: '#181B22',
        rackVent: '#2B303C',
        laptopBack: '#262A34',
        laptopScreen: '#1C2028',
        chairBack: '#171921',
        chairStem: '#13151B',
        hoodie: '#1D222D',
        hoodieEdge: '#E5A24C',
        head: '#17191F',
        lampMetal: '#22252E',
        lampTrim: '#B68B4C',
        bulbFill: '#F8D284',
        steam: '#F2E7D8',
        vignette: 'shadow-[inset_0_0_52px_rgba(0,0,0,0.68)]',
      };

  return (
    <div className="flex h-full flex-col justify-center">
      {/* Room Stage Frame */}
      <div
        className={cn(
          'hud-corners relative w-full overflow-hidden border border-border-main transition-colors duration-300',
          c.frameBg,
        )}
      >
        {/* Top subtle room status bar */}
        <div className="flex items-center justify-between border-b border-border-main bg-surface-elevated px-3.5 py-2 font-mono text-[10px] tracking-widest uppercase">
          <span className="flex items-center gap-2 text-fg-secondary">
            <span
              className="h-1.5 w-1.5"
              style={{ backgroundColor: isLight ? '#E09B2D' : '#D9923B' }}
            />
            <span>{isLight ? 'ROOM_BOM_01 // MORNING' : 'ROOM_BOM_01 // DUSK'}</span>
          </span>
          <span className="hidden text-fg-muted sm:inline">
            CLICK OBJECTS TO INTERACT
          </span>
        </div>

        {/* Aspect-ratio container */}
        <div className="relative aspect-[16/10.6] w-full overflow-hidden sm:aspect-[16/10.5]">
          {/* ================= LAYER 1: BACKGROUND ================= */}
          <svg
            viewBox="0 0 640 420"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="wall-grad-dyn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={c.wallTop} />
                <stop offset="55%" stopColor={c.wallMid} />
                <stop offset="100%" stopColor={c.wallBot} />
              </linearGradient>
              <linearGradient id="sky-grad-dyn" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={c.skyTop} />
                <stop offset="52%" stopColor={c.skyMid} />
                <stop offset="82%" stopColor={c.skyLow} />
                <stop offset="100%" stopColor={c.skyHoriz} />
              </linearGradient>
              <radialGradient id="amber-lamp-pool" cx="35%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#F2B863" stopOpacity="0.46" />
                <stop offset="32%" stopColor="#D98B38" stopOpacity="0.22" />
                <stop offset="70%" stopColor="#9C5621" stopOpacity="0.06" />
                <stop offset="100%" stopColor="#090A0D" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="lamp-cone" x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="#F7C978" stopOpacity="0.48" />
                <stop offset="55%" stopColor="#D98B38" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#D98B38" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="sunbeam-grad" x1="0.8" y1="0" x2="0.2" y2="1">
                <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.38" />
                <stop offset="65%" stopColor="#FDE6A8" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#FDE6A8" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="desk-top-dyn" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={c.deskL} />
                <stop offset="36%" stopColor={c.deskM} />
                <stop offset="70%" stopColor={c.deskL} />
                <stop offset="100%" stopColor={c.deskR} />
              </linearGradient>
              <radialGradient id="screen-bounce" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#E6B87A" stopOpacity={isLight ? 0.08 : 0.24} />
                <stop offset="100%" stopColor="#E6B87A" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Back wall & floor */}
            <rect width="640" height="338" fill="url(#wall-grad-dyn)" />
            <rect y="338" width="640" height="82" fill={c.floor} />
            <line x1="0" y1="338" x2="640" y2="338" stroke={c.floorLine} strokeWidth="2" />
            <line x1="0" y1="362" x2="640" y2="362" stroke={c.plankLine} strokeWidth="1" />
            <line x1="0" y1="388" x2="640" y2="388" stroke={c.plankLine} strokeWidth="1" />
            <path d="M90 338 L45 420 M240 338 L215 420 M410 338 L435 420 M555 338 L600 420" stroke={c.plankLine} strokeWidth="1" />

            {/* Dark mode only: warm lamp wall wash */}
            {!isLight && (
              <motion.ellipse
                cx="236"
                cy="205"
                rx="225"
                ry="168"
                fill="url(#amber-lamp-pool)"
                animate={animateIdle ? { opacity: [0.85, 1, 0.88] } : { opacity: 0.92 }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              />
            )}

            {/* === WINDOW (Dusk city at night / Bright morning sky in Light mode) === */}
            <g>
              <rect x="206" y="42" width="244" height="174" fill="url(#sky-grad-dyn)" stroke={c.winFrame} strokeWidth="6" />

              {isLight ? (
                <>
                  {/* Bright morning sun & rays */}
                  <circle cx="394" cy="86" r="18" fill="#FFF3C4" />
                  <circle cx="394" cy="86" r="28" fill="#FFF3C4" opacity="0.28" />
                  {/* Soft drifting clouds */}
                  <motion.g
                    animate={animateIdle ? { x: [0, 8, 0] } : { x: 0 }}
                    transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                    opacity="0.88"
                  >
                    <ellipse cx="258" cy="88" rx="22" ry="9" fill="#FFFFFF" />
                    <ellipse cx="272" cy="84" rx="14" ry="8" fill="#FFFFFF" />
                    <ellipse cx="246" cy="90" rx="12" ry="6" fill="#FFFFFF" />
                  </motion.g>
                  <motion.g
                    animate={animateIdle ? { x: [0, -6, 0] } : { x: 0 }}
                    transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
                    opacity="0.72"
                  >
                    <ellipse cx="338" cy="108" rx="18" ry="7" fill="#FFFFFF" />
                    <ellipse cx="350" cy="105" rx="11" ry="6" fill="#FFFFFF" />
                  </motion.g>
                </>
              ) : (
                <>
                  {/* Crescent moon & stars */}
                  <circle cx="408" cy="74" r="9" fill="#F6E3B8" opacity="0.85" />
                  <circle cx="412" cy="71" r="8.5" fill="#181E30" />
                  <circle cx="238" cy="66" r="1" fill="#E8DCC4" opacity="0.55" />
                  <circle cx="288" cy="58" r="1.2" fill="#E8DCC4" opacity="0.4" />
                  <circle cx="348" cy="72" r="1" fill="#E8DCC4" opacity="0.6" />
                  <circle cx="382" cy="60" r="1" fill="#E8DCC4" opacity="0.4" />
                </>
              )}

              {/* Layered city skyline */}
              <path
                d="M209 213 L209 148 L224 148 L224 166 L242 166 L242 132 L264 132 L264 156 L276 156 L276 140 L298 140 L298 172 L306 172 L306 122 L328 122 L328 164 L338 164 L338 134 L362 134 L362 152 L370 152 L370 116 L392 116 L392 162 L402 162 L402 142 L424 142 L424 154 L430 154 L430 128 L447 128 L447 213 Z"
                fill={c.cityFar}
              />
              <path
                d="M209 213 L209 170 L236 170 L236 184 L268 184 L268 164 L294 164 L294 186 L342 186 L342 156 L366 156 L366 178 L412 178 L412 166 L447 166 L447 213 Z"
                fill={c.cityNear}
              />

              {/* Night-only twinkling warm window lights */}
              {!isLight &&
                CITY_LIGHTS.map((l, idx) => (
                  <motion.rect
                    key={idx}
                    x={l.x}
                    y={l.y}
                    width={l.w}
                    height={l.h}
                    fill="#F2C06B"
                    animate={
                      animateIdle
                        ? { opacity: [0.35, 0.9, 0.45] }
                        : { opacity: 0.65 }
                    }
                    transition={{
                      duration: 3.4 + (idx % 3) * 0.9,
                      delay: l.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ))}

              {/* Mullions & sill */}
              <line x1="328" y1="42" x2="328" y2="216" stroke={c.winMullion} strokeWidth="4" />
              <line x1="206" y1="138" x2="450" y2="138" stroke={c.winMullion} strokeWidth="4" />
              <rect x="196" y="213" width="264" height="7" fill={c.winSill} stroke={c.deskStroke} strokeWidth="1" />
              {/* Curtains */}
              <path d="M196 38 L224 38 L216 226 L196 226 Z" fill={c.curtain} stroke={c.curtainStroke} strokeWidth="1.2" />
              <path d="M432 38 L460 38 L460 226 L440 226 Z" fill={c.curtain} stroke={c.curtainStroke} strokeWidth="1.2" />
            </g>

            {/* Light mode: gentle morning sunbeam slanting diagonally from window onto desk */}
            {isLight && (
              <polygon points="340,46 446,46 390,338 220,338" fill="url(#sunbeam-grad)" />
            )}

            {/* === LEFT: HAND-DRAWN BOOKSHELF === */}
            <g>
              <rect x="26" y="58" width="122" height="282" fill={c.shelfFrame} stroke={c.deskStroke} strokeWidth="2" />
              <rect x="33" y="66" width="108" height="264" fill={c.shelfBack} />
              <rect x="30" y="130" width="114" height="7" fill={c.shelfBar} />
              <rect x="30" y="196" width="114" height="7" fill={c.shelfBar} />
              <rect x="30" y="262" width="114" height="7" fill={c.shelfBar} />

              {/* Potted trailing plant + stacked books */}
              <rect x="44" y="106" width="24" height="24" rx="2" fill={isLight ? '#B56E4B' : '#3A2820'} stroke={c.deskStroke} strokeWidth="1.2" />
              <path
                d="M44 106 Q38 88 48 80 Q56 90 56 106 M56 106 Q62 84 72 86 Q72 98 62 106 M46 112 Q36 128 38 148 M64 114 Q74 128 70 156"
                stroke={isLight ? '#488857' : '#3C6B49'}
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
              <circle cx="38" cy="148" r="3" fill={isLight ? '#5BA06B' : '#4C825B'} />
              <circle cx="70" cy="156" r="3.2" fill={isLight ? '#5BA06B' : '#4C825B'} />
              <rect x="92" y="114" width="38" height="8" fill="#7D4C38" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="96" y="106" width="32" height="8" fill="#465A70" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="94" y="122" width="36" height="8" fill="#9A7243" stroke={c.deskStroke} strokeWidth="1" />

              {/* Shelf 2: Engineering books */}
              <rect x="38" y="152" width="12" height="44" fill="#4C5B6E" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="51" y="148" width="14" height="48" fill="#8C4B42" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="66" y="156" width="11" height="40" fill="#A1763B" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="78" y="150" width="13" height="46" fill="#3E544B" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="92" y="158" width="10" height="38" fill="#5D6472" stroke={c.deskStroke} strokeWidth="1" />
              <path d="M107 196 L116 154 L128 156 L119 196 Z" fill="#B58250" stroke={c.deskStroke} strokeWidth="1" />

              {/* Shelf 3 */}
              <rect x="38" y="218" width="16" height="44" fill="#3F4756" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="55" y="218" width="15" height="44" fill="#6D503C" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="71" y="222" width="13" height="40" fill="#84603F" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="94" y="236" width="40" height="26" fill={isLight ? '#D4C7B4' : '#282321'} stroke={c.deskStroke} strokeWidth="1" />
              <rect x="108" y="244" width="12" height="3" fill="#B58952" />

              {/* Bottom shelf */}
              <rect x="40" y="286" width="46" height="44" fill={isLight ? '#C7B8A2' : '#231F1D'} stroke={c.deskStroke} strokeWidth="1" />
              <rect x="94" y="294" width="12" height="36" fill="#4C5B6E" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="107" y="290" width="13" height="40" fill="#844B41" stroke={c.deskStroke} strokeWidth="1" />
              <rect x="121" y="298" width="11" height="32" fill="#6F5D4A" stroke={c.deskStroke} strokeWidth="1" />
            </g>

            {/* === RIGHT: SMALL HOME-LAB SERVER RACK === */}
            <g>
              <rect x="506" y="182" width="108" height="162" fill={c.rackBody} stroke={c.deskStroke} strokeWidth="2.2" />
              <rect x="514" y="190" width="92" height="146" fill={c.rackInner} stroke={c.rackVent} strokeWidth="1" />

              {[198, 232, 266, 300].map((ry, i) => (
                <g key={ry}>
                  <rect x="518" y={ry} width="84" height="26" fill={c.rackUnit} stroke={c.deskStroke} strokeWidth="1" />
                  <line x1="526" y1={ry + 9} x2="562" y2={ry + 9} stroke={c.rackVent} strokeWidth="2" />
                  <line x1="526" y1={ry + 16} x2="562" y2={ry + 16} stroke={c.rackVent} strokeWidth="2" />
                  <motion.circle
                    cx="578"
                    cy={ry + 13}
                    r="2.4"
                    fill={isLight ? '#48A96B' : '#E5A24C'}
                    animate={
                      animateIdle
                        ? { opacity: [0.35, 1, 0.45, 1, 0.35] }
                        : { opacity: 0.85 }
                    }
                    transition={{
                      duration: 1.8 + i * 0.65,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                  <circle cx="588" cy={ry + 13} r="2" fill={i % 2 === 0 ? '#D4D9DF' : '#6A7382'} opacity="0.85" />
                </g>
              ))}
              <path d="M518 248 Q496 266 516 290" stroke={c.rackVent} strokeWidth="2.5" fill="none" />
              <rect x="514" y="344" width="14" height="6" fill={c.rackInner} />
              <rect x="592" y="344" width="14" height="6" fill={c.rackInner} />
            </g>

            {/* === DESK & LEGS === */}
            <g>
              <rect x="172" y="266" width="12" height="84" fill={c.deskLeg} />
              <rect x="462" y="266" width="12" height="84" fill={c.deskLeg} />
              <rect x="158" y="246" width="328" height="22" fill="url(#desk-top-dyn)" stroke={c.deskStroke} strokeWidth="2" />
              <line x1="168" y1="247" x2="365" y2="247" stroke={c.deskSheen} strokeOpacity={isLight ? 0.55 : 0.45} strokeWidth="1.5" />
            </g>

            {/* === ARTICULATED DESK LAMP (ON at dusk, OFF in bright morning light mode) === */}
            <g>
              {!isLight && (
                <motion.polygon
                  points="204,172 224,172 308,248 164,248"
                  fill="url(#lamp-cone)"
                  animate={animateIdle ? { opacity: [0.85, 1, 0.88] } : { opacity: 0.92 }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              <ellipse cx="186" cy="246" rx="16" ry="4" fill={c.lampMetal} stroke={c.deskStroke} strokeWidth="1" />
              <path d="M186 244 L172 198 L206 164" stroke={c.lampTrim} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
              <circle cx="172" cy="198" r="3" fill={c.lampMetal} stroke={c.lampTrim} strokeWidth="1.2" />
              <path d="M193 170 L226 156 L228 175 L196 177 Z" fill={c.lampMetal} stroke={c.lampTrim} strokeWidth="1.2" />
              <ellipse cx="212" cy="175" rx="13" ry="3.5" fill={c.bulbFill} />
            </g>

            {/* === GLOWING OPEN LAPTOP === */}
            <g>
              <ellipse cx="320" cy="240" rx="68" ry="26" fill="url(#screen-bounce)" />
              <rect x="272" y="196" width="96" height="52" rx="3" fill={c.laptopBack} stroke="#4C5362" strokeWidth="2" />
              <rect x="278" y="202" width="84" height="40" rx="1" fill={c.laptopScreen} />
              <line x1="286" y1="212" x2="326" y2="212" stroke="#E5B168" strokeOpacity="0.65" strokeWidth="2" />
              <line x1="286" y1="220" x2="346" y2="220" stroke="#9AA5B4" strokeOpacity="0.5" strokeWidth="2" />
              <line x1="286" y1="228" x2="318" y2="228" stroke="#9AA5B4" strokeOpacity="0.4" strokeWidth="2" />
              <motion.rect
                x="324"
                y="225.5"
                width="4"
                height="5"
                fill="#F0B660"
                animate={animateIdle ? { opacity: [1, 0, 1] } : { opacity: 1 }}
                transition={{ duration: 1.05, repeat: Infinity, ease: 'linear' }}
              />
              <path d="M262 248 L378 248 L384 254 L256 254 Z" fill={c.laptopBack} stroke={c.deskStroke} strokeWidth="1" />
            </g>

            {/* === CHESS PIECES === */}
            <g>
              <path
                d="M392 246 L394 233 L398 233 L400 246 Z"
                fill="#272A32"
                stroke={c.deskStroke}
                strokeWidth={isLight ? 1.1 : 1}
                strokeLinejoin="round"
              />
              <circle
                cx="396"
                cy="231"
                r="2.6"
                fill="#323744"
                stroke={c.deskStroke}
                strokeWidth={isLight ? 1 : 0.7}
              />
              <path d="M396 226 L396 229 M394.5 227.5 L397.5 227.5" stroke="#D9A760" strokeWidth="1" />
              <path
                d="M405 246 L407 235 Q410 232 414 236 L412 239 L413 246 Z"
                fill="#F0E5D3"
                stroke={c.deskStroke}
                strokeWidth={isLight ? 1.15 : 1}
                strokeLinejoin="round"
              />
              <path
                d="M418 246 L420 238 L423 238 L425 246 Z"
                fill="#E3D4BC"
                stroke={c.deskStroke}
                strokeWidth={isLight ? 1.15 : 0.9}
                strokeLinejoin="round"
              />
              <circle
                cx="421.5"
                cy="236.5"
                r="2.1"
                fill="#F0E5D3"
                stroke={c.deskStroke}
                strokeWidth={isLight ? 1.15 : 0.9}
              />
            </g>
          </svg>

          {/* ================= LAYER 2: ME (separate transparent animated typing layer) ================= */}
          <svg
            viewBox="0 0 640 420"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            aria-hidden="true"
          >
            <motion.g
              animate={animateIdle ? { y: [0, -1.8, 0] } : { y: 0 }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <rect x="278" y="256" width="84" height="66" rx="14" fill={c.chairBack} stroke={c.deskStroke} strokeWidth="2" />
              <rect x="314" y="322" width="12" height="32" fill={c.chairStem} />
              <path d="M286 356 L354 356" stroke={c.chairBack} strokeWidth="5" strokeLinecap="round" />

              {/* Alternating typing arms */}
              <motion.path
                d="M276 264 Q264 248 282 246"
                stroke={c.hoodie}
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
                animate={animateIdle ? { y: [0, -2.5, 0, -1.2, 0] } : { y: 0 }}
                transition={{ duration: 0.72, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.path
                d="M364 264 Q376 248 358 246"
                stroke={c.hoodie}
                strokeWidth="15"
                strokeLinecap="round"
                fill="none"
                animate={animateIdle ? { y: [-1.2, 0, -2.6, 0, -1.2] } : { y: 0 }}
                transition={{ duration: 0.68, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Torso / hoodie */}
              <path
                d="M278 262 C278 238, 296 226, 320 226 C344 226, 362 238, 362 262 L358 312 L282 312 Z"
                fill={c.hoodie}
                stroke={c.deskStroke}
                strokeWidth="2"
              />
              <path
                d="M281 262 C281 241, 296 229, 314 228"
                stroke={c.hoodieEdge}
                strokeOpacity={isLight ? 0.45 : 0.65}
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
              />
              <path d="M298 228 Q320 242 342 228" stroke={c.deskStroke} strokeWidth="2.6" fill="none" opacity="0.7" />

              {/* Head with gentle focused sway */}
              <motion.g
                style={{ transformOrigin: '320px 218px' }}
                animate={animateIdle ? { rotate: [-1.2, 1.4, -1.2], y: [0, 1, 0] } : { rotate: 0 }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <ellipse cx="320" cy="202" rx="22" ry="24" fill={c.head} stroke={c.deskStroke} strokeWidth="1.8" />
                {!isLight && (
                  <path d="M298 202 Q300 183 316 179" stroke="#E5A24C" strokeOpacity="0.55" strokeWidth="2.2" fill="none" strokeLinecap="round" />
                )}
                <path d="M302 190 Q314 176 328 179 Q340 182 341 196" stroke="#363B48" strokeWidth="2.5" fill="none" />
              </motion.g>
            </motion.g>
          </svg>

          {/* ================= LAYER 3: COFFEE CUP + STEAM ================= */}
          <svg
            viewBox="0 0 640 420"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0 z-20 h-full w-full"
            aria-hidden="true"
          >
            <ellipse cx="448" cy="249" rx="14" ry="3.2" fill={isLight ? '#7A5B40' : '#2A1D16'} stroke={c.deskStroke} strokeWidth="1" />
            <path d="M459 232 Q467 233 466 240 Q465 245 458 244" stroke="#E6DCD0" strokeWidth="3.2" fill="none" />
            <rect x="437" y="226" width="22" height="22" rx="3" fill="#F5EDE1" stroke={c.deskStroke} strokeWidth="1.4" />
            <rect x="451" y="227" width="7" height="20" rx="1" fill="#DDD0BE" />
            <ellipse cx="448" cy="227" rx="10" ry="2.6" fill="#462514" />
            <rect x="440" y="230" width="3" height="14" fill="#FFFFFF" opacity="0.65" />

            {[
              { x: 443, delay: 0, dx: -5 },
              { x: 449, delay: 0.75, dx: 4 },
              { x: 454, delay: 1.5, dx: -3 },
            ].map((w, i) => (
              <motion.path
                key={i}
                d={`M ${w.x} 222 Q ${w.x + w.dx} 210 ${w.x - w.dx * 0.5} 198 T ${w.x} 182`}
                stroke={c.steam}
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                animate={
                  animateIdle
                    ? { y: [2, -10, -18], opacity: [0, isLight ? 0.45 : 0.68, 0] }
                    : { opacity: 0.3 }
                }
                transition={{
                  duration: 2.6,
                  delay: w.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </svg>

          {/* ================= LAYER 4: FOREGROUND (dusk dust motes + vignette) ================= */}
          {!isLight && (
            <svg
              viewBox="0 0 640 420"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 z-30 h-full w-full"
              aria-hidden="true"
            >
              {DUST_MOTES.map((m, i) => (
                <motion.circle
                  key={i}
                  cx={m.x}
                  cy={m.y}
                  r={m.r}
                  fill="#F7D08A"
                  animate={
                    animateIdle
                      ? { y: [0, -14, 0], x: [0, 6, 0], opacity: [0.1, 0.5, 0.1] }
                      : { opacity: 0.22 }
                  }
                  transition={{
                    duration: 6 + i * 0.9,
                    delay: m.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </svg>
          )}
          <div
            aria-hidden="true"
            className={cn('pointer-events-none absolute inset-0 z-30', c.vignette)}
          />

          {/* ================= ACCESSIBLE INTERACTIVE HOTSPOTS ================= */}
          {hotspots.map((spot) => {
            const isActive = activeHotspot === spot.id;
            return (
              <button
                key={spot.id}
                type="button"
                onClick={spot.onActivate}
                onMouseEnter={() => setActiveHotspot(spot.id)}
                onMouseLeave={() => setActiveHotspot(null)}
                onFocus={() => setActiveHotspot(spot.id)}
                onBlur={() => setActiveHotspot(null)}
                aria-label={`${spot.label}: ${spot.hint}`}
                style={spot.style}
                className={cn(
                  'group absolute z-40 cursor-pointer border border-transparent bg-transparent transition-colors duration-200 focus-visible:border-accent focus-visible:bg-accent-soft focus-visible:outline-none',
                  isActive && (isLight ? 'border-[#8C5E14]/60 bg-[#F2B863]/14' : 'border-[#F0B660]/65 bg-[#F0B660]/8'),
                )}
              >
                <span
                  className={cn(
                    'pointer-events-none absolute whitespace-nowrap border px-2 py-1 font-mono text-[10px] tracking-wider uppercase shadow-lg transition-all duration-150',
                    isLight
                      ? 'border-[#8C5E14]/50 bg-[#FFFFFF]/95 text-[#14171A]'
                      : 'border-[#F0B660]/60 bg-[#0B0C10]/95 text-[#F5EFE6]',
                    isActive
                      ? 'translate-y-0 opacity-100'
                      : 'translate-y-1 opacity-0',
                    spot.tooltipSide === 'right' && 'top-1/2 left-full ml-2 -translate-y-1/2',
                    spot.tooltipSide === 'left' && 'top-1/2 right-full mr-2 -translate-y-1/2',
                    (!spot.tooltipSide || spot.tooltipSide === 'top') &&
                      'bottom-full left-1/2 mb-2 -translate-x-1/2',
                  )}
                >
                  <span className={isLight ? 'text-[#9C6514]' : 'text-[#F0B660]'}>{spot.label}</span>
                  <span className="text-fg-muted"> → </span>
                  <span>{spot.hint}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive legend strip (desktop) */}
        <div className="hidden items-center justify-between border-t border-border-main bg-surface px-3.5 py-2 font-mono text-[10px] text-fg-muted lg:flex">
          <span>[LAPTOP: TERMINAL] · [RACK: PROJECTS] · [SHELF: STACK] · [CUP: ALFRED]</span>
          <span className={isLight ? 'text-[#9C6514]' : 'text-[#E5A24C]'}>
            {isLight ? 'MORNING // LAMP OFF' : 'DUSK // LAMP ON'}
          </span>
        </div>
      </div>

      {/* Mobile & Tablet Direct Action Buttons */}
      <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4 lg:hidden">
        <button
          type="button"
          onClick={onOpenTerminal}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 border border-border-main bg-surface px-3 py-2 font-mono text-[10.5px] tracking-wider text-fg uppercase transition-colors hover:border-accent hover:text-accent"
        >
          <Terminal className="h-3.5 w-3.5 text-[#D9923B]" />
          <span>Terminal</span>
        </button>
        <button
          type="button"
          onClick={onScrollToProjects}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 border border-border-main bg-surface px-3 py-2 font-mono text-[10.5px] tracking-wider text-fg uppercase transition-colors hover:border-accent hover:text-accent"
        >
          <Server className="h-3.5 w-3.5 text-[#D9923B]" />
          <span>Projects</span>
        </button>
        <button
          type="button"
          onClick={onScrollToBookshelf}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 border border-border-main bg-surface px-3 py-2 font-mono text-[10.5px] tracking-wider text-fg uppercase transition-colors hover:border-accent hover:text-accent"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#D9923B]" />
          <span>Stack</span>
        </button>
        <button
          type="button"
          onClick={onOpenAlfred}
          className="inline-flex cursor-pointer items-center justify-center gap-1.5 border border-border-main bg-surface px-3 py-2 font-mono text-[10.5px] tracking-wider text-fg uppercase transition-colors hover:border-accent hover:text-accent"
        >
          <Coffee className="h-3.5 w-3.5 text-[#D9923B]" />
          <span>Alfred</span>
        </button>
      </div>
    </div>
  );
}
