import { motion } from 'framer-motion';
import { ArrowUp, Heart, Star } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function Footer() {
  const { config } = useSiteConfig();
  const profile = config.profile;
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#D9B76E]/30 bg-gradient-to-b from-[#E9E0F5]/40 to-[#F8DDE5]/55 py-14 px-4 text-center">
      <div className="mx-auto max-w-4xl">
        {/* Decorative Stars & Hearts */}
        <div className="flex items-center justify-center gap-3 text-[#D9B76E]">
          <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2.5, repeat: Infinity }}>
            <Star className="h-4 w-4 fill-[#D9B76E]" />
          </motion.span>
          <motion.span animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 2.2, repeat: Infinity, delay: 0.3 }}>
            <Heart className="h-5 w-5 fill-[#E6A4B8] text-[#E6A4B8]" />
          </motion.span>
          <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.6 }}>
            <Star className="h-4 w-4 fill-[#D9B76E]" />
          </motion.span>
        </div>

        <p className="mt-4 font-serif text-2xl sm:text-3xl italic font-medium text-[#5C4438]">
          “Made with endless love for our little star.”
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-[#8B6855]">
          <span className="font-semibold text-[#5C4438]">{profile.name}</span>
          <span>•</span>
          <span>1st Birthday Celebration</span>
          <span>•</span>
          <span>{profile.shortDate}</span>
        </div>

        <motion.button
          type="button"
          onClick={scrollToTop}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#D9B76E]/50 bg-white/85 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#8B6855] shadow-sm hover:bg-white"
        >
          <ArrowUp className="h-3.5 w-3.5 text-[#D9B76E]" />
          Back to Top
        </motion.button>
      </div>
    </footer>
  );
}
