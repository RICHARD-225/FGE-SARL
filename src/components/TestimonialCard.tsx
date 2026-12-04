import { motion } from 'framer-motion';
import { FaStar, FaQuoteRight } from 'react-icons/fa';
import TiltCard from './ui/TiltCard';

interface TestimonialCardProps {
  name: string;
  role: string;
  comment: string;
  rating: number;
  photo: string;
  delay?: number;
}

const TestimonialCard = ({ name, role, comment, rating, photo, delay = 0 }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-60px' }}
      className="h-full"
    >
      <TiltCard intensity={6} className="rounded-3xl">
        <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_20px_60px_-25px_rgba(15,23,42,0.3)]">
          <FaQuoteRight className="absolute right-6 top-6 text-5xl text-orange-500/10" />
          <div className="mb-5 flex gap-1">
            {[...Array(5)].map((_, index) => (
              <FaStar key={index} className={index < rating ? 'text-amber-400' : 'text-slate-200'} />
            ))}
          </div>
          <p className="mb-6 flex-1 text-slate-700 leading-relaxed">« {comment} »</p>
          <div className="flex items-center gap-4 border-t border-slate-100 pt-5">
            <img
              src={photo}
              alt={name}
              loading="lazy"
              className="h-12 w-12 rounded-full object-cover ring-2 ring-orange-500/30 ring-offset-2"
            />
            <div>
              <h4 className="font-display font-bold text-ink-900">{name}</h4>
              <p className="text-sm text-slate-500">{role}</p>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default TestimonialCard;
