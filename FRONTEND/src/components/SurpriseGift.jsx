import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Gift, Heart, Sparkles } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function SurpriseGift() {
  const { config } = useSiteConfig();
  const [opened, setOpened] = useState(false);

  const handleToggleGift = () => {
    const next = !opened;
    setOpened(next);
    if (next) {
      confetti({
        particleCount: 65,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#F8DDE5', '#D9B76E', '#E9E0F5', '#F6C9AE'],
      });
    }
  };

  return (
    <div className="storybook-card flex flex-col items-center justify-between rounded-3xl p-6 sm:p-8 text-center">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6C9AE]/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#8B6855]">
          <Sparkles className="h-3 w-3 text-[#D9B76E]" />
          Special Keepsake
        </span>
        <h3 className="mt-3 font-serif text-2xl font-bold text-[#5C4438]">
          A Surprise Gift Box
        </h3>
        <p className="mt-1 text-xs sm:text-sm text-[#8B6855]">
          Tap the ribboned gift box to unwrap a heartfelt thank-you note.
        </p>
      </div>

      {/* 3D Animated Gift Box */}
      <motion.button
        type="button"
        onClick={handleToggleGift}
        whileHover={{ scale: 1.06, rotateY: 6 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Open surprise gift box"
        className="perspective-1000 relative my-7 flex h-40 w-40 cursor-pointer flex-col items-center justify-center focus:outline-none"
      >
        {/* Lid */}
        <motion.div
          animate={
            opened
              ? { y: -36, rotateZ: -14, rotateX: 25, opacity: 0.9 }
              : { y: 0, rotateZ: 0, rotateX: 0, opacity: 1 }
          }
          transition={{ type: 'spring', stiffness: 220, damping: 16 }}
          className="relative z-20 flex flex-col items-center"
        >
          {/* Bow */}
          <div className="flex items-center justify-center">
            <span className="h-5 w-7 -rotate-12 rounded-full border-4 border-[#D9B76E] bg-[#FCE79C]/50" />
            <span className="h-5 w-7 rotate-12 rounded-full border-4 border-[#D9B76E] bg-[#FCE79C]/50" />
          </div>
          {/* Lid Box */}
          <div className="h-7 w-32 rounded-xl border border-[#D9B76E]/50 bg-gradient-to-r from-[#F8DDE5] via-[#FDEBF0] to-[#F6C9AE] shadow-md">
            <div className="mx-auto h-full w-6 bg-[#D9B76E]/80" />
          </div>
        </motion.div>

        {/* Base Box */}
        <div className="relative z-10 -mt-1 flex h-24 w-28 items-center justify-center rounded-b-2xl border border-[#D9B76E]/40 bg-gradient-to-b from-[#F8DDE5] to-[#E9E0F5] shadow-[0_18px_30px_-10px_rgba(139,104,85,0.28)]">
          <div className="h-full w-6 bg-[#D9B76E]/80" />
          {opened && (
            <motion.div
              initial={{ scale: 0, y: 10 }}
              animate={{ scale: 1.2, y: -22 }}
              className="absolute text-[#D9B76E]"
            >
              <Heart className="h-8 w-8 fill-[#F4A8BC] text-[#E6A4B8]" />
            </motion.div>
          )}
        </div>
      </motion.button>

      <AnimatePresence mode="wait">
        {opened ? (
          <motion.div
            key="open-note"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="w-full rounded-2xl border border-[#D9B76E]/35 bg-white/90 p-4 text-xs sm:text-sm text-[#5C4438] shadow-inner"
          >
            “Thank you for showering our little {config.profile.shortName} with so much warmth, love, and smiles. Your presence is the greatest gift!” 💛
          </motion.div>
        ) : (
          <motion.button
            key="open-btn"
            type="button"
            onClick={handleToggleGift}
            className="inline-flex items-center gap-2 rounded-full border border-[#D9B76E]/60 bg-white px-6 py-2.5 text-xs font-semibold text-[#8B6855] shadow-sm hover:bg-[#F8DDE5]/50"
          >
            <Gift className="h-4 w-4 text-[#D9B76E]" />
            Unwrap Surprise
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
