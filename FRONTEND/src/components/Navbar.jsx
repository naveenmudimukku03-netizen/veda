import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Star, Wand2 } from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'My Journey', href: '#journey' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Celebration', href: '#celebration' },
];

export default function Navbar() {
  const { config, setAdminOpen } = useSiteConfig();
  const profile = config.profile;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFF8EF]/90 shadow-[0_12px_32px_rgba(139,104,85,0.12)] backdrop-blur-md border border-[#D9B76E]/30'
            : 'bg-white/65 backdrop-blur-sm border border-white/60 shadow-sm'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2 group"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#F8DDE5] to-[#F6C9AE] text-[#8B6855] shadow-inner transition-transform duration-300 group-hover:rotate-12">
            <Star className="h-4 w-4 fill-[#D9B76E] text-[#D9B76E]" />
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-base sm:text-lg font-semibold text-[#5C4438]">
              {profile.name}
            </span>
            <span className="hidden sm:block text-[10px] uppercase tracking-[0.2em] text-[#8B6855]/80">
              Turning One
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-[#5C4438]/85 transition-all hover:bg-[#F8DDE5]/60 hover:text-[#8B6855]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Customize */}
        <div className="hidden md:flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAdminOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D9B76E]/50 bg-white/85 px-4 py-2 text-xs font-semibold text-[#8B6855] shadow-sm transition-all hover:bg-[#F8DDE5]/50"
          >
            <Wand2 className="h-3.5 w-3.5 text-[#D9B76E]" />
            Customize
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8DDE5]/70 text-[#8B6855] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-[#D9B76E]/30 bg-[#FFF8EF]/95 p-4 shadow-xl backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="block rounded-2xl px-4 py-3 text-sm font-medium text-[#5C4438] transition-colors hover:bg-[#F8DDE5]/60"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setAdminOpen(true);
                  }}
                  className="mt-1 flex w-full items-center gap-2 rounded-2xl bg-[#F8DDE5]/60 px-4 py-3 text-sm font-semibold text-[#8B6855]"
                >
                  <Wand2 className="h-4 w-4 text-[#D9B76E]" />
                  Customize Website (Admin)
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
