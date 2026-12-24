import { motion } from 'framer-motion';
import {
  MapPin,
  Clock,
  Calendar,
  Phone,
  Mail,
  Car,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';

export default function EventDetails() {
  const { config } = useSiteConfig();
  const profile = config.profile;
  const schedule = config.schedule;
  return (
    <section
      id="location"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF8EF] via-[#F8DDE5]/25 to-[#E9E0F5]/35 py-20 px-4 sm:px-6"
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
            Celebration Guide
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#5C4438]">
            Event Details & Schedule
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm sm:text-base text-[#8B6855]">
            Everything you need to arrive comfortably and enjoy every magical moment.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Venue, Map, Parking & Contact */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="storybook-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#F8DDE5] text-[#8B6855]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#5C4438]">
                    {profile.venueName}
                  </h3>
                  <p className="mt-1 text-sm text-[#8B6855]">{profile.venueAddress}</p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 pt-2 border-t border-[#D9B76E]/25">
                <div className="flex items-center gap-2.5 text-sm text-[#5C4438]">
                  <Calendar className="h-4 w-4 text-[#D9B76E]" />
                  <span>{profile.shortDate}</span>
                </div>
                <div className="flex items-center gap-2.5 text-sm text-[#5C4438]">
                  <Clock className="h-4 w-4 text-[#D9B76E]" />
                  <span>{profile.eventTime}</span>
                </div>
              </div>

              {/* Embedded Map Preview */}
              <div className="overflow-hidden rounded-2xl border border-[#D9B76E]/35 bg-white">
                <iframe
                  title="Event Venue Map"
                  src="https://maps.google.com/maps?q=Jubilee%20Hills%20Hyderabad&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="h-48 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <a
                href={profile.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B6855] to-[#A47C66] py-3 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.01]"
              >
                <MapPin className="h-4 w-4" />
                Get Directions on Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Parking & Contact Card */}
            <div className="storybook-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E9E0F5] text-[#8B6855]">
                  <Car className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#5C4438]">
                    Parking & Accessibility
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#8B6855]">
                    {profile.parkingInfo}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#D9B76E]/25 pt-4">
                <h4 className="font-serif text-lg font-bold text-[#5C4438]">
                  Host Contact ({profile.contactName})
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-4 text-sm text-[#8B6855]">
                  <a
                    href={`tel:${profile.contactPhone.replace(/\s+/g, '')}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#5C4438]"
                  >
                    <Phone className="h-4 w-4 text-[#D9B76E]" />
                    {profile.contactPhone}
                  </a>
                  <a
                    href={`mailto:${profile.contactEmail}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#5C4438]"
                  >
                    <Mail className="h-4 w-4 text-[#D9B76E]" />
                    {profile.contactEmail}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Event Schedule */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="storybook-card lg:col-span-6 rounded-3xl p-6 sm:p-8"
          >
            <h3 className="font-serif text-2xl font-bold text-[#5C4438]">
              Evening Timeline
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-[#8B6855]">
              A gentle, joyful flow planned for little ones and grown-ups alike.
            </p>

            <div className="mt-6 space-y-5">
              {schedule.map((slot, idx) => (
                <motion.div
                  key={slot.time}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.07 }}
                  className="relative flex gap-4 rounded-2xl border border-[#D9B76E]/25 bg-white/80 p-4 transition-shadow hover:shadow-md"
                >
                  <div className="shrink-0">
                    <span className="inline-block rounded-full bg-[#F8DDE5] px-3 py-1 text-xs font-bold text-[#5C4438]">
                      {slot.time}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-serif text-lg font-bold text-[#5C4438]">
                      {slot.title}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#8B6855]">
                      {slot.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
