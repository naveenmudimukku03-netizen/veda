import { motion } from 'framer-motion';

/**
 * 3D-shaded Cute Teddy Bear SVG with soft radial gradients, specular highlights,
 * and gentle 3D tilt/float animation.
 */
export function TeddyBear3D({ className = 'w-28 h-28', waving = true }) {
  return (
    <motion.div
      className={`relative inline-block preserve-3d ${className}`}
      animate={
        waving
          ? {
              y: [0, -10, 0],
              rotateY: [-6, 6, -6],
              rotateZ: [-2, 2, -2],
            }
          : {}
      }
      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 200 210" className="w-full h-full drop-shadow-[0_18px_24px_rgba(139,104,85,0.22)]">
        <defs>
          <radialGradient id="teddyFur" cx="40%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#E6C3A5" />
            <stop offset="55%" stopColor="#C89D7C" />
            <stop offset="100%" stopColor="#9C7154" />
          </radialGradient>
          <radialGradient id="teddyBelly" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF8EF" />
            <stop offset="70%" stopColor="#F5DEC9" />
            <stop offset="100%" stopColor="#DFBE9F" />
          </radialGradient>
          <radialGradient id="pinkCheek" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F4A8BC" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F8DDE5" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="goldCrown" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCE79C" />
            <stop offset="50%" stopColor="#D9B76E" />
            <stop offset="100%" stopColor="#B58B3C" />
          </linearGradient>
        </defs>

        {/* Ears */}
        <circle cx="52" cy="52" r="24" fill="url(#teddyFur)" />
        <circle cx="52" cy="54" r="13" fill="#F8DDE5" />
        <circle cx="148" cy="52" r="24" fill="url(#teddyFur)" />
        <circle cx="148" cy="54" r="13" fill="#F8DDE5" />

        {/* Body */}
        <ellipse cx="100" cy="148" rx="46" ry="44" fill="url(#teddyFur)" />
        <ellipse cx="100" cy="150" rx="30" ry="30" fill="url(#teddyBelly)" />

        {/* Left & Right Arms */}
        <motion.ellipse
          cx="50"
          cy="135"
          rx="16"
          ry="24"
          transform="rotate(28 50 135)"
          fill="url(#teddyFur)"
          animate={waving ? { rotate: [24, 38, 24] } : {}}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <ellipse cx="150" cy="138" rx="16" ry="24" transform="rotate(-24 150 138)" fill="url(#teddyFur)" />

        {/* Feet */}
        <ellipse cx="70" cy="186" rx="19" ry="14" fill="url(#teddyFur)" />
        <ellipse cx="70" cy="186" rx="10" ry="7" fill="#F8DDE5" />
        <ellipse cx="130" cy="186" rx="19" ry="14" fill="url(#teddyFur)" />
        <ellipse cx="130" cy="186" rx="10" ry="7" fill="#F8DDE5" />

        {/* Head */}
        <circle cx="100" cy="86" r="46" fill="url(#teddyFur)" />

        {/* Mini Birthday Crown */}
        <path
          d="M78 44 L84 22 L100 34 L116 22 L122 44 Z"
          fill="url(#goldCrown)"
          stroke="#FFF8EF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="84" cy="21" r="3" fill="#F8DDE5" />
        <circle cx="100" cy="18" r="3.5" fill="#FFF8EF" />
        <circle cx="116" cy="21" r="3" fill="#F8DDE5" />

        {/* Snout */}
        <ellipse cx="100" cy="98" rx="20" ry="15" fill="url(#teddyBelly)" />
        <ellipse cx="100" cy="92" rx="7" ry="5" fill="#5C4438" />
        <path d="M93 102 Q100 108 107 102" fill="none" stroke="#5C4438" strokeWidth="2.4" strokeLinecap="round" />

        {/* Eyes with 3D catchlight */}
        <circle cx="80" cy="80" r="5.5" fill="#3B2921" />
        <circle cx="78.3" cy="78.2" r="2" fill="#FFFFFF" />
        <circle cx="120" cy="80" r="5.5" fill="#3B2921" />
        <circle cx="118.3" cy="78.2" r="2" fill="#FFFFFF" />

        {/* Rosy Cheeks */}
        <circle cx="68" cy="93" r="10" fill="url(#pinkCheek)" />
        <circle cx="132" cy="93" r="10" fill="url(#pinkCheek)" />

        {/* Pastel Bowtie */}
        <path d="M84 128 L100 134 L84 140 Z" fill="#F8DDE5" />
        <path d="M116 128 L100 134 L116 140 Z" fill="#F8DDE5" />
        <circle cx="100" cy="134" r="4.5" fill="#D9B76E" />
      </svg>
    </motion.div>
  );
}

/**
 * 3D-styled glossy pastel balloon with string
 */
export function Balloon3D({ color = '#F8DDE5', highlight = '#FFFFFF', size = 64, className = '' }) {
  return (
    <svg
      width={size}
      height={size * 1.45}
      viewBox="0 0 80 116"
      className={`drop-shadow-[0_12px_18px_rgba(139,104,85,0.16)] ${className}`}
    >
      <defs>
        <radialGradient id={`b-${color.replace('#', '')}`} cx="32%" cy="28%" r="68%">
          <stop offset="0%" stopColor={highlight} stopOpacity="0.95" />
          <stop offset="35%" stopColor={color} />
          <stop offset="100%" stopColor="#8B6855" stopOpacity="0.32" />
        </radialGradient>
      </defs>
      <path
        d="M40 76 Q36 90 42 100 Q45 108 39 115"
        fill="none"
        stroke="#D9B76E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <polygon points="36,75 44,75 40,69" fill={color} />
      <ellipse cx="40" cy="38" rx="28" ry="34" fill={`url(#b-${color.replace('#', '')})`} />
      <ellipse cx="29" cy="24" rx="7" ry="12" transform="rotate(-20 29 24)" fill="#FFFFFF" fillOpacity="0.55" />
    </svg>
  );
}

/**
 * Soft 3D Cloud SVG
 */
export function Cloud3D({ className = 'w-32 opacity-80' }) {
  return (
    <svg viewBox="0 0 180 90" className={`drop-shadow-[0_10px_20px_rgba(139,104,85,0.08)] ${className}`}>
      <defs>
        <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F8DDE5" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <path
        d="M35 72 H142 C156 72 166 62 166 49 C166 37 157 28 145 27 C141 13 128 4 113 4 C99 4 87 12 82 24 C77 20 70 18 63 18 C47 18 35 30 35 45 C23 46 14 54 14 60 C14 67 23 72 35 72 Z"
        fill="url(#cloudGrad)"
      />
    </svg>
  );
}

/**
 * 3D Interactive Tilt Wrapper for cards
 */
export function TiltCard3D({ children, className = '', intensity = 10 }) {
  return (
    <motion.div
      className={`perspective-1000 ${className}`}
      whileHover={{ scale: 1.02, rotateX: 2, rotateY: -2, z: 20 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.div>
  );
}
