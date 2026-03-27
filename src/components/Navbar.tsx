import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

interface NavbarProps {
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function Navbar({ setIsLoading }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement | HTMLButtonElement>, href: string) => {
    e.preventDefault();
    if (mobileMenuOpen) setMobileMenuOpen(false);

    if (setIsLoading) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }, 5000);
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 flex justify-center transition-all duration-500 ${scrolled ? 'pt-3' : 'pt-5'}`}>
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          className={`flex w-[calc(100%-2rem)] md:w-full max-w-5xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3 mx-4 md:mx-0 transition-all duration-500 rounded-2xl lg:rounded-full border shadow-xl ${
            scrolled
              ? 'bg-white/80 backdrop-blur-2xl border-slate-200 shadow-slate-200/60'
              : 'bg-white/40 backdrop-blur-lg border-white/60 shadow-slate-100/60'
          } hover:bg-white hover:border-slate-200`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 transition-transform duration-300 hover:scale-105 active:scale-95"
          >
            <img
              src="/logo.png"
              alt="Logo"
              className="h-8 sm:h-10 w-auto object-contain"
              onError={(e) => { e.currentTarget.src = "https://ui-avatars.com/api/?name=FD&background=0ea5e9&color=fff&rounded=true&bold=true"; }}
            />
            <span className="text-lg font-black tracking-widest text-slate-800 hidden sm:block uppercase">Portfolio</span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative px-4 py-2.5 text-sm font-bold text-slate-600 hover:text-sky-500 transition-colors"
              >
                {hoveredIndex === i && (
                  <motion.div
                    layoutId="navbar-hover"
                    className="absolute inset-0 rounded-full bg-sky-50 border border-sky-100"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ type: 'spring', bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              onClick={(e) => handleNavClick(e, '#contact')}
              className="btn-slide-dark group flex h-10 items-center gap-2 rounded-full bg-slate-800 px-6 text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-[0_8px_25px_rgba(14,165,233,0.35)] active:scale-95"
            >
              <span className="relative z-10 flex items-center gap-2">
                Connect
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 border border-slate-200 text-slate-700 hover:bg-sky-50 hover:text-sky-600 transition-all active:scale-95"
            aria-label="Toggle menu"
          >
            <div className="flex h-3.5 w-[18px] flex-col items-center justify-between overflow-hidden">
              <span className={`h-[2px] w-full bg-current rounded transition-all duration-300 ${mobileMenuOpen ? 'translate-y-[7px] rotate-45' : ''}`} />
              <span className={`h-[2px] w-full bg-current rounded transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-[2px] w-full bg-current rounded transition-all duration-300 ${mobileMenuOpen ? '-translate-y-[7px] -rotate-45' : ''}`} />
            </div>
          </button>
        </motion.nav>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.35, type: 'spring', bounce: 0 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-white/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex w-full max-w-sm flex-col gap-8 text-center px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.4, type: 'spring' }}
                  className="group text-2xl font-black text-slate-700 hover:text-sky-500 transition-colors"
                >
                  {link.name}
                  <div className="h-0.5 w-0 bg-sky-400 mx-auto mt-1.5 transition-all duration-300 group-hover:w-1/3 rounded-full" />
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.06, duration: 0.4 }}
                onClick={(e) => handleNavClick(e, '#contact')}
                className="btn-slide-dark mt-4 mx-auto flex h-14 w-full max-w-[260px] items-center justify-center rounded-full bg-slate-800 text-lg font-bold text-white shadow-xl active:scale-95"
              >
                <span className="relative z-10">Let's Talk</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
