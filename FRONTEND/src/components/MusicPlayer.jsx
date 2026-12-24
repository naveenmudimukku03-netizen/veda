import { motion, AnimatePresence } from 'framer-motion';
import { Music, Pause, Play } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function MusicPlayer() {
  const { songUrl, songName, isPlaying, togglePlaySong } = useSiteConfig();

  if (!songUrl) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        className="fixed bottom-5 right-5 z-40"
      >
        <button
          type="button"
          onClick={togglePlaySong}
          aria-label={isPlaying ? 'Pause birthday song' : 'Play birthday song'}
          className="flex items-center gap-3 rounded-full border border-[#D9B76E]/55 bg-[#FFF8EF]/95 px-4 py-2.5 shadow-[0_14px_32px_rgba(139,104,85,0.22)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#F8DDE5] to-[#D9B76E]/70 text-[#5C4438]">
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
          </span>

          <div className="max-w-[140px] text-left">
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#B88E44]">
              <Music className="h-3 w-3" />
              {isPlaying ? 'Playing Song' : 'Play Song'}
            </span>
            <span className="block truncate text-xs font-semibold text-[#5C4438]">
              {songName || 'Birthday Melody'}
            </span>
          </div>

          {isPlaying && (
            <div className="flex items-end gap-0.5 h-4 pr-1">
              {[0, 0.2, 0.4].map((delay, i) => (
                <motion.span
                  key={i}
                  animate={{ height: ['4px', '14px', '6px'] }}
                  transition={{ duration: 0.7, repeat: Infinity, delay }}
                  className="w-1 rounded-full bg-[#D9B76E]"
                />
              ))}
            </div>
          )}
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
