import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/babyData';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function PhotoGallery() {
  const { config } = useSiteConfig();
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visiblePhotos =
    activeCategory === 'All'
      ? config.gallery
      : config.gallery.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight')
        setLightboxIndex((i) => (i + 1) % visiblePhotos.length);
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i - 1 + visiblePhotos.length) % visiblePhotos.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, visiblePhotos.length]);

  const aspectHeight = {
    tall: 'h-80 sm:h-96',
    wide: 'h-56 sm:h-64',
    square: 'h-64 sm:h-72',
  };

  return (
    <section
      id="gallery"
      className="relative bg-gradient-to-b from-[#FFF8EF] via-[#E9E0F5]/30 to-[#FFF8EF] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8B6855]">
            <Camera className="h-3.5 w-3.5 text-[#D9B76E]" />
            Captured Forever
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#5C4438]">
            Precious Moments Gallery
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#8B6855]">
            Every giggle, sleepy cuddle, and milestone frame from our little star’s first year.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  setLightboxIndex(null);
                }}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-[#8B6855] to-[#A47C66] text-[#FFF8EF] shadow-md scale-105'
                    : 'border border-[#D9B76E]/35 bg-white/80 text-[#8B6855] hover:bg-[#F8DDE5]/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Masonry Columns */}
        <motion.div
          layout
          className="mt-12 columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3"
        >
          <AnimatePresence>
            {visiblePhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -6, rotateY: 3, scale: 1.015 }}
                onClick={() => setLightboxIndex(index)}
                className="perspective-1000 group relative break-inside-avoid cursor-pointer overflow-hidden rounded-3xl border border-[#D9B76E]/30 bg-white p-2.5 shadow-[0_14px_34px_-12px_rgba(139,104,85,0.16)]"
              >
                <div className={`relative w-full overflow-hidden rounded-2xl bg-[#FFF8EF] ${aspectHeight[photo.aspect]}`}>
                  <img
                    src={photo.url}
                    alt={photo.caption}
                    loading="lazy"
                    style={{
                      objectPosition: `${photo.photoX ?? 50}% ${photo.photoY ?? 20}%`,
                    }}
                    className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${
                      photo.fitMode === 'contain' ? 'object-contain' : 'object-cover'
                    }`}
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#5C4438]/75 via-[#5C4438]/15 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="flex justify-end">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#5C4438] shadow-md">
                        <ZoomIn className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="text-left text-white">
                      <span className="inline-block rounded-full bg-[#F8DDE5]/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#5C4438]">
                        {photo.category}
                      </span>
                      <p className="mt-1.5 text-sm font-medium leading-snug">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Subtle bottom caption */}
                <div className="flex items-center justify-between px-2 pt-2.5 pb-1 text-xs text-[#8B6855]">
                  <span className="truncate font-medium">{photo.caption}</span>
                  <span className="ml-2 shrink-0 text-[11px] text-[#B88E44]">{photo.date}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && visiblePhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B2921]/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-3xl border border-[#D9B76E]/40 bg-[#FFF8EF] p-3 sm:p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#5C4438] shadow-md hover:bg-[#F8DDE5]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative overflow-hidden rounded-2xl bg-[#FFF8EF]">
                <img
                  src={visiblePhotos[lightboxIndex].url}
                  alt={visiblePhotos[lightboxIndex].caption}
                  className="max-h-[70vh] w-full object-contain mx-auto rounded-2xl"
                />
              </div>

              <div className="mt-3 flex items-center justify-between px-2">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#B88E44]">
                    {visiblePhotos[lightboxIndex].category} • {visiblePhotos[lightboxIndex].date}
                  </span>
                  <p className="font-serif text-lg font-semibold text-[#5C4438]">
                    {visiblePhotos[lightboxIndex].caption}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setLightboxIndex((i) => (i - 1 + visiblePhotos.length) % visiblePhotos.length)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B76E]/40 bg-white text-[#8B6855] hover:bg-[#F8DDE5]/50"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() =>
                      setLightboxIndex((i) => (i + 1) % visiblePhotos.length)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D9B76E]/40 bg-white text-[#8B6855] hover:bg-[#F8DDE5]/50"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
