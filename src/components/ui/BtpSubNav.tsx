import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

const links = [
  { to: '/btp/services', label: 'Services BTP' },
  { to: '/btp/projets', label: 'Projets réalisés' },
  { to: '/btp/chantiers', label: 'Photos chantiers' },
];

/** Barre de navigation secondaire de la section BTP. */
const BtpSubNav = () => (
  <section className="relative z-20 -mt-8 px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="glass mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-2 rounded-full bg-ink-900/80 p-2 shadow-2xl"
    >
      {links.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          className={({ isActive }) =>
            `rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
              isActive ? 'bg-white text-ink-900' : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`
          }
        >
          {l.label}
        </NavLink>
      ))}
      <NavLink
        to="/btp/devis"
        className="rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 py-2 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
      >
        Demander un devis
      </NavLink>
    </motion.div>
  </section>
);

export default BtpSubNav;
