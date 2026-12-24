import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';
import { Balloon3D } from './Illustrations3D';

const BALLOON_COLORS = [
  { color: '#F8DDE5', label: 'Pink Balloon' },
  { color: '#E9E0F5', label: 'Lavender Balloon' },
  { color: '#F6C9AE', label: 'Peach Balloon' },
  { color: '#D9B76E', label: 'Gold Balloon' },
];

export default function BalloonWishes() {
  const { config } = useSiteConfig();
  const [revealedWish, setRevealedWish] = useState(
    'Tap any floating balloon above to pop open a sweet birthday wish!'
  );
  const [activeBalloon, setActiveBalloon] = useState(null);

  const handleBalloonClick = (idx) => {
    setActiveBalloon(idx);
    const list = config.balloonWishes.length ? config.balloonWishes : ['Happy 1st Birthday! 🌟'];
    const randomWish = list[Math.floor(Math.random() * list.length)];
    setRevealedWish(randomWish);
  };

  return (
    <div className="storybook-card flex flex-col items-center justify-between rounded-3xl p-6 sm:p-8 text-center">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9E0F5]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8B6855]">
          <Sparkles className="h-3 w-3 text-[#D9B76E]" />
          Floating Surprises
        </span>
        <h3 className="mt-3 font-serif text-2xl font-bold text-[#5C4438]">
          Balloon Wishes
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#8B6855]">
          Click a pastel balloon to reveal a hidden birthday blessing.
        </p>
      </div>

      {/* Interactive Balloons */}
      <div className="my-6 flex items-center justify-center gap-3 sm:gap-5">
        {BALLOON_COLORS.map((b, idx) => (
          <motion.button
            key={b.label}
            type="button"
            aria-label={b.label}
            onClick={() => handleBalloonClick(idx)}
            animate={{
              y: [0, -10 - idx * 2, 0],
              rotate: activeBalloon === idx ? [0, -12, 12, 0] : [-2, 2, -2],
            }}
            transition={{
              duration: 3.2 + idx * 0.4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            whileHover={{ scale: 1.15, y: -14 }}
            whileTap={{ scale: 0.85 }}
            className="cursor-pointer focus:outline-none"
          >
            <Balloon3D color={b.color} size={52} />
          </motion.button>
        ))}
      </div>

      {/* Revealed Message */}
      <AnimatePresence mode="wait">
        <motion.div
          key={revealedWish}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="w-full rounded-2xl border border-[#D9B76E]/30 bg-white/85 p-4 text-sm font-medium text-[#5C4438] shadow-inner"
        >
          {revealedWish}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
