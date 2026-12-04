import { motion, useScroll, useTransform } from 'framer-motion';
import { ReactNode, useRef } from 'react';

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  image?: string;
}

/** En-tête des pages intérieures : sol quadrillé en perspective, halos et image en parallaxe. */
const PageHeader = ({ eyebrow, title, subtitle, image }: PageHeaderProps) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="noise relative overflow-hidden bg-ink-950 pt-40 pb-28 text-white">
      {image && (
        <motion.div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{ backgroundImage: `url("${image}")`, y: imgY, scale: 1.15 }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/40 via-ink-950/70 to-ink-950" />
      <div className="absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-orange-500/30 blur-[120px]" />
      <div className="absolute -bottom-20 right-1/4 h-80 w-80 rounded-full bg-sky-500/20 blur-[120px]" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden">
        <div className="grid-floor absolute inset-x-[-50%] top-0 h-[200%] animate-grid-flow" />
      </div>

      <motion.div style={{ y: textY, opacity }} className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        {eyebrow && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="eyebrow mb-6"
          >
            {eyebrow}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 40, rotateX: -40 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 800 }}
          className="mb-6 text-5xl font-bold md:text-7xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mx-auto max-w-3xl text-lg text-slate-300 md:text-xl"
          >
            {subtitle}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
};

export default PageHeader;
