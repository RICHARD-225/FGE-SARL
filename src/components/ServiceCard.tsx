import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { FaCheck } from 'react-icons/fa';
import TiltCard from './ui/TiltCard';

interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  services: string[];
  image: string;
  delay?: number;
  listTitle?: string;
}

const ServiceCard = ({
  icon,
  title,
  description,
  services,
  image,
  delay = 0,
  listTitle = 'Nos prestations',
}: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: '-60px' }}
      style={{ transformPerspective: 1000 }}
      className="h-full"
    >
      <TiltCard intensity={7} className="rounded-3xl">
        <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_20px_60px_-20px_rgba(15,23,42,0.25)] transition-shadow duration-500 group-hover:shadow-[0_30px_80px_-20px_rgba(249,115,22,0.35)]">
          <div className="relative h-56 overflow-hidden">
            <img
              src={image}
              alt={title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
            <div
              style={{ transform: 'translateZ(40px)' }}
              className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-2xl text-white shadow-xl shadow-orange-500/40"
            >
              {icon}
            </div>
            <h3
              style={{ transform: 'translateZ(30px)' }}
              className="absolute bottom-4 left-5 right-5 text-2xl font-bold text-white"
            >
              {title}
            </h3>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <p className="mb-5 text-slate-600">{description}</p>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{listTitle}</h4>
            <ul className="space-y-2.5">
              {services.map((service, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange-100 text-[10px] text-orange-600">
                    <FaCheck />
                  </span>
                  <span className="text-sm text-slate-700">{service}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
};

export default ServiceCard;
