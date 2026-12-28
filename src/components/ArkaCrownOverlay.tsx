import { motion, useTransform, type MotionValue } from 'framer-motion';

interface ArkaCrownOverlayProps {
  progress: MotionValue<number>;
  variant?: 'desktop' | 'mobile';
}

interface LetterSpec {
  id: string;
  char: string;
  /** Exact SVG path matching the wide, bold geometric capitals of the Arka Frame logo */
  outerPath: string;
  /** Optional inner counter cutout path (for A and R) for clean steel-frame sketching */
  innerPath?: string;
  /** Local horizontal center inside the sign coordinate space (for crane hoist cable alignment) */
  centerX: number;
  /** Scroll window [sketchStart, lowerStart, lockEnd, fillEnd] */
  window: [number, number, number, number];
}

/**
 * Coordinates in sign local space: width 410 (0..410), letter height 84 (0..84).
 * Wide, bold geometric sans capitals modeled after the attached Arka Frame logo:
 * - Flat-top architectural A
 * - Wide rounded-bowl R with sturdy angled leg
 * - Sharp geometric K with balanced diagonal arms
 */
const LETTERS: LetterSpec[] = [
  {
    id: 'letter-a1',
    char: 'A',
    outerPath:
      'M 2,84 L 36,0 L 58,0 L 92,84 L 69,84 L 62,65 L 32,65 L 25,84 Z',
    innerPath: 'M 47,20 L 38,48 L 56,48 Z',
    centerX: 47,
    window: [0.09, 0.14, 0.25, 0.36],
  },
  {
    id: 'letter-r',
    char: 'R',
    outerPath:
      'M 108,84 L 108,0 L 154,0 C 177,0 189,11 189,28 C 189,41 182,50 170,54 L 191,84 L 166,84 L 148,57 L 130,57 L 130,84 Z',
    innerPath:
      'M 130,17 L 130,41 L 152,41 C 162,41 167,36 167,29 C 167,22 162,17 152,17 Z',
    centerX: 149,
    window: [0.16, 0.21, 0.32, 0.42],
  },
  {
    id: 'letter-k',
    char: 'K',
    outerPath:
      'M 210,84 L 210,0 L 232,0 L 232,37 L 269,0 L 296,0 L 256,39 L 299,84 L 270,84 L 238,49 L 232,55 L 232,84 Z',
    centerX: 249,
    window: [0.23, 0.28, 0.39, 0.49],
  },
  {
    id: 'letter-a2',
    char: 'A',
    outerPath:
      'M 314,84 L 348,0 L 370,0 L 404,84 L 381,84 L 374,65 L 344,65 L 337,84 Z',
    innerPath: 'M 359,20 L 350,48 L 368,48 Z',
    centerX: 359,
    window: [0.30, 0.35, 0.46, 0.56],
  },
];

// Sign placement inside the 1920x1080 construction photograph frame:
// Directly above the tallest right-wing roof parapet, in front of the rebar rods,
// cleanly beneath the tower crane jib so the hoist cable drops straight from the boom.
const SIGN_ORIGIN_X = 1094;
const SIGN_ORIGIN_Y = 178;

