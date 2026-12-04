import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  dark?: boolean;
  className?: string;
}

const SectionHeading = ({ eyebrow, title, description, dark = false, className = 'mb-16' }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    viewport={{ once: true, margin: '-80px' }}
    className={`text-center ${className}`}
  >
    {eyebrow && <span className="eyebrow mb-5">{eyebrow}</span>}
    <h2 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-5 ${dark ? 'text-white' : 'text-ink-900'}`}>
      {title}
    </h2>
    {description && (
      <p className={`text-lg max-w-3xl mx-auto leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
