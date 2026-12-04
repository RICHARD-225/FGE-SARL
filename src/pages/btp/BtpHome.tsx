import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaHardHat, FaTools, FaClipboard, FaImages, FaArrowRight } from 'react-icons/fa';
import Scene3D from '../../components/three/Scene3D';
import SectionHeading from '../../components/ui/SectionHeading';
import TiltCard from '../../components/ui/TiltCard';

const BtpHome = () => {
  const navigationCards = [
    {
      icon: <FaHardHat />,
      title: 'Nos services BTP',
      description: 'Découvrez toutes nos activités en génie civil et travaux publics',
      link: '/btp/services',
      color: 'from-sky-500 to-blue-700',
    },
    {
      icon: <FaClipboard />,
      title: 'Demander un devis',
      description: 'Obtenez un devis gratuit pour votre projet',
      link: '/btp/devis',
      color: 'from-emerald-500 to-teal-700',
    },
    {
      icon: <FaTools />,
      title: 'Projets réalisés',
      description: 'Explorez nos réalisations et références',
      link: '/btp/projets',
      color: 'from-orange-500 to-amber-600',
    },
    {
      icon: <FaImages />,
      title: 'Photos de chantiers',
      description: 'Galerie photos de nos chantiers et réalisations',
      link: '/btp/chantiers',
      color: 'from-violet-500 to-purple-700',
    },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* ===== HERO : ville 3D qui se construit ===== */}
      <section className="noise relative flex min-h-screen items-center overflow-hidden bg-ink-950 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.08]"
          style={{ backgroundImage: 'url(/assets/images/btp/accueilBtp.jpeg)' }}
        />
        <Scene3D scene="btp" className="absolute inset-0 opacity-60 lg:left-[30%] lg:opacity-100" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/70 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="eyebrow mb-8"
            >
              <FaHardHat /> Fraternité Groupe · BTP
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 60, rotateX: -60 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.15, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 800, transformOrigin: 'bottom' }}
              className="mb-6 text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-8xl"
            >
              Génie Civil <span className="text-gradient block">& BTP</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mb-4 text-xl text-slate-300 md:text-2xl"
            >
              Solutions complètes en construction et travaux publics
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mb-10 max-w-xl text-lg text-slate-400"
            >
              Expert en construction de maisons, duplex, routes et aménagements à Bouaké et Yamoussoukro
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.8 }}
              className="flex flex-col gap-4 sm:flex-row"
            >
              <Link to="/btp/services" className="btn-primary group">
                Découvrir nos services
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/btp/devis" className="btn-ghost">
                Demander un devis
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== ACTIVITÉS ===== */}
      <section className="dot-pattern relative bg-white py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Nos activités"
            title={<>Nos activités <span className="text-gradient">BTP</span></>}
            description="Fraternité Groupe Entreprise propose des solutions complètes en génie civil et travaux publics. Avec une expertise reconnue à Bouaké et Yamoussoukro, nous nous engageons à réaliser vos projets avec professionnalisme et qualité."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {navigationCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50, rotateX: 20 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true }}
                style={{ transformPerspective: 1000 }}
              >
                <TiltCard className="rounded-3xl">
                  <Link
                    to={card.link}
                    className={`relative block h-full overflow-hidden rounded-3xl bg-gradient-to-br ${card.color} p-9 text-white shadow-[0_25px_60px_-20px_rgba(15,23,42,0.5)]`}
                  >
                    <div className="absolute -bottom-10 -right-6 text-[10rem] text-white/10 transition-transform duration-700 group-hover:rotate-12 group-hover:scale-110">
                      {card.icon}
                    </div>
                    <div style={{ transform: 'translateZ(40px)' }} className="relative">
                      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-3xl backdrop-blur">
                        {card.icon}
                      </div>
                      <h3 className="mb-2 text-2xl font-bold">{card.title}</h3>
                      <p className="mb-6 max-w-sm text-white/85">{card.description}</p>
                      <span className="inline-flex items-center gap-2 font-semibold">
                        Explorer <FaArrowRight className="transition-transform group-hover:translate-x-2" />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </motion.div>
            ))}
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
          className="noise relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] bg-ink-950 px-8 py-20 text-center text-white"
        >
          <div className="absolute inset-x-0 bottom-0 h-2/3 overflow-hidden opacity-70">
            <div className="grid-floor absolute inset-x-[-50%] top-0 h-[200%] animate-grid-flow" />
          </div>
          <div className="absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-orange-500/30 blur-[120px]" />
          <h2 className="relative mb-6 text-4xl font-bold md:text-6xl">
            Vous avez un projet <span className="text-gradient">BTP ?</span>
          </h2>
          <p className="relative mb-10 text-xl text-slate-300">
            Contactez notre équipe pour discuter de vos besoins en construction
          </p>
          <Link to="/btp/devis" className="btn-primary relative">
            Demander un devis <FaArrowRight />
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default BtpHome;