function CrownLetter({
  spec,
  progress,
}: {
  spec: LetterSpec;
  progress: MotionValue<number>;
}) {
  const [sketchStart, lowerStart, lockEnd, fillEnd] = spec.window;

  // 1. Orange steel-frame outline draws on smoothly
  const outlineLength = useTransform(progress, [sketchStart, lowerStart + 0.04], [0, 1]);
  const outlineOpacity = useTransform(
    progress,
    [sketchStart, sketchStart + 0.03, fillEnd, fillEnd + 0.08],
    [0, 1, 0.92, 0.42]
  );

  // 2. Crane lowers the framed letter from sky height onto the roof mounting rail
  const dropY = useTransform(progress, [lowerStart, lockEnd], [-78, 0]);

  // 3. Subtle settling fade on steel frame / solid letter group
  const groupOpacity = useTransform(progress, [sketchStart, sketchStart + 0.025], [0, 1]);

  // 4. Warm white face illuminates after the steel frame locks into place
  const fillOpacity = useTransform(progress, [lockEnd - 0.02, fillEnd], [0, 1]);

  // 5. Golden sunset backlight halo blooms softly behind each finished letter
  const glowOpacity = useTransform(progress, [lockEnd, fillEnd + 0.08], [0, 0.72]);

  // 6. Crane hoist cable drops down above this letter and retracts cleanly once mounted
  const cableOpacity = useTransform(
    progress,
    [sketchStart + 0.01, lowerStart + 0.02, lockEnd, lockEnd + 0.06],
    [0, 0.9, 0.85, 0]
  );
  // Top of cable meets the angled crane boom line directly overhead in the 1920x1080 photo.
  // Boom runs from (461, 157) to (1453, 99) → slope ≈ -0.0585
  const worldX = SIGN_ORIGIN_X + spec.centerX;
  const boomWorldY = 157 + (worldX - 461) * -0.0585;
  const boomLocalY = Math.min(boomWorldY - SIGN_ORIGIN_Y, -38);

  return (
    <motion.g style={{ opacity: groupOpacity }}>
      {/* Crane hoist cable + spreader bar lifting letter into place */}
      <motion.g style={{ opacity: cableOpacity, y: dropY }}>
        <line
          x1={spec.centerX}
          y1={boomLocalY}
          x2={spec.centerX}
          y2={-12}
          stroke="#D7DCE3"
          strokeWidth="1.3"
          strokeOpacity="0.82"
        />
        {/* Spreader bar and twin slings attached to top of letter */}
        <line
          x1={spec.centerX - 14}
          y1={-12}
          x2={spec.centerX + 14}
          y2={-12}
          stroke="#F89417"
          strokeWidth="2"
        />
        <line
          x1={spec.centerX - 12}
          y1={-12}
          x2={spec.centerX - 10}
          y2={0}
          stroke="#BFC6D0"
          strokeWidth="1"
        />
        <line
          x1={spec.centerX + 12}
          y1={-12}
          x2={spec.centerX + 10}
          y2={0}
          stroke="#BFC6D0"
          strokeWidth="1"
        />
        {/* Tiny trolley pulley block indicator */}
        <rect
          x={spec.centerX - 4}
          y={-15}
          width={8}
          height={6}
          rx={1}
          fill="#222732"
          stroke="#F89417"
          strokeWidth="1"
        />
      </motion.g>

      {/* Moving letter assembly */}
      <motion.g style={{ y: dropY }}>
        {/* Golden sunset halo backlight behind letter */}
        <motion.path
          d={spec.outerPath}
          style={{ opacity: glowOpacity }}
          fill="#F8B04A"
          filter="url(#arka-halo-glow)"
        />

        {/* Subtle physical drop shadow grounding letter on parapet & rebar */}
        <motion.path
          d={spec.outerPath}
          transform="translate(3, 5)"
          style={{ opacity: fillOpacity }}
          fill="#10131A"
          fillOpacity="0.52"
          fillRule="evenodd"
        />

        {/* Subtle dark steel depth extrusion behind warm white letter face */}
        <motion.path
          d={spec.outerPath}
          transform="translate(-2.5, 2.2)"
          style={{ opacity: fillOpacity }}
          fill="#282E3A"
          fillRule="evenodd"
        />

        {/* Warm white illuminated letter fill (outer + inner counter cutout via evenodd) */}
        <motion.path
          d={spec.innerPath ? `${spec.outerPath} ${spec.innerPath}` : spec.outerPath}
          style={{ opacity: fillOpacity }}
          fill="url(#arka-warm-white)"
          fillRule="evenodd"
        />

        {/* Subtle dark steel side bevel edge */}
        <motion.path
          d={spec.outerPath}
          style={{ opacity: fillOpacity }}
          fill="none"
          stroke="#303643"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />

        {/* Orange #F89417 steel-frame wireframe sketch drawn before fill */}
        <motion.path
          d={spec.outerPath}
          style={{ pathLength: outlineLength, opacity: outlineOpacity }}
          fill="none"
          stroke="#F89417"
          strokeWidth="2.4"
          strokeLinejoin="miter"
        />
        {spec.innerPath && (
          <motion.path
            d={spec.innerPath}
            style={{ pathLength: outlineLength, opacity: outlineOpacity }}
            fill="none"
            stroke="#F89417"
            strokeWidth="1.8"
          />
        )}
      </motion.g>
    </motion.g>
  );
}

