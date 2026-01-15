import { motion } from 'framer-motion';
import splashImg from '../assets/water_splash_dark.png';
import mainLogo from '../assets/logo_eagle.png';
import textLogo from '../assets/logo_text.png';

interface HeroProps {
  language: 'POR' | 'ENG';
}

const Hero = ({ language }: HeroProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section className="hero">
      <motion.div className="hero-bg" style={{ scale: 1.1 }}>
        <img src={splashImg} alt="Water Splash" />
        <div className="hero-overlay"></div>
      </motion.div>

      <div className="hero-content">
        <motion.div
          className="hero-top-logo"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <img src={textLogo} alt="Keviva" className="text-logo" />
          <motion.p
            className="logo-subtitle"
            initial={{ letterSpacing: "0.2em", opacity: 0 }}
            animate={{ letterSpacing: "0.6em", opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          >
            TECHNOLOGY ELEVATED
          </motion.p>
        </motion.div>

        <div className="hero-main-layout">
          <motion.div
            className="central-logo-box"
          >
            <motion.img
              src={mainLogo}
              alt="Eagle Logo"
              className="eagle-logo"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
          </motion.div>

          <motion.div
            className="hero-text-boxes"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div className="text-box blue-box" variants={itemVariants}>
              <p>{language === 'POR' ? 'A VIDA É MAIS DIVERTIDA COM ÁGUA.' : 'LIFE IS MORE FUN WITH WATER.'}</p>
            </motion.div>

            <motion.div className="text-box gold-box" variants={itemVariants}>
              <p>{language === 'POR' ? 'A TECNOLOGIA QUE ELEVA O SEU BEM ESTAR.' : 'TECHNOLOGY THAT ELEVATES YOUR WELLBEING.'}</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero {
          position: relative;
          height: 100vh;
          width: 100%;
          overflow: hidden;
          background: #000;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: white;
        }
        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 1;
        }
        .hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.5;
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, transparent 0%, rgba(2, 6, 23, 0.8) 100%);
        }
        .hero-content {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          max-width: 1400px;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 140px 40px 40px;
        }
        .hero-top-logo {
          text-align: center;
          margin-bottom: 60px;
        }
        .text-logo {
          height: 70px;
          filter: brightness(0) invert(1);
          margin-bottom: 15px;
        }
        .logo-subtitle {
          font-size: 0.75rem;
          letter-spacing: 0.6em;
          color: var(--accent-gold);
          font-weight: 600;
          text-transform: uppercase;
        }
        .hero-main-layout {
          flex: 1;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 120px;
          position: relative;
        }
        .central-logo-box {
          position: relative;
        }
        .eagle-logo {
          height: 380px;
          filter: sepia(1), saturate(3), brightness(1.1) hue-rotate(5deg);
          drop-shadow(0 0 30px rgba(197, 160, 89, 0.3));
        }
        .hero-text-boxes {
          display: flex;
          flex-direction: column;
          gap: 0;
          box-shadow: var(--shadow-premium);
        }
        .text-box {
          padding: 25px 50px;
          min-width: 450px;
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.2rem;
          letter-spacing: 0.02em;
          text-transform: uppercase;
        }
        .blue-box {
          background: rgba(10, 25, 47, 0.95);
          border-left: 5px solid var(--accent-gold);
          backdrop-filter: blur(10px);
        }
        .gold-box {
          background: var(--accent-gold);
          color: white;
          position: relative;
          overflow: hidden;
        }
        .gold-box::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          animation: shine 3s infinite;
        }
        @keyframes shine {
          to { left: 100%; }
        }
        @media (max-width: 1024px) {
          .hero-main-layout { flex-direction: column; gap: 50px; text-align: center; }
          .eagle-logo { height: 280px; }
          .text-box { min-width: 0; width: 100%; padding: 20px; font-size: 1rem; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
