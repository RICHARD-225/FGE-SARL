import { motion } from 'framer-motion';
import TiltCard from './ui/TiltCard';

interface BtpProjectCardProps {
  title: string;
  description: string;
  category: string;
  image: string;
  delay?: number;
}

const BtpProjectCard = ({ title, description, category, image, delay = 0 }: BtpProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateY: -12 }}
      whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-60px' }}
      style={{ transformPerspective: 1000 }}
      className="h-full"
    >
      <TiltCard intensity={9} className="rounded-3xl">
        <div className="relative h-[26rem] overflow-hidden rounded-3xl bg-ink-900 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.45)]">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
          <span
            style={{ transform: 'translateZ(40px)' }}
            className="absolute left-5 top-5 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white shadow-lg"
          >
            {category}
          </span>
          <div style={{ transform: 'translateZ(50px)' }} className="absolute inset-x-0 bottom-0 p-6">
            <h3 className="mb-2 text-xl font-bold text-white">{title}</h3>
            <p className="text-sm leading-relaxed text-slate-300 line-clamp-3 transition-all duration-500 group-hover:line-clamp-none">
              {description}
            </p>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default BtpProjectCard;
