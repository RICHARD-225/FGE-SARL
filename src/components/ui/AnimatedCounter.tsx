import { animate, useInView, useMotionValue, useTransform, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

/** Affiche « 500+ » en comptant depuis 0 quand le nombre entre à l'écran. */
const AnimatedCounter = ({ value, className = '' }: { value: string; className?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const match = value.match(/^(\D*)(\d+)(.*)$/);
  const hasNumber = match !== null;
  const target = match ? parseInt(match[2], 10) : 0;
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString('fr-FR'));

  useEffect(() => {
    if (!inView || !hasNumber) return;
    const controls = animate(count, target, { duration: 2, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [inView, target, count, hasNumber]);

  if (!match) return <span className={className}>{value}</span>;
  return (
    <span ref={ref} className={className}>
      {match[1]}
      <motion.span>{rounded}</motion.span>
      {match[3]}
    </span>
  );
};

export default AnimatedCounter;
