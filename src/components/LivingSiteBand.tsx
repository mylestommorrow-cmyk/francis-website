import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export type SiteBandVariant = 'gallery' | 'services' | 'materials' | 'contact';

interface LivingSiteBandProps {
  variant: SiteBandVariant;
}

/** Shared flat architectural line-art motifs in navy #303643 and orange #F89417 */
function WelderSparkCluster({ x, y, delay = '0s' }: { x: number; y: number; delay?: string }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Helmeted welder silhouette */}
      <circle cx="0" cy="-16" r="3.6" fill="#F89417" />
      <rect x="-4.5" y="-12" width="9" height="11" rx="2" fill="#303643" />
      <line x1="-2.5" y1="-1" x2="-4" y2="8" stroke="#303643" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="2.5" y1="-1" x2="4" y2="8" stroke="#303643" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="4" y1="-9" x2="11" y2="-6" stroke="#303643" strokeWidth="2" strokeLinecap="round" />
      {/* Active welding sparks */}
      <g className="site-spark" style={{ animationDelay: delay }}>
        <circle cx="13" cy="-6" r="2.6" fill="#F89417" />
        <circle cx="13" cy="-6" r="5.5" fill="#F89417" fillOpacity="0.28" />
        <line x1="13" y1="-6" x2="18" y2="-11" stroke="#F89417" strokeWidth="1.2" />
        <line x1="13" y1="-6" x2="20" y2="-4" stroke="#F89417" strokeWidth="1.1" />
        <line x1="13" y1="-6" x2="15" y2="-1" stroke="#F89417" strokeWidth="1.1" />
      </g>
      <circle
        cx="14"
        cy="-6"
        r="1.3"
        fill="#F89417"
        className="site-spark-fly"
        style={{ animationDelay: delay }}
      />
    </g>
  );
}

