import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Calendar, Heart, Sparkles, Star, ArrowDown } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';
import { Balloon3D, Cloud3D, TeddyBear3D } from './Illustrations3D';

export default function Hero() {
  const { config } = useSiteConfig();
  const profile = config.profile;
  const heroRef = useRef(null);
  const bgImages =
    Array.isArray(profile.heroBgImages) && profile.heroBgImages.length > 0
      ? profile.heroBgImages
      : profile.heroBgImage
      ? [profile.heroBgImage]
      : [];
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    if (bgImages.length <= 1) return;
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % bgImages.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [bgImages.length]);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Gentle parallax transforms
  const yClouds = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const yBalloons = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 50]);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#FFF8EF] via-[#F8DDE5]/45 to-[#E9E0F5]/55 pt-28 sm:pt-32 pb-16 px-4 sm:px-6"
    >
      {/* Running Slideshow Baby Photo Background */}
      {bgImages.length > 0 && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatePresence mode="sync">
            <motion.img
              key={bgImages[bgIndex % bgImages.length]}
              src={bgImages[bgIndex % bgImages.length]}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, scale: profile.heroBgZoom ?? 1 }}
              animate={{
                opacity: profile.heroBgOpacity ?? 0.95,
                scale: (profile.heroBgZoom ?? 1) * 1.04,
              }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.2, ease: 'easeInOut' },
                scale: { duration: 5.5, ease: 'easeOut' },
              }}
              style={{
                objectPosition: `50% ${profile.heroBgY ?? 25}%`,
              }}
              className={`absolute inset-0 h-full w-full ${
                profile.heroBgFit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FFF8EF] to-transparent" />
        </div>
      )}

      {/* Ambient Pastel Glow Orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#F8DDE5]/60 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#E9E0F5]/70 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#F6C9AE]/45 blur-3xl" />

      {/* Parallax Clouds */}
      <motion.div
        style={{ y: yClouds }}
        className="pointer-events-none absolute inset-x-0 top-20 flex justify-between px-6 sm:px-16 opacity-85"
      >
        <div className="animate-cloud-drift">
          <Cloud3D className="w-28 sm:w-44" />
        </div>
        <div className="animate-cloud-drift" style={{ animationDelay: '3s' }}>
          <Cloud3D className="w-24 sm:w-40" />
        </div>
      </motion.div>

      {/* Floating 3D Balloons */}
      <motion.div
        style={{ y: yBalloons }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[4%] top-[24%] hidden sm:block"
        >
          <Balloon3D color="#F8DDE5" size={62} />
        </motion.div>
        <motion.div
          animate={{ y: [0, -22, 0], rotate: [3, -3, 3] }}
          transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="absolute left-[11%] bottom-[16%] hidden lg:block"
        >
          <Balloon3D color="#E9E0F5" size={50} />
        </motion.div>
        <motion.div
          animate={{ y: [0, -16, 0], rotate: [-2, 4, -2] }}
          transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute right-[5%] top-[22%] hidden sm:block"
        >
          <Balloon3D color="#F6C9AE" size={66} />
        </motion.div>
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [2, -4, 2] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute right-[12%] bottom-[18%] hidden lg:block"
        >
          <Balloon3D color="#D9B76E" size={48} />
        </motion.div>
      </motion.div>

      {/* Twinkling Stars & Floating Hearts */}
      {[
        { top: '18%', left: '22%', delay: 0 },
        { top: '28%', right: '22%', delay: 0.8 },
        { bottom: '24%', left: '20%', delay: 1.4 },
        { bottom: '20%', right: '24%', delay: 2 },
      ].map((pos, idx) => (
        <motion.div
          key={idx}
          style={pos}
          animate={{ scale: [0.8, 1.25, 0.8], opacity: [0.45, 1, 0.45] }}
          transition={{ duration: 3, repeat: Infinity, delay: pos.delay }}
          className="pointer-events-none absolute hidden md:block"
        >
          {idx % 2 === 0 ? (
            <Star className="h-5 w-5 fill-[#D9B76E] text-[#D9B76E]" />
          ) : (
            <Heart className="h-5 w-5 fill-[#F8DDE5] text-[#E6A4B8]" />
          )}
        </motion.div>
      ))}

      {/* Main Content */}
      <motion.div
        style={{ y: yContent }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        {/* Eyebrow Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#D9B76E]/40 bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D9B76E]" />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#8B6855]">
            {profile.tagline}
          </span>
          <Sparkles className="h-3.5 w-3.5 text-[#D9B76E]" />
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.12] text-[#5C4438] drop-shadow-[0_2px_14px_rgba(255,248,239,0.95)]"
        >
          Our Little Star is{' '}
          <span className="gold-shimmer-text italic">Turning ONE!</span>
        </motion.h1>

        {/* Baby's Name */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-3 flex items-center gap-3"
        >
          <span className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#D9B76E]" />
          <span className="font-serif text-2xl sm:text-3xl font-medium tracking-wide text-[#8B6855]">
            {profile.name}
          </span>
          <span className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#D9B76E]" />
        </motion.div>

        {/* 3D Decorative Portrait Frame + Teddy Bear */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.28 }}
          whileHover={{ rotateY: 6, rotateX: -4, scale: 1.02 }}
          className="perspective-1000 relative mt-8 flex items-center justify-center"
        >
          {/* Orbiting Gold Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="absolute h-64 w-64 sm:h-76 sm:w-76 rounded-full border-2 border-dashed border-[#D9B76E]/55"
          />
          <div className="relative h-56 w-56 sm:h-68 sm:w-68 rounded-full bg-gradient-to-tr from-[#F8DDE5] via-[#FFF8EF] to-[#D9B76E]/60 p-2.5 shadow-[0_25px_55px_-12px_rgba(139,104,85,0.28)]">
            <div className="h-full w-full overflow-hidden rounded-full border-4 border-[#FFF8EF]">
              <img
                src={profile.heroPortrait}
                alt={`${profile.name} first birthday portrait`}
                style={{
                  objectPosition: `${profile.heroPortraitX ?? 50}% ${profile.heroPortraitY ?? 12}%`,
                  transform: `scale(${profile.heroPortraitZoom ?? 1})`,
                }}
                className="h-full w-full object-cover transition-transform duration-700"
              />
            </div>

            {/* Cute 3D Teddy Bear perched on the frame */}
            <div className="absolute -bottom-5 -right-5 sm:-bottom-6 sm:-right-7">
              <TeddyBear3D className="w-20 h-20 sm:w-24 sm:h-24" />
            </div>

            {/* Floating "1" Badge */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-2 -left-2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FFF8EF] bg-gradient-to-br from-[#D9B76E] to-[#B88E44] font-serif text-xl font-bold text-white shadow-lg"
            >
              1
            </motion.div>
          </div>
        </motion.div>

        {/* Date & Venue Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-[#D9B76E]/30 bg-white/75 px-5 py-2.5 text-sm font-medium text-[#5C4438] shadow-sm backdrop-blur-sm"
        >
          <Calendar className="h-4 w-4 text-[#D9B76E]" />
          <span>{profile.displayDate}</span>
          <span className="text-[#D9B76E]">•</span>
          <span>{profile.eventTime}</span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('#journey')}
            className="rounded-full bg-gradient-to-r from-[#8B6855] to-[#A47C66] px-7 py-3.5 text-sm font-semibold text-[#FFF8EF] shadow-[0_14px_28px_-8px_rgba(139,104,85,0.45)] transition-shadow hover:shadow-[0_18px_32px_-8px_rgba(139,104,85,0.55)]"
          >
            Explore My Journey
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo('#celebration')}
            className="rounded-full border-2 border-[#D9B76E]/60 bg-white/85 px-7 py-3.5 text-sm font-semibold text-[#8B6855] shadow-sm backdrop-blur-sm transition-colors hover:bg-[#F8DDE5]/50"
          >
            Join the Celebration
          </motion.button>
        </motion.div>

        {/* Scroll Hint */}
        <motion.button
          type="button"
          onClick={() => scrollTo('#journey')}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          aria-label="Scroll to journey"
          className="mt-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B76E]/40 bg-white/60 text-[#8B6855] hover:bg-white"
        >
          <ArrowDown className="h-4 w-4" />
        </motion.button>
      </motion.div>
    </section>
  );
}
