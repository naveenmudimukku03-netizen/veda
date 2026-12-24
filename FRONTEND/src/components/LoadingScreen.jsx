import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { TeddyBear3D } from './Illustrations3D';

export default function LoadingScreen({ isVisible }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#FFF8EF] via-[#F8DDE5]/70 to-[#E9E0F5]/80 px-6 text-center"
          role="status"
          aria-live="polite"
        >
          {/* Floating twinkling stars */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute h-64 w-64 rounded-full border border-dashed border-[#D9B76E]/35"
          />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="relative flex flex-col items-center"
          >
            <TeddyBear3D className="w-32 h-32 sm:w-36 sm:h-36" />

            <div className="mt-4 flex items-center gap-2 text-[#D9B76E]">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8B6855]">
                Little Star Storybook
              </span>
              <Sparkles className="h-4 w-4 animate-pulse" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-2 font-serif text-2xl sm:text-3xl italic text-[#5C4438]"
            >
              Preparing a little magic...
            </motion.p>

            {/* Progress bar */}
            <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-[#F8DDE5]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.25, ease: 'easeInOut' }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#F6C9AE] via-[#D9B76E] to-[#E9E0F5]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
