import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Dumbbell } from 'lucide-react';
import { Button } from './ui/button';
import { navLinks, siteInfo } from '../data';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      dir="rtl"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0d1117]/95 shadow-lg shadow-black/30 backdrop-blur-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16 lg:h-20">
          {/* Logo */}
          <div className="flex-1 flex justify-start">
            <button onClick={() => scrollTo('#home')} className="flex items-center gap-2">
              <div className="w-9 h-9 bg-[#f97316] rounded-lg flex items-center justify-center">
                <Dumbbell size={18} className="text-white" />
              </div>
              <span className={`text-xl lg:text-2xl font-bold font-heading ${scrolled ? 'text-white' : 'text-white'}`}>
                {siteInfo.name}
              </span>
            </button>
          </div>

          {/* Links */}
          <div className="hidden lg:flex items-center justify-center gap-8 flex-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.href)}
                className="text-sm font-medium text-gray-300 hover:text-[#f97316] transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex flex-1 justify-end">
            <Button onClick={() => scrollTo('#pricing')} size="sm">
              ابدأ رحلتك
            </Button>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 text-white">
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black lg:hidden z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 left-0 bottom-0 w-72 bg-[#0d1117] border-l border-[#1e293b] shadow-2xl z-50 lg:hidden"
              dir="rtl"
            >
              <div className="flex items-center justify-between p-4 border-b border-[#1e293b]">
                <span className="text-lg font-bold font-heading text-white">{siteInfo.name}</span>
                <button onClick={() => setMobileOpen(false)} className="p-2 text-gray-400 hover:text-white">
                  <X size={22} />
                </button>
              </div>
              <div className="p-4 space-y-2">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.href)}
                    className="block w-full text-right px-4 py-3 text-gray-300 hover:bg-[#1e293b] hover:text-[#f97316] rounded-lg transition-all font-medium"
                  >
                    {link.label}
                  </button>
                ))}
                <hr className="border-[#1e293b] my-4" />
                <Button size="lg" className="w-full" onClick={() => scrollTo('#pricing')}>
                  <Dumbbell size={18} />
                  ابدأ رحلتك
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
