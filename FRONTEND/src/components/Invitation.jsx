import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Calendar,
  Clock,
  MapPin,
  Sparkles,
  Shirt,
  CheckCircle2,
  X,
  MailOpen,
} from 'lucide-react';
import { submitRsvp } from '../data/babyData';
import { useSiteConfig } from '../context/SiteConfigContext';
import { TeddyBear3D } from './Illustrations3D';

export default function Invitation() {
  const { config } = useSiteConfig();
  const profile = config.profile;
  const [isOpened, setIsOpened] = useState(true);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    name: '',
    email: '',
    attending: 'yes',
    guests: '2',
    note: '',
  });

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const guestNum = Number(form.guests);
    if (form.attending === 'yes' && (!guestNum || guestNum < 1 || guestNum > 10)) {
      nextErrors.guests = 'Guests must be between 1 and 10.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await submitRsvp(form);
      setRsvpSuccess(true);
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.6 },
        colors: ['#F8DDE5', '#F6C9AE', '#E9E0F5', '#D9B76E'],
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8EF] via-[#F6C9AE]/25 to-[#FFF8EF] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8B6855]">
            <Sparkles className="h-3.5 w-3.5 text-[#D9B76E]" />
            You Are Cordially Invited
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#5C4438]">
            Royal Storybook Invitation
          </h2>
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setIsOpened((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#D9B76E]/45 bg-white/85 px-4 py-1.5 text-xs font-semibold text-[#8B6855] shadow-sm hover:bg-[#F8DDE5]/40"
            >
              <MailOpen className="h-3.5 w-3.5 text-[#D9B76E]" />
              {isOpened ? 'Fold 3D Invitation Cover' : 'Open 3D Invitation Card'}
            </button>
          </div>
        </motion.div>

        {/* 3D Flip / Reveal Invitation Card */}
        <div className="perspective-1200 mt-10">
          <motion.div
            initial={{ opacity: 0, rotateX: 25, y: 30 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            animate={{ rotateY: isOpened ? 0 : 180 }}
            transition={{ duration: 0.85, type: 'spring', stiffness: 110, damping: 16 }}
            className="preserve-3d relative mx-auto max-w-2xl"
          >
            {/* Front: Open Luxury Invitation */}
            <div className="backface-hidden relative overflow-hidden rounded-[2rem] border-2 border-[#D9B76E]/45 bg-gradient-to-br from-[#FFF8EF] via-white to-[#F8DDE5]/45 p-7 sm:p-12 shadow-[0_28px_60px_-15px_rgba(139,104,85,0.22)]">
              {/* Decorative Gold Corner Borders */}
              <div className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-[#D9B76E]/35" />

              <div className="relative z-10 flex flex-col items-center">
                <TeddyBear3D className="w-20 h-20" />

                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.26em] text-[#B88E44]">
                  {profile.invitationSubtitle}
                </p>

                <h3 className="mt-3 font-serif text-4xl sm:text-5xl font-bold text-[#5C4438]">
                  {profile.name}
                </h3>
                <p className="mt-1 font-serif text-lg italic text-[#8B6855]">
                  is turning ONE!
                </p>

                <div className="my-6 h-px w-32 bg-gradient-to-r from-transparent via-[#D9B76E] to-transparent" />

                {/* Event Details Grid */}
                <div className="grid w-full gap-4 text-left sm:grid-cols-2">
                  <div className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 border border-[#F8DDE5]">
                    <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#D9B76E]" />
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8B6855]/80">
                        Birthday Date
                      </span>
                      <span className="text-sm font-semibold text-[#5C4438]">
                        {profile.displayDate}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 border border-[#E9E0F5]">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D9B76E]" />
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8B6855]/80">
                        Event Time
                      </span>
                      <span className="text-sm font-semibold text-[#5C4438]">
                        {profile.eventTime}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 border border-[#F6C9AE]/70">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#D9B76E]" />
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8B6855]/80">
                        Venue
                      </span>
                      <span className="text-sm font-semibold text-[#5C4438]">
                        {profile.venueName}
                      </span>
                      <span className="block text-xs text-[#8B6855]">
                        {profile.venueAddress}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl bg-white/80 p-4 border border-[#D9B76E]/30">
                    <Shirt className="mt-0.5 h-5 w-5 shrink-0 text-[#D9B76E]" />
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#8B6855]/80">
                        Dress Code
                      </span>
                      <span className="text-sm font-semibold text-[#5C4438]">
                        {profile.dressCode}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => {
                      setRsvpSuccess(false);
                      setRsvpOpen(true);
                    }}
                    className="rounded-full bg-gradient-to-r from-[#8B6855] to-[#A47C66] px-8 py-3.5 text-sm font-semibold text-[#FFF8EF] shadow-lg"
                  >
                    RSVP Now ✨
                  </motion.button>

                  <motion.a
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    href={profile.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border-2 border-[#D9B76E]/60 bg-white px-6 py-3 text-sm font-semibold text-[#8B6855] hover:bg-[#F8DDE5]/40"
                  >
                    <MapPin className="h-4 w-4 text-[#D9B76E]" />
                    Open Google Maps
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Back: Folded Envelope Cover (shown when toggled) */}
            <div
              onClick={() => setIsOpened(true)}
              className="backface-hidden rotate-y-180 absolute inset-0 flex cursor-pointer flex-col items-center justify-center rounded-[2rem] border-2 border-[#D9B76E]/55 bg-gradient-to-br from-[#F8DDE5] via-[#FFF8EF] to-[#E9E0F5] p-8 shadow-2xl"
            >
              <TeddyBear3D className="w-28 h-28" />
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-[#8B6855]">
                Tap to Unseal
              </p>
              <h3 className="mt-2 font-serif text-3xl font-bold text-[#5C4438]">
                {profile.name}’s 1st Birthday
              </h3>
              <span className="mt-4 rounded-full bg-[#D9B76E] px-5 py-2 text-xs font-semibold text-white shadow">
                Open Invitation
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* RSVP Modal */}
      <AnimatePresence>
        {rsvpOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setRsvpOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#5C4438]/60 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-3xl border border-[#D9B76E]/40 bg-[#FFF8EF] p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setRsvpOpen(false)}
                aria-label="Close RSVP modal"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#5C4438] shadow hover:bg-[#F8DDE5]"
              >
                <X className="h-4 w-4" />
              </button>

              {rsvpSuccess ? (
                <div className="py-6 text-center">
                  <CheckCircle2 className="mx-auto h-14 w-14 text-[#D9B76E]" />
                  <h3 className="mt-4 font-serif text-2xl font-bold text-[#5C4438]">
                    Yay! RSVP Confirmed
                  </h3>
                  <p className="mt-2 text-sm text-[#8B6855]">
                    Thank you, <span className="font-semibold">{form.name}</span>! We can’t wait to celebrate {profile.shortName}’s special day with you.
                  </p>
                  <button
                    type="button"
                    onClick={() => setRsvpOpen(false)}
                    className="mt-6 rounded-full bg-[#8B6855] px-6 py-2.5 text-sm font-semibold text-white"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#5C4438]">
                      RSVP to the Party
                    </h3>
                    <p className="text-xs text-[#8B6855]">
                      Kindly respond by {profile.rsvpDeadline}.
                    </p>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C4438]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Aunt Meera"
                      className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8B6855]"
                    />
                    {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C4438]">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8B6855]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#5C4438]">
                        Attending?
                      </label>
                      <select
                        value={form.attending}
                        onChange={(e) => setForm({ ...form, attending: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3 py-2.5 text-sm outline-none focus:border-[#8B6855]"
                      >
                        <option value="yes">Joyfully Accepts</option>
                        <option value="no">Warmly Declines</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#5C4438]">
                        No. of Guests
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        disabled={form.attending === 'no'}
                        value={form.guests}
                        onChange={(e) => setForm({ ...form, guests: e.target.value })}
                        className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8B6855] disabled:opacity-50"
                      />
                      {errors.guests && <p className="mt-1 text-xs text-rose-600">{errors.guests}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#5C4438]">
                      Dietary Notes or Sweet Message
                    </label>
                    <textarea
                      rows={2}
                      value={form.note}
                      onChange={(e) => setForm({ ...form, note: e.target.value })}
                      placeholder="Optional note for the family..."
                      className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#8B6855]"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-full bg-gradient-to-r from-[#8B6855] to-[#A47C66] py-3 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.01] disabled:opacity-60"
                  >
                    {submitting ? 'Sending RSVP...' : 'Confirm Attendance'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