function WalkingWorker({
  x,
  y,
  className = 'site-worker-a',
  facingLeft = false,
}: {
  x: number;
  y: number;
  className?: string;
  facingLeft?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className={className}>
        <g transform={facingLeft ? 'scale(-1, 1)' : undefined}>
          {/* Safety helmet */}
          <path d="M -4.2 -17 A 4.2 3.8 0 0 1 4.2 -17 Z" fill="#F89417" />
          <rect x="-5" y="-17.5" width="10" height="1.6" rx="0.8" fill="#F89417" />
          {/* Head */}
          <circle cx="0" cy="-14" r="2.5" fill="#303643" fillOpacity="0.65" />
          {/* Hi-vis vest torso */}
          <rect x="-4" y="-11" width="8" height="10" rx="1.6" fill="#303643" />
          <line x1="-4" y1="-6" x2="4" y2="-6" stroke="#F89417" strokeWidth="1.8" />
          {/* Striding legs */}
          <line x1="-1.8" y1="-1" x2="-4.2" y2="8" stroke="#303643" strokeWidth="2.1" strokeLinecap="round" />
          <line x1="1.8" y1="-1" x2="4.2" y2="8" stroke="#303643" strokeWidth="2.1" strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

function Excavator({ x, y, flip = false }: { x: number; y: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y}) ${flip ? 'scale(-1, 1)' : ''}`}>
      {/* Tracks */}
      <rect x="-26" y="-10" width="52" height="10" rx="5" fill="#303643" />
      <circle cx="-18" cy="-5" r="2.6" fill="#F5F1EB" fillOpacity="0.7" />
      <circle cx="0" cy="-5" r="2.6" fill="#F5F1EB" fillOpacity="0.7" />
      <circle cx="18" cy="-5" r="2.6" fill="#F5F1EB" fillOpacity="0.7" />
      {/* Cab body */}
      <rect x="-22" y="-27" width="32" height="17" rx="2.5" fill="#F89417" />
      <rect x="-12" y="-24" width="13" height="9" rx="1.5" fill="#303643" fillOpacity="0.82" />
      <rect x="-26" y="-23" width="6" height="13" rx="1" fill="#303643" />
      {/* Articulated digging boom */}
      <g className="site-excavator-boom">
        <path
          d="M 8,-20 L 42,-58 L 50,-53 L 16,-16 Z"
          fill="#F89417"
          stroke="#303643"
          strokeWidth="1.2"
        />
        <g transform="translate(46, -55)">
          <g className="site-excavator-stick">
            <path
              d="M 0,0 L 34,26 L 30,32 L -4,6 Z"
              fill="#303643"
            />
            {/* Bucket */}
            <path
              d="M 30,26 L 44,34 L 38,44 L 22,38 Z"
              fill="#F89417"
              stroke="#303643"
              strokeWidth="1"
            />
          </g>
        </g>
      </g>
      {/* Dirt mound */}
      <path d="M 52,0 Q 78,-18 106,0 Z" fill="#303643" fillOpacity="0.28" />
    </g>
  );
}

function MixerTruck({ y, direction = 'ltr', delay = '0s' }: { y: number; direction?: 'ltr' | 'rtl'; delay?: string }) {
  const isRtl = direction === 'rtl';
  return (
    <g
      transform={`translate(0, ${y})`}
      className={isRtl ? 'site-truck-rtl' : 'site-truck-ltr'}
      style={{ animationDelay: delay }}
    >
      <g transform={isRtl ? 'scale(-1, 1)' : undefined}>
        {/* Chassis */}
        <rect x="-52" y="-12" width="102" height="7" rx="2" fill="#303643" />
        {/* Cab */}
        <path d="M 22,-12 L 22,-32 L 42,-32 L 50,-22 L 50,-12 Z" fill="#303643" />
        <path d="M 33,-28 L 41,-28 L 46,-21 L 33,-21 Z" fill="#F5F1EB" fillOpacity="0.82" />
        {/* Rotating concrete mixer drum */}
        <g className="site-drum-bounce">
          <path
            d="M -48,-16 L -38,-36 L 14,-32 L 18,-16 Z"
            fill="#F89417"
            stroke="#303643"
            strokeWidth="1.2"
          />
          <line x1="-22" y1="-34" x2="-14" y2="-16" stroke="#303643" strokeWidth="2.2" strokeOpacity="0.55" />
          <line x1="-4" y1="-33" x2="2" y2="-16" stroke="#303643" strokeWidth="2.2" strokeOpacity="0.55" />
        </g>
        {/* Wheels */}
        <circle cx="-32" cy="-3" r="7.5" fill="#303643" />
        <circle cx="-32" cy="-3" r="3" fill="#F5F1EB" />
        <circle cx="-12" cy="-3" r="7.5" fill="#303643" />
        <circle cx="-12" cy="-3" r="3" fill="#F5F1EB" />
        <circle cx="36" cy="-3" r="7.5" fill="#303643" />
        <circle cx="36" cy="-3" r="3" fill="#F5F1EB" />
      </g>
    </g>
  );
}

function TowerCrane({
  mastX,
  baseY,
  topY,
  jibSpan,
  facing = 'right',
  sweepClass = 'site-crane-a',
  hoistClass = 'site-hoist-a',
}: {
  mastX: number;
  baseY: number;
  topY: number;
  jibSpan: number;
  facing?: 'left' | 'right';
  sweepClass?: string;
  hoistClass?: string;
}) {
  const dir = facing === 'right' ? 1 : -1;
  const mastHeight = baseY - topY;
  const rungCount = Math.max(4, Math.floor(mastHeight / 28));
  const beamX = mastX + dir * jibSpan * 0.62;

  return (
    <g>
      {/* Lattice tower mast */}
      <g stroke="#303643" fill="none" strokeWidth="1.5">
        <line x1={mastX - 7} y1={baseY} x2={mastX - 7} y2={topY} />
        <line x1={mastX + 7} y1={baseY} x2={mastX + 7} y2={topY} />
        {Array.from({ length: rungCount }).map((_, i) => {
          const y1 = baseY - i * 28;
          const y2 = Math.max(topY, y1 - 28);
          return (
            <g key={`rung-${mastX}-${i}`}>
              <line x1={mastX - 7} y1={y2} x2={mastX + 7} y2={y2} strokeOpacity="0.65" />
              <line x1={mastX - 7} y1={y1} x2={mastX + 7} y2={y2} strokeOpacity="0.45" />
            </g>
          );
        })}
      </g>

      {/* Cab & slewing ring */}
      <rect x={mastX - 10} y={topY - 2} width="20" height="10" fill="#F89417" />

      {/* Gently swinging jib boom + hoisting steel beam */}
      <g
        className={sweepClass}
        style={{ transformOrigin: `${mastX}px ${topY + 3}px` }}
      >
        <g stroke="#303643" strokeWidth="1.6">
          <line x1={mastX - dir * 56} y1={topY + 3} x2={mastX + dir * jibSpan} y2={topY + 3} />
          <line x1={mastX} y1={topY - 26} x2={mastX + dir * jibSpan * 0.72} y2={topY + 3} strokeWidth="1.1" strokeOpacity="0.6" />
          <line x1={mastX} y1={topY - 26} x2={mastX - dir * 48} y2={topY + 3} strokeWidth="1.1" strokeOpacity="0.6" />
        </g>
        {/* Counterweight */}
        <rect
          x={facing === 'right' ? mastX - 58 : mastX + 38}
          y={topY + 4}
          width="20"
          height="11"
          fill="#303643"
        />
        {/* Hoisted orange steel I-beam */}
        <g className={hoistClass}>
          <line x1={beamX} y1={topY + 4} x2={beamX} y2={topY + 86} stroke="#303643" strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1={beamX} y1={topY + 86} x2={beamX - 24} y2={topY + 102} stroke="#303643" strokeWidth="1" />
          <line x1={beamX} y1={topY + 86} x2={beamX + 24} y2={topY + 102} stroke="#303643" strokeWidth="1" />
          <rect x={beamX - 32} y={topY + 102} width="64" height="7" rx="1" fill="#F89417" />
          <rect x={beamX - 32} y={topY + 109} width="64" height="2" fill="#303643" />
        </g>
      </g>
    </g>
  );
}

function ScaffoldFrame({ x, y, width, floors }: { x: number; y: number; width: number; floors: number }) {
  const floorH = 34;
  const totalH = floors * floorH;
  const cols = Math.max(2, Math.floor(width / 38));
  const stepX = width / cols;

  return (
    <g stroke="#303643" fill="none" strokeWidth="1.1" strokeOpacity="0.58">
      {Array.from({ length: cols + 1 }).map((_, i) => (
        <line key={`sc-v-${x}-${i}`} x1={x + i * stepX} y1={y - totalH} x2={x + i * stepX} y2={y} />
      ))}
      {Array.from({ length: floors + 1 }).map((_, j) => (
        <line key={`sc-h-${x}-${j}`} x1={x} y1={y - j * floorH} x2={x + width} y2={y - j * floorH} />
      ))}
      {/* Diagonal bracing */}
      {Array.from({ length: floors }).map((_, j) => (
        <line
          key={`sc-d-${x}-${j}`}
          x1={x}
          y1={y - j * floorH}
          x2={x + stepX}
          y2={y - (j + 1) * floorH}
          strokeOpacity="0.34"
        />
      ))}
    </g>
  );
}

export function LivingSiteBand({ variant }: LivingSiteBandProps) {
  const bandRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: bandRef,
    offset: ['start end', 'end start'],
  });

  // Scroll-linked rising building floor silhouettes (new floors slowly rise as user scrolls!)
  const risingFloorScale = useTransform(scrollYProgress, [0.05, 0.72], [0.22, 1]);
  const distantParallaxY = useTransform(scrollYProgress, [0, 1], [18, -24]);

  return (
    <div
      ref={bandRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMax slice"
        className="h-full w-full opacity-[0.22] md:opacity-[0.26]"
      >
        {/* BACK LAYER: Distant city skyline & rising building frames */}
        <motion.g style={{ y: distantParallaxY }} fill="#303643" fillOpacity="0.14">
          {variant === 'gallery' && (
            <path d="M 0,900 V 740 H 78 V 680 H 148 V 740 H 220 V 640 H 310 V 740 H 1120 V 665 H 1210 V 610 H 1295 V 740 H 1370 V 690 H 1440 V 900 Z" />
          )}
          {variant === 'services' && (
            <path d="M 0,900 V 700 H 95 V 590 H 185 V 700 H 270 V 650 H 355 V 760 H 1180 V 670 H 1265 V 735 H 1350 V 615 H 1440 V 900 Z" />
          )}
          {variant === 'materials' && (
            <path d="M 0,900 V 720 H 115 V 630 H 200 V 720 H 1190 V 640 H 1280 V 700 H 1365 V 600 H 1440 V 900 Z" />
          )}
          {variant === 'contact' && (
            <path d="M 0,900 V 760 H 130 V 680 H 215 V 760 H 1150 V 650 H 1255 V 720 H 1345 V 620 H 1440 V 900 Z" />
          )}
        </motion.g>

        {/* Scroll-linked rising structural floors positioned cleanly along outer edges */}
        {variant === 'gallery' && (
          <>
            {/* Left edge rising building frame */}
            <motion.g
              style={{
                scaleY: risingFloorScale,
                transformOrigin: '60px 880px',
              }}
            >
              <ScaffoldFrame x={16} y={880} width={114} floors={6} />
              <rect x="26" y="704" width="94" height="6" fill="#F89417" fillOpacity="0.55" />
            </motion.g>

            {/* Right edge tower crane hoisting steel beam + scaffolding */}
            <g className="hidden md:block">
              <ScaffoldFrame x={1302} y={880} width={114} floors={7} />
              <TowerCrane mastX={1345} baseY={880} topY={190} jibSpan={175} facing="left" sweepClass="site-crane-b" hoistClass="site-hoist-a" />
              <WelderSparkCluster x={1318} y={642} delay="0.4s" />
            </g>

            {/* Mobile lighter edge cue */}
            <g className="md:hidden">
              <TowerCrane mastX={1335} baseY={880} topY={320} jibSpan={140} facing="left" sweepClass="site-crane-b" hoistClass="site-hoist-a" />
            </g>

            {/* Bottom horizon */}
            <line x1="0" y1="880" x2="1440" y2="880" stroke="#303643" strokeWidth="1.5" strokeOpacity="0.4" />
            <MixerTruck y={878} direction="ltr" />
            <g className="hidden md:block">
              <WalkingWorker x={140} y={872} className="site-worker-a" />
            </g>
          </>
        )}

        {variant === 'services' && (
          <>
            {/* Left edge rising tower (visible alongside sticky Services title, kept clear of copy) */}
            <motion.g
              style={{
                scaleY: risingFloorScale,
                transformOrigin: '80px 880px',
              }}
            >
              <ScaffoldFrame x={18} y={880} width={128} floors={9} />
              <line x1="18" y1="574" x2="146" y2="574" stroke="#F89417" strokeWidth="3.2" />
            </motion.g>

            {/* Left outer crane */}
            <TowerCrane mastX={84} baseY={880} topY={170} jibSpan={170} facing="right" sweepClass="site-crane-a" hoistClass="site-hoist-b" />

            {/* Right edge welder + scaffold (desktop only to keep phones fast & uncluttered) */}
            <g className="hidden lg:block">
              <ScaffoldFrame x={1336} y={880} width={88} floors={6} />
              <WelderSparkCluster x={1360} y={676} delay="1.1s" />
              <WalkingWorker x={1255} y={872} className="site-worker-b" facingLeft />
            </g>

            <line x1="0" y1="880" x2="1440" y2="880" stroke="#303643" strokeWidth="1.5" strokeOpacity="0.4" />
            <Excavator x={148} y={879} />
          </>
        )}

        {variant === 'materials' && (
          <>
            {/* Rising outer framing piers */}
            <motion.g
              style={{
                scaleY: risingFloorScale,
                transformOrigin: '1360px 880px',
              }}
            >
              <ScaffoldFrame x={1294} y={880} width={126} floors={6} />
              <rect x="1302" y="676" width="110" height="5" fill="#F89417" fillOpacity="0.58" />
            </motion.g>

            {/* Upper-left calm crane silhouette */}
            <g className="hidden md:block">
              <TowerCrane mastX={72} baseY={880} topY={240} jibSpan={150} facing="right" sweepClass="site-crane-a" hoistClass="site-hoist-a" />
              <WelderSparkCluster x={96} y={642} delay="1.6s" />
              <WalkingWorker x={1210} y={872} className="site-worker-a" facingLeft />
            </g>

            <line x1="0" y1="880" x2="1440" y2="880" stroke="#303643" strokeWidth="1.5" strokeOpacity="0.4" />
            <MixerTruck y={878} direction="rtl" delay="-8s" />
            <g className="hidden md:block">
              <Excavator x={1290} y={879} flip />
            </g>
          </>
        )}

        {variant === 'contact' && (
          <>
            {/* Calm outer edge finishing tower keeping enquiry form spotless */}
            <motion.g
              style={{
                scaleY: risingFloorScale,
                transformOrigin: '1360px 880px',
              }}
            >
              <ScaffoldFrame x={1320} y={880} width={104} floors={7} />
            </motion.g>

            <g className="hidden md:block">
              <TowerCrane mastX={1376} baseY={880} topY={220} jibSpan={150} facing="left" sweepClass="site-crane-b" hoistClass="site-hoist-b" />
              <WelderSparkCluster x={1346} y={676} delay="0.8s" />
              <WalkingWorker x={80} y={872} className="site-worker-a" />
            </g>

            <line x1="0" y1="880" x2="1440" y2="880" stroke="#303643" strokeWidth="1.5" strokeOpacity="0.38" />
            <Excavator x={200} y={879} />
            <g className="hidden sm:block">
              <MixerTruck y={878} direction="ltr" delay="-14s" />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
