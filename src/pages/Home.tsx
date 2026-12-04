import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  FaArrowRight,
  FaHardHat,
  FaMapMarkerAlt,
  FaLaptop,
  FaBook,
  FaPrint,
  FaUsers,
  FaProjectDiagram,
  FaAward,
} from 'react-icons/fa';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Scene3D from '../components/three/Scene3D';
import SectionHeading from '../components/ui/SectionHeading';
import AnimatedCounter from '../components/ui/AnimatedCounter';
import TiltCard from '../components/ui/TiltCard';

const trades = [
  'Informatique',
  'Papeterie',
  'Imprimerie',
  'Sécurité électronique',
  'Immobilier',
  'Génie civil',
  'Travaux publics',
  'Lotissement',
];

const btpLinks = [
  { to: '/btp/services', label: 'Services BTP', desc: 'Génie civil, routes, lotissements' },
  { to: '/btp/projets', label: 'Projets réalisés', desc: 'Nos références en images' },
  { to: '/btp/chantiers', label: 'Photos des chantiers', desc: 'Le terrain, au quotidien' },
];

const Home = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const sceneY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const services = [
    {
      icon: <FaLaptop />,
      title: 'Informatique',
      description: 'Solutions informatiques complètes pour votre entreprise',
      services: [
        'Réparation d\'ordinateurs et périphériques',
        'Installation de logiciels et systèmes',
        'Protection antivirus et sécurité informatique',
        'Vente d\'accessoires informatiques',
      ],
      image: '/assets/images/services/informatique.jpeg',
    },
    {
      icon: <FaBook />,
      title: 'Librairie Papeterie',
      description: 'Tout pour vos besoins scolaires et bureautiques',
      services: [
        'Fournitures scolaires complètes',
        'Articles de bureau professionnels',
        'Matériel pédagogique',
        'Livres et cahiers',
      ],
      image: '/assets/images/services/papeterier.jpg',
    },
    {
      icon: <FaPrint />,
      title: 'Imprimerie',
      description: 'Impression professionnelle pour tous vos supports',
      services: [
        'Impression de T-shirts personnalisés',
        'Flyers et brochures',
        'Badges et cartes de visite',
        'Supports publicitaires',
      ],
      image: '/assets/images/services/imprimerie.jpeg',
    },
  ];

  const testimonials = [
    {
      name: 'Kouassi Michel',
      role: 'Directeur PME',
      comment: 'Service impeccable ! L\'équipe est professionnelle et réactive. Leurs solutions informatiques ont transformé notre entreprise.',
      rating: 5,
      photo: '/assets/images/testimonials/kouassiMichel.jpeg',
    },
    {
      name: 'Adjoua Marie',
      role: 'Commerçante',
      comment: 'Excellente qualité d\'impression ! Mes flyers et cartes de visite sont magnifiques. Je recommande vivement.',
      rating: 5,
      photo: '/assets/images/testimonials/adjouaMarie.jpeg',
    },
    {
      name: 'Yao Patrick',
      role: 'Chef d\'entreprise',
      comment: 'Très satisfait des systèmes de sécurité installés. Je me sens en sécurité maintenant. Service après-vente au top !',
      rating: 5,
      photo: '/assets/images/testimonials/yaoPatrick.jpeg',
    },
  ];

  const stats = [
    { icon: <FaUsers />, number: '500+', label: 'Clients satisfaits' },
    { icon: <FaProjectDiagram />, number: '1000+', label: 'Projets réalisés' },
    { icon: <FaAward />, number: '5+', label: 'Années d\'expérience' },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* ===== HERO 3D ===== */}
      <section ref={heroRef} className="noise relative flex min-h-screen items-center overflow-hidden bg-ink-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.12]"
          style={{ backgroundImage: 'url(/assets/images/services/imagehero.jpg)' }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.25),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(56,189,248,0.15),transparent_50%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 overflow-hidden opacity-60">
          <div className="grid-floor absolute inset-x-[-50%] top-0 h-[200%] animate-grid-flow" />
        </div>

        <motion.div style={{ y: sceneY }} className="absolute inset-0 lg:left-[38%]">
          <Scene3D scene="hero" className="h-full w-full opacity-50 lg:opacity-100" />
        </motion.div>

        <motion.div
          style={{ y: textY, opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8"
        >
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-4 backdrop-blur-md"
            >
              <img src="/assets/images/logo.jpeg" alt="Fraternité Groupe Logo" className="h-8 w-8 rounded-full object-cover" />
              <span className="flex items-center gap-2 text-sm text-slate-300">
                <FaMapMarkerAlt className="text-orange-400" /> Bouaké · Yamoussoukro · Côte d'Ivoire
              </span>
            </motion.div>

            <h1 className="mb-6 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl xl:text-8xl">
              {['Fraternité', 'Groupe'].map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 60, rotateX: -80 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 800, transformOrigin: 'bottom' }}
                  className="mr-4 inline-block"
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, y: 60, rotateX: -80 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: 0.4, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformPerspective: 800, transformOrigin: 'bottom' }}
                className="text-gradient block"
              >
                Entreprise
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mb-4 text-xl text-slate-300 md:text-2xl"
            >
              Votre partenaire de confiance en Côte d'Ivoire.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="mb-10 max-w-xl text-lg text-slate-400"
            >
              Solutions complètes en Informatique, Papeterie, Imprimerie, Sécurité, Immobilier et BTP.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85, duration: 0.8 }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Link to="/services" className="btn-primary group">
                Découvrir nos services
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/contact" className="btn-ghost">
                Nous contacter
              </Link>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <div className="flex h-12 w-7 justify-center rounded-full border-2 border-white/30 pt-2">
            <motion.span
              animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="h-2 w-1 rounded-full bg-orange-400"
            />
          </div>
        </motion.div>
      </section>

      {/* ===== BANDEAU DÉFILANT ===== */}
      <div className="relative z-10 -rotate-1 overflow-hidden bg-gradient-to-r from-orange-500 to-amber-500 py-4 shadow-xl">
        <div className="flex w-max animate-marquee">
          {[...trades, ...trades].map((t, i) => (
            <span key={i} className="mx-6 flex items-center gap-6 font-display text-lg font-semibold uppercase tracking-wider text-white">
              {t} <span className="text-white/50">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ===== QUI SOMMES-NOUS ===== */}
      <section className="dot-pattern relative bg-white py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Depuis 2021"
            title={<>Qui sommes-<span className="text-gradient">nous ?</span></>}
            description={
              <>
                Fraternité Groupe Entreprise SARL est une entreprise ivoirienne multi-services,
                fondée en octobre 2021 par M. BROU Marius Kouassi Picard qui en est le Directeur Général.
                Nous combinons expertise, qualité et proximité pour vous offrir des solutions
                adaptées à vos projets (majoritairement dans la ville de Bouaké et Yamoussoukro).
              </>
            }
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                viewport={{ once: true }}
              >
                <TiltCard className="rounded-3xl">
                  <div className="relative overflow-hidden rounded-3xl bg-ink-900 p-10 text-center text-white">
                    <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/20 blur-3xl transition-all duration-500 group-hover:bg-orange-500/40" />
                    <div
                      style={{ transform: 'translateZ(30px)' }}
                      className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 text-3xl shadow-lg shadow-orange-500/40"
                    >
                      {stat.icon}
                    </div>
                    <AnimatedCounter value={stat.number} className="mb-2 block font-display text-5xl font-bold" />
                    <div className="text-slate-400">{stat.label}</div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="relative bg-slate-50 py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Expertise"
            title="Nos Services"
            description="Des solutions complètes et professionnelles pour tous vos besoins"
          />

          <div className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} delay={index * 0.12} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/services" className="btn-dark group">
              Voir tous nos services
              <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== BTP ===== */}
      <section className="noise relative overflow-hidden bg-ink-950 py-28 text-white">
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-orange-500/20 blur-[140px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
            >
              <span className="eyebrow mb-5">
                <FaHardHat /> Section BTP
              </span>
              <h2 className="mb-5 text-4xl font-bold md:text-5xl lg:text-6xl">
                Nous bâtissons <span className="text-gradient">l'avenir</span>
              </h2>
              <p className="mb-10 text-lg text-slate-400">
                Génie civil, travaux publics, lotissement, promotion immobilière et services techniques.
              </p>
            </motion.div>

            <div className="mb-10 space-y-3">
              {btpLinks.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link
                    to={l.to}
                    className="glass group flex items-center justify-between rounded-2xl px-6 py-5 transition-all hover:border-orange-500/50 hover:bg-white/10"
                  >
                    <div>
                      <div className="font-display text-lg font-semibold">{l.label}</div>
                      <div className="text-sm text-slate-400">{l.desc}</div>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-all group-hover:-rotate-45 group-hover:bg-orange-500">
                      <FaArrowRight />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <Link to="/btp" className="btn-ghost">Accéder à la section BTP</Link>
              <Link to="/btp/devis" className="btn-primary">Demander un devis</Link>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            viewport={{ once: true }}
            className="glass relative h-[420px] overflow-hidden rounded-[2rem] lg:h-[560px]"
          >
            <Scene3D scene="btp" className="absolute inset-0" />
            <div className="pointer-events-none absolute bottom-5 left-5 rounded-full bg-ink-950/70 px-4 py-2 text-xs font-semibold uppercase tracking-widest text-orange-300 backdrop-blur">
              Bouaké · Yamoussoukro
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== TÉMOIGNAGES ===== */}
      <section className="bg-white py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Ils nous font confiance"
            title="Témoignages Clients"
            description="Découvrez ce que nos clients disent de nous"
          />

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} delay={index * 0.12} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link to="/avis" className="btn-dark">
              Voir tous les avis
            </Link>
          </div>
        </div>
      </section>

      {/* ===== APPEL À L'ACTION ===== */}
      <section className="bg-white px-4 pb-28 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50, rotateX: 20 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          style={{ transformPerspective: 1200 }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-orange-500 via-orange-500 to-amber-500 px-8 py-20 text-center text-white shadow-[0_40px_100px_-30px_rgba(249,115,22,0.7)]"
        >
          <div className="absolute -right-20 -top-20 h-72 w-72 animate-float rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-24 -left-10 h-64 w-64 animate-float rounded-[3rem] border-[30px] border-white/10 [animation-delay:-3s]" />
          <h2 className="relative mb-6 text-4xl font-bold md:text-6xl">Prêt à démarrer votre projet ?</h2>
          <p className="relative mb-10 text-xl text-white/90">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins
          </p>
          <Link
            to="/contact"
            className="relative inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-orange-600 shadow-xl transition-transform hover:-translate-y-1"
          >
            Nous contacter <FaArrowRight />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