export function ArkaCrownOverlay({ progress, variant = 'desktop' }: ArkaCrownOverlayProps) {
  // Structural mounting frame appears first so letters land on a real steel rig
  const frameOpacity = useTransform(progress, [0.04, 0.12], [0, 1]);
  const frameScaleX = useTransform(progress, [0.04, 0.15], [0, 1]);

  // "FRAME" subtitle + thin tapered orange lines reveal cleanly right as ARKA completes
  const subOpacity = useTransform(progress, [0.47, 0.59], [0, 1]);
  const subY = useTransform(progress, [0.47, 0.59], [8, 0]);
  const wingScaleX = useTransform(progress, [0.49, 0.62], [0, 1]);

  // Soft warm ambient light spill onto the concrete parapet directly below the sign
  const parapetGlowOpacity = useTransform(progress, [0.46, 0.60], [0, 0.65]);

  return (
    <svg
      aria-label="ARKA FRAME rooftop sign assembly"
      role="img"
      viewBox="0 0 1920 1080"
      preserveAspectRatio={variant === 'desktop' ? 'xMidYMid slice' : 'xMidYMid meet'}
      className="pointer-events-none h-full w-full select-none overflow-visible"
    >
      <defs>
        {/* Warm sunlit white face matching dusk amber horizon light */}
        <linearGradient id="arka-warm-white" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#FFFBF4" />
          <stop offset="55%" stopColor="#F5ECE0" />
          <stop offset="100%" stopColor="#E7D8C3" />
        </linearGradient>

        {/* Soft golden LED halo backlight glow */}
        <filter id="arka-halo-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="9" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
          </feMerge>
        </filter>

        {/* Warm ambient spill cast down onto roof parapet & steel rods */}
        <radialGradient id="arka-parapet-spill" cx="50%" cy="0%" r="70%">
          <stop offset="0%" stopColor="#F89417" stopOpacity="0.46" />
          <stop offset="55%" stopColor="#F8B04A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F8B04A" stopOpacity="0" />
        </radialGradient>

        {/* Subtle tapered orange lines flanking "FRAME" matching the attached logo */}
        <linearGradient id="arka-orange-left" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F89417" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#F89417" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="arka-orange-right" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F89417" stopOpacity="1" />
          <stop offset="100%" stopColor="#F89417" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {/* Perspective-matched rooftop coordinate group mounted on top parapet in front of steel rods */}
      <g transform={`translate(${SIGN_ORIGIN_X}, ${SIGN_ORIGIN_Y}) skewY(-0.9) rotate(-0.4)`}>
        {/* Ambient golden backlight wash across the roofline right behind the sign */}
        <motion.ellipse
          cx={203}
          cy={86}
          rx={245}
          ry={46}
          fill="url(#arka-parapet-spill)"
          style={{ opacity: parapetGlowOpacity }}
        />

        {/* Steel mounting frame anchored into concrete roof parapet in front of rebar */}
        <motion.g style={{ opacity: frameOpacity }}>
          {/* Vertical support struts descending to concrete roof edge */}
          {[22, 108, 203, 298, 386].map((x) => (
            <g key={`strut-${x}`}>
              <line
                x1={x}
                y1={24}
                x2={x}
                y2={118}
                stroke="#1F2530"
                strokeWidth="3.5"
                strokeOpacity="0.88"
              />
              <line
                x1={x - 1}
                y1={24}
                x2={x - 1}
                y2={118}
                stroke="#596273"
                strokeWidth="1"
                strokeOpacity="0.55"
              />
              {/* Parapet mounting baseplate */}
              <rect
                x={x - 6}
                y={114}
                width={12}
                height={4}
                fill="#1D222C"
              />
            </g>
          ))}

          {/* Rear steel truss horizontal beams */}
          <motion.line
            x1={6}
            y1={28}
            x2={400}
            y2={28}
            stroke="#262C38"
            strokeWidth="3"
            style={{ scaleX: frameScaleX, originX: 0.5, transformBox: 'fill-box' }}
          />
          <motion.line
            x1={2}
            y1={84}
            x2={404}
            y2={84}
            stroke="#202530"
            strokeWidth="4.2"
            style={{ scaleX: frameScaleX, originX: 0.5, transformBox: 'fill-box' }}
          />
          {/* Subtle top warm amber rim reflection along lower rail */}
          <motion.line
            x1={2}
            y1={82.5}
            x2={404}
            y2={82.5}
            stroke="#F89417"
            strokeOpacity="0.48"
            strokeWidth="1"
            style={{ scaleX: frameScaleX, originX: 0.5, transformBox: 'fill-box' }}
          />
        </motion.g>

        {/* Four crane-lowered steel-framed illuminated letters: A · R · K · A */}
        {LETTERS.map((letter) => (
          <CrownLetter key={letter.id} spec={letter} progress={progress} />
        ))}

        {/* Small widely spaced "FRAME" with thin orange tapered lines on each side */}
        <motion.g style={{ opacity: subOpacity, y: subY }}>
          {/* Backing plate shadow for legibility over rebar rods */}
          <rect
            x={108}
            y={94}
            width={190}
            height={24}
            rx={2}
            fill="#161A22"
            fillOpacity="0.34"
          />

          {/* Tapered orange left line */}
          <motion.polygon
            points="10,106 130,103.5 130,108.5"
            fill="url(#arka-orange-left)"
            style={{ scaleX: wingScaleX, originX: 1, transformBox: 'fill-box' }}
          />

          {/* Tapered orange right line */}
          <motion.polygon
            points="396,106 276,103.5 276,108.5"
            fill="url(#arka-orange-right)"
            style={{ scaleX: wingScaleX, originX: 0, transformBox: 'fill-box' }}
          />

          {/* Subtle golden halo beneath FRAME */}
          <text
            x={203}
            y={113}
            textAnchor="middle"
            fill="#F89417"
            filter="url(#arka-halo-glow)"
            opacity="0.48"
            style={{
              fontFamily: 'Jost, system-ui, sans-serif',
              fontSize: '20px',
              fontWeight: 600,
              letterSpacing: '0.44em',
            }}
          >
            FRAME
          </text>

          {/* Crisp widely spaced FRAME wordmark */}
          <text
            x={203}
            y={113}
            textAnchor="middle"
            fill="#FAF3E8"
            style={{
              fontFamily: 'Jost, system-ui, sans-serif',
              fontSize: '20px',
              fontWeight: 600,
              letterSpacing: '0.44em',
            }}
          >
            FRAME
          </text>
        </motion.g>
      </g>
    </svg>
  );
}
