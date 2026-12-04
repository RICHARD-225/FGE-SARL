import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FaBars, FaTimes, FaArrowRight } from 'react-icons/fa';

const navItems = [
  { name: 'Accueil', path: '/' },
  { name: 'BTP', path: '/btp' },
  { name: 'Services', path: '/services' },
  { name: 'Galerie', path: '/galerie' },
  { name: 'Avis', path: '/avis' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setIsMenuOpen(false), [location.pathname]);

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname === path || location.pathname.startsWith(`${path}/`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`mx-auto max-w-7xl rounded-2xl text-white transition-all duration-500 ${
          scrolled || isMenuOpen
            ? 'border border-white/10 bg-ink-950/75 shadow-2xl shadow-black/30 backdrop-blur-xl'
            : 'border border-transparent bg-transparent'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-4 sm:px-5">
          <Link to="/" className="group flex items-center gap-3">
            <img
              src="/assets/images/logo.jpeg"
              alt="Fraternité Groupe Logo"
              className="h-10 w-10 rounded-xl object-cover ring-2 ring-orange-500/40 transition-transform duration-500 group-hover:rotate-[360deg]"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-display text-base font-bold">Fraternité Groupe</span>
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-orange-400">Entreprise SARL</span>
            </div>
          </Link>

          <div className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 lg:flex">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(item.path) ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive(item.path) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 shadow-lg shadow-orange-500/30"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </Link>
            ))}
          </div>

          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink-900 transition-transform hover:-translate-y-0.5 lg:inline-flex"
          >
            Parlons projet <FaArrowRight className="text-xs" />
          </Link>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-lg lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="space-y-1 px-3 pb-4">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.path}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      to={item.path}
                      className={`block rounded-xl px-4 py-3 text-base font-medium ${
                        isActive(item.path)
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
                          : 'text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
};

export default Navbar;
