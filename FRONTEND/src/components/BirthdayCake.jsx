import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function BirthdayCake() {
  const { config } = useSiteConfig();
  const [candleLit, setCandleLit] = useState(true);

  const handleBlowCandle = () => {
    if (!candleLit) return;
    setCandleLit(false);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#F8DDE5', '#F6C9AE', '#E9E0F5', '#D9B76E', '#FFF8EF'],
    });
  };

  return (
    <div className="storybook-card flex flex-col items-center justify-between rounded-3xl p-6 sm:p-8 text-center">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F8DDE5]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8B6855]">
          <Sparkles className="h-3 w-3 text-[#D9B76E]" />
          Interactive Wish
        </span>
        <h3 className="mt-3 font-serif text-2xl font-bold text-[#5C4438]">
          Make a Birthday Wish
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#8B6855]">
          {candleLit
            ? 'Tap the cake or flame to blow out Veda’s first candle!'
            : 'Yay! Your wish is floating up to the stars!'}
        </p>
      </div>

      {/* 3D-Shaded Interactive Cake */}
      <motion.button
        type="button"
        onClick={handleBlowCandle}
        whileHover={{ scale: 1.03, rotateY: 4 }}
        whileTap={{ scale: 0.97 }}
        aria-label={candleLit ? 'Blow out the birthday candle' : 'Birthday candle blown out'}
        className="perspective-1000 relative my-6 cursor-pointer focus:outline-none"
      >
        <svg viewBox="0 0 220 210" className="h-52 w-52 sm:h-56 sm:w-56 drop-shadow-[0_18px_24px_rgba(139,104,85,0.2)]">
          <defs>
            <linearGradient id="cakeBase" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F8DDE5" />
              <stop offset="50%" stopColor="#FDEBF0" />
              <stop offset="100%" stopColor="#E9BFCF" />
            </linearGradient>
            <linearGradient id="cakeTop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E9E0F5" />
              <stop offset="50%" stopColor="#F6F1FC" />
              <stop offset="100%" stopColor="#D7C8EC" />
            </linearGradient>
            <linearGradient id="plateGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D9B76E" />
              <stop offset="50%" stopColor="#FCE79C" />
              <stop offset="100%" stopColor="#B88E44" />
            </linearGradient>
          </defs>

          {/* Gold Cake Stand */}
          <ellipse cx="110" cy="182" rx="86" ry="12" fill="url(#plateGrad)" />
          <rect x="96" y="182" width="28" height="14" rx="4" fill="#C79F52" />
          <ellipse cx="110" cy="197" rx="45" ry="6" fill="url(#plateGrad)" />

          {/* Bottom Tier */}
          <rect x="38" y="122" width="144" height="58" rx="16" fill="url(#cakeBase)" />
          <path
            d="M38 134 Q55 150 72 134 Q90 150 110 134 Q130 150 148 134 Q165 150 182 134 L182 122 L38 122 Z"
            fill="#FFF8EF"
          />

          {/* Top Tier */}
          <rect x="58" y="76" width="104" height="48" rx="14" fill="url(#cakeTop)" />
          <path
            d="M58 88 Q72 102 86 88 Q100 102 110 88 Q122 102 136 88 Q150 102 162 88 L162 76 L58 76 Z"
            fill="#FFF8EF"
          />

          {/* Decorative Gold "1" on Cake */}
          <text
            x="110"
            y="165"
            textAnchor="middle"
            fill="#B88E44"
            fontSize="24"
            fontFamily="Playfair Display, serif"
            fontWeight="bold"
          >
            1
          </text>

          {/* Single Candle */}
          <rect x="104" y="42" width="12" height="34" rx="4" fill="#F6C9AE" />
          <line x1="104" y1="52" x2="116" y2="56" stroke="#FFF8EF" strokeWidth="2" />
          <line x1="104" y1="62" x2="116" y2="66" stroke="#FFF8EF" strokeWidth="2" />
          <line x1="110" y1="36" x2="110" y2="42" stroke="#5C4438" strokeWidth="2" strokeLinecap="round" />

          {/* Animated Flame */}
          {candleLit && (
            <motion.g
              animate={{ scale: [1, 1.12, 0.96, 1], rotate: [-3, 3, -2, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '110px 34px' }}
            >
              <ellipse cx="110" cy="24" rx="11" ry="15" fill="#FCE79C" fillOpacity="0.4" />
              <path
                d="M110 10 C116 18 118 27 110 34 C102 27 104 18 110 10 Z"
                fill="#F59E0B"
              />
              <path
                d="M110 17 C113 22 114 28 110 32 C106 28 107 22 110 17 Z"
                fill="#FEF3C7"
              />
            </motion.g>
          )}
        </svg>
      </motion.button>

      <AnimatePresence mode="wait">
        {candleLit ? (
          <motion.button
            key="blow-btn"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            type="button"
            onClick={handleBlowCandle}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B6855] to-[#A47C66] px-6 py-2.5 text-xs font-semibold text-white shadow-md hover:scale-105 transition-transform"
          >
            <Flame className="h-4 w-4 text-[#FCE79C]" />
            Blow Out Candle
          </motion.button>
        ) : (
          <motion.div
            key="wish-made"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <p className="rounded-2xl bg-[#F8DDE5]/60 px-4 py-2 text-xs font-semibold text-[#5C4438]">
              Happy 1st Birthday, {config.profile.shortName}! 🎉
            </p>
            <button
              type="button"
              onClick={() => setCandleLit(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8B6855] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Relight Candle
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
