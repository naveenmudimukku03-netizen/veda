import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import BabyJourney from '../components/BabyJourney';
import PhotoGallery from '../components/PhotoGallery';
import BirthdayCake from '../components/BirthdayCake';
import BalloonWishes from '../components/BalloonWishes';
import SurpriseGift from '../components/SurpriseGift';
import WishesWall from '../components/WishesWall';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFF8EF] text-[#5C4438]">
      <Navbar />

      <main>
        <Hero />
        <BabyJourney />
        <PhotoGallery />

        {/* Page 6: Birthday Interactive Zone */}
        <section
          id="celebration"
          className="relative overflow-hidden bg-gradient-to-b from-[#FFF8EF] via-[#E9E0F5]/25 to-[#FFF8EF] py-20 px-4 sm:px-6"
        >
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-[#8B6855]">
                <Sparkles className="h-3.5 w-3.5 text-[#D9B76E]" />
                Play & Celebrate
              </span>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#5C4438]">
                Birthday Interactive Zone
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#8B6855]">
                Blow out the candle, pop floating wishes, unwrap a keepsake gift, and leave your blessing on the wall!
              </p>
            </motion.div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <BirthdayCake />
              <BalloonWishes />
              <SurpriseGift />
            </div>

            <WishesWall />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
