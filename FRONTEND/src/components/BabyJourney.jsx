import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Sparkles, Calendar } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function BabyJourney() {
  const { config } = useSiteConfig();
  const milestones = config.milestones;
  const [selectedMilestone, setSelectedMilestone] = useState(null);
  const [activeRange, setActiveRange] = useState('all');

  const filteredMilestones =
    activeRange === 'all'
      ? milestones
      : activeRange === '1-6'
      ? milestones.slice(0, 6)
      : milestones.slice(6, 12);

  const navigateModal = (dir) => {
    if (!selectedMilestone) return;
    const idx = milestones.findIndex((m) => m.id === selectedMilestone.id);
    const nextIdx = (idx + dir + milestones.length) % milestones.length;
    setSelectedMilestone(milestones[nextIdx]);
  };

  return (
    <section
      id="journey"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8EF] via-[#F8DDE5]/30 to-[#FFF8EF] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8B6855]">
            <Sparkles className="h-3.5 w-3.5 text-[#D9B76E]" />
            Twelve Magical Chapters
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#5C4438]">
            My First Year Journey
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base text-[#8B6855]">
            From tiny newborn yawns to her very first wobbly steps—click any milestone card to open the storybook memory.
          </p>

          {/* Interactive Range Filter */}
          <div className="mt-7 inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#D9B76E]/30 bg-white/80 p-1.5 shadow-sm">
            {[
              { id: 'all', label: 'All 12 Months' },
              { id: '1-6', label: 'Months 1 – 6' },
              { id: '7-12', label: 'Months 7 – 12' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveRange(tab.id)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all ${
                  activeRange === tab.id
                    ? 'bg-[#8B6855] text-[#FFF8EF] shadow-sm'
                    : 'text-[#8B6855] hover:bg-[#F8DDE5]/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Interactive 3D Timeline Grid */}
        <div className="relative mt-14">
          {/* Center vertical golden thread on desktop */}
          <div className="pointer-events-none absolute left-4 top-0 bottom-0 hidden w-0.5 bg-gradient-to-b from-[#F8DDE5] via-[#D9B76E]/60 to-[#E9E0F5] md:left-1/2 md:block md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-14">
            {filteredMilestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: 0.05 }}
                  className={`relative flex flex-col md:flex-row md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 z-10 h-11 w-11 items-center justify-center rounded-full border-2 border-[#FFF8EF] bg-gradient-to-br from-[#D9B76E] to-[#B88E44] font-serif text-sm font-bold text-white shadow-md">
                    {item.month}
                  </div>

                  {/* Card */}
                  <div className={`w-full md:w-[46%] ${isLeft ? 'md:pr-4' : 'md:pl-4'}`}>
                    <motion.button
                      type="button"
                      onClick={() => setSelectedMilestone(item)}
                      whileHover={{
                        y: -6,
                        rotateY: isLeft ? 4 : -4,
                        rotateX: 2,
                        scale: 1.015,
                      }}
                      whileTap={{ scale: 0.985 }}
                      className="perspective-1000 storybook-card group w-full overflow-hidden rounded-3xl p-4 sm:p-5 text-left transition-shadow hover:shadow-[0_24px_48px_-12px_rgba(139,104,85,0.22)]"
                    >
                      <div className="flex flex-col sm:flex-row gap-4 items-center">
                        <div className="relative h-44 w-full sm:h-36 sm:w-36 shrink-0 overflow-hidden rounded-2xl bg-[#FFF8EF]">
                          <img
                            src={item.photo}
                            alt={`Month ${item.month} - ${item.title}`}
                            loading="lazy"
                            style={{
                              objectPosition: `${item.photoX ?? 50}% ${item.photoY ?? 20}%`,
                              transform: `scale(${item.photoZoom ?? 1})`,
                            }}
                            className={`h-full w-full transition-transform duration-500 group-hover:scale-105 ${
                              item.fitMode === 'contain' ? 'object-contain' : 'object-cover'
                            }`}
                          />
                          <span
                            style={{ backgroundColor: item.accent }}
                            className="absolute top-2.5 left-2.5 rounded-full px-2.5 py-1 text-[11px] font-semibold text-[#5C4438] shadow-sm"
                          >
                            Month {item.month}
                          </span>
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center gap-1.5 text-xs font-medium text-[#8B6855]/85">
                            <Calendar className="h-3.5 w-3.5 text-[#D9B76E]" />
                            <span>{item.date}</span>
                          </div>
                          <h3 className="mt-1 font-serif text-xl font-bold text-[#5C4438] group-hover:text-[#8B6855] transition-colors">
                            Month {item.month} – {item.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#8B6855]">
                            {item.caption}
                          </p>
                          <span className="mt-3 inline-block text-xs font-semibold text-[#B88E44] group-hover:underline">
                            Read memory →
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Expandable Milestone Lightbox Modal */}
      <AnimatePresence>
        {selectedMilestone && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMilestone(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#5C4438]/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#D9B76E]/40 bg-[#FFF8EF] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedMilestone(null)}
                aria-label="Close milestone details"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#5C4438] shadow-md hover:bg-[#F8DDE5]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid sm:grid-cols-2">
                <div className="flex items-center justify-center bg-[#FFF8EF] p-3 sm:p-4">
                  <img
                    src={selectedMilestone.photo}
                    alt={selectedMilestone.title}
                    className="max-h-[60vh] w-full rounded-2xl object-contain"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <span className="inline-block rounded-full bg-[#F8DDE5] px-3 py-1 text-xs font-semibold text-[#5C4438]">
                      Month {selectedMilestone.month} • {selectedMilestone.date}
                    </span>
                    <h3 className="mt-3 font-serif text-2xl font-bold text-[#5C4438]">
                      {selectedMilestone.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#8B6855]">
                      {selectedMilestone.story}
                    </p>
                    <p className="mt-4 rounded-2xl bg-white/80 p-3.5 text-xs italic text-[#5C4438] border border-[#D9B76E]/25">
                      “{selectedMilestone.caption}”
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D9B76E]/25 pt-4">
                    <button
                      type="button"
                      onClick={() => navigateModal(-1)}
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#8B6855] hover:bg-[#F8DDE5]/50"
                    >
                      <ChevronLeft className="h-4 w-4" /> Previous
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateModal(1)}
                      className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#8B6855] hover:bg-[#F8DDE5]/50"
                    >
                      Next <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
