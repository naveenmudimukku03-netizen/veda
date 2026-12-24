import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PartyPopper, Sparkles } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';
import { Balloon3D } from './Illustrations3D';

function calculateTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isFinished: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isFinished: false,
  };
}

export default function Countdown() {
  const { config } = useSiteConfig();
  const profile = config.profile;
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(profile.birthdayDateISO)
  );
  const [previewCelebration, setPreviewCelebration] = useState(false);
  const celebratedRef = useRef(false);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(profile.birthdayDateISO));
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(profile.birthdayDateISO));
    }, 1000);
    return () => clearInterval(timer);
  }, [profile.birthdayDateISO]);

  const showCelebration = timeLeft.isFinished || previewCelebration;

  useEffect(() => {
    if (showCelebration && !celebratedRef.current) {
      celebratedRef.current = true;
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.65 },
        colors: ['#F8DDE5', '#F6C9AE', '#E9E0F5', '#D9B76E', '#FFF8EF'],
      });
    }
    if (!showCelebration) {
      celebratedRef.current = false;
    }
  }, [showCelebration]);

  const units = [
    { label: 'Days', value: timeLeft.days, bg: 'from-[#F8DDE5] to-[#FFF8EF]' },
    { label: 'Hours', value: timeLeft.hours, bg: 'from-[#E9E0F5] to-[#FFF8EF]' },
    { label: 'Minutes', value: timeLeft.minutes, bg: 'from-[#F6C9AE]/70 to-[#FFF8EF]' },
    { label: 'Seconds', value: timeLeft.seconds, bg: 'from-[#F8DDE5]/80 to-[#E9E0F5]/60' },
  ];

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-gradient-to-b from-[#E9E0F5]/35 via-[#FFF8EF] to-[#FFF8EF] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8B6855]">
            <Sparkles className="h-3.5 w-3.5 text-[#D9B76E]" />
            Counting Every Magical Moment
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#5C4438]">
            The Big Day Countdown
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#8B6855]">
            Until we gather to celebrate {profile.name}’s very first trip around the sun on{' '}
            <span className="font-semibold text-[#5C4438]">{profile.shortDate}</span>.
          </p>
        </motion.div>

        {showCelebration ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="storybook-card relative mx-auto mt-10 max-w-2xl overflow-hidden rounded-3xl p-8 sm:p-10"
          >
            <div className="flex justify-center gap-4 mb-4">
              <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
                <Balloon3D color="#F8DDE5" size={44} />
              </motion.div>
              <motion.div animate={{ y: [0, -16, 0] }} transition={{ duration: 2.8, repeat: Infinity, delay: 0.3 }}>
                <Balloon3D color="#D9B76E" size={50} />
              </motion.div>
              <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.6 }}>
                <Balloon3D color="#E9E0F5" size={44} />
              </motion.div>
            </div>
            <PartyPopper className="mx-auto h-10 w-10 text-[#D9B76E]" />
            <h3 className="mt-3 font-serif text-3xl font-bold text-[#5C4438]">
              Happy 1st Birthday, {profile.name}!
            </h3>
            <p className="mt-2 text-sm text-[#8B6855]">
              The celebration is here! Let’s make a wish, pop balloons, and dance under the stars!
            </p>
            {previewCelebration && !timeLeft.isFinished && (
              <button
                type="button"
                onClick={() => setPreviewCelebration(false)}
                className="mt-5 rounded-full border border-[#D9B76E]/50 bg-white px-5 py-2 text-xs font-semibold text-[#8B6855] hover:bg-[#F8DDE5]/40"
              >
                Back to Live Countdown
              </button>
            )}
          </motion.div>
        ) : (
          <>
            <div className="perspective-1000 mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              {units.map((unit, index) => (
                <motion.div
                  key={unit.label}
                  initial={{ opacity: 0, y: 24, rotateX: -12 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={{ y: -6, rotateY: 5, scale: 1.03 }}
                  className={`storybook-card preserve-3d rounded-3xl bg-gradient-to-br ${unit.bg} p-6 sm:p-8`}
                >
                  <motion.span
                    key={unit.value}
                    initial={{ opacity: 0.5, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="block font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-[#5C4438]"
                  >
                    {String(unit.value).padStart(2, '0')}
                  </motion.span>
                  <span className="mt-2 block text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#8B6855]">
                    {unit.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => setPreviewCelebration(true)}
                className="text-xs font-medium text-[#8B6855]/80 underline decoration-[#D9B76E]/60 underline-offset-4 transition-colors hover:text-[#5C4438]"
              >
                Preview Birthday Celebration Mode ✨
              </button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
