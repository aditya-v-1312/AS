import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_ITEMS = [
  { to: '/home', label: 'Home' },
  { to: '/our-story', label: 'Our Story' },
  { to: '/memory-wall', label: 'Memory Wall' },
  { to: '/100-things', label: '100 Things' },
  { to: '/letters', label: 'Letter' },
  { to: '/anniversaries', label: 'Anniversaries' },
];

export const ScrapbookNavigation: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-30 border-b border-diary-sand/60 bg-diary-paper/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Scrapbook Brand Label */}
        <Link
          to="/home"
          className="universe-focus group flex items-baseline gap-2 rounded-sm"
          aria-label="Our Little Universe — Home"
        >
          <span className="font-diary text-xl font-semibold tracking-tight text-diary-ink sm:text-2xl">
            Our Little Universe
          </span>
          <span className="hidden font-handwriting text-lg text-diary-mocha transition-colors group-hover:text-diary-wine sm:inline">
            A &amp; S
          </span>
        </Link>

        {/* Desktop Paper-Tab Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1.5 md:flex">
          {NAV_ITEMS.map((item, idx) => {
            const subtleTilt = idx % 2 === 0 ? '-rotate-[0.6deg]' : 'rotate-[0.6deg]';
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `universe-focus relative px-3.5 py-1.5 text-sm transition-all duration-200 rounded-sm ${subtleTilt} hover:rotate-0 ${
                    isActive
                      ? 'bg-diary-wine text-diary-paper shadow-sm font-medium'
                      : 'bg-diary-cream/70 text-diary-mocha border border-diary-sand/60 hover:border-diary-mocha/40 hover:text-diary-ink hover:bg-diary-cream'
                  }`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Mobile Toggle Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-scrapbook-nav"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="universe-focus inline-flex h-10 w-10 items-center justify-center rounded-sm border border-diary-sand bg-diary-cream text-diary-ink transition-colors hover:border-diary-mocha md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Paper Tabs */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-scrapbook-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-diary-sand/50 bg-diary-cream/95 md:hidden"
          >
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-2.5 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `universe-focus flex items-center justify-between rounded-sm border px-3.5 py-2.5 text-sm transition-colors ${
                      isActive
                        ? 'border-diary-wine bg-diary-wine text-diary-paper font-medium'
                        : 'border-diary-sand/80 bg-diary-paper text-diary-ink hover:border-diary-mocha'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-handwriting text-base opacity-70">→</span>
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
