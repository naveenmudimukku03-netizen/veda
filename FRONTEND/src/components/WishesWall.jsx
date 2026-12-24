import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Send, Sparkles } from 'lucide-react';
import { submitBirthdayWish } from '../data/babyData';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function WishesWall() {
  const { config, addWish } = useSiteConfig();
  const wishes = config.wishes;
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!message.trim() || message.trim().length < 5) {
      next.message = 'Please write a short birthday wish (at least 5 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      const created = await submitBirthdayWish({
        name: name.trim(),
        relation: relation.trim() || 'Well-Wisher',
        message: message.trim(),
      });
      addWish(created);
      setName('');
      setRelation('');
      setMessage('');
      setErrors({});
      confetti({
        particleCount: 45,
        spread: 55,
        origin: { y: 0.7 },
        colors: ['#F8DDE5', '#E9E0F5', '#D9B76E'],
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-16">
      <div className="text-center">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8B6855]">
          <Sparkles className="h-3.5 w-3.5 text-[#D9B76E]" />
          Keepsake Guestbook
        </span>
        <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#5C4438]">
          Birthday Wishes Wall
        </h3>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#8B6855]">
          Leave a loving note for Veda to read when she grows up.
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
        {/* Wish Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="storybook-card lg:col-span-5 rounded-3xl p-6 sm:p-8 text-left space-y-4"
        >
          <h4 className="font-serif text-xl font-bold text-[#5C4438]">
            Write a Birthday Wish
          </h4>

          <div>
            <label className="block text-xs font-semibold text-[#5C4438]">
              Your Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Uncle Vikram"
              className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8B6855]"
            />
            {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5C4438]">
              Relation (Optional)
            </label>
            <input
              type="text"
              value={relation}
              onChange={(e) => setRelation(e.target.value)}
              placeholder="e.g. Family Friend, Aunt, Cousin"
              className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8B6855]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#5C4438]">
              Your Birthday Wish *
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share a blessing or sweet memory..."
              className="mt-1 w-full rounded-xl border border-[#D9B76E]/40 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#8B6855]"
            />
            {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B6855] to-[#A47C66] py-3 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            {submitting ? 'Posting Wish...' : 'Post Birthday Wish'}
          </button>
        </form>

        {/* Wishes Grid */}
        <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
          <AnimatePresence>
            {wishes.map((wish, idx) => (
              <motion.div
                key={wish.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, delay: idx < 4 ? idx * 0.05 : 0 }}
                whileHover={{ y: -4, rotateX: 2 }}
                className="storybook-card flex flex-col justify-between rounded-3xl p-5 text-left"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F8DDE5]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#5C4438]">
                      <Heart className="h-3 w-3 fill-[#E6A4B8] text-[#E6A4B8]" />
                      {wish.relation}
                    </span>
                    <span className="text-[11px] text-[#8B6855]/75">{wish.createdAt}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C4438]">
                    “{wish.message}”
                  </p>
                </div>
                <p className="mt-4 font-serif text-base font-bold text-[#8B6855]">
                  — {wish.name}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
