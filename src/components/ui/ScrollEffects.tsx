import { motion, useScroll, useSpring } from 'framer-motion';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Barre de progression de lecture + retour en haut de page à chaque changement de route. */
const ScrollEffects = () => {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <motion.div
      className="fixed left-0 right-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-orange-500 via-amber-400 to-orange-500"
      style={{ scaleX }}
    />
  );
};

export default ScrollEffects;
