import { motion } from 'framer-motion';
import purityImg from '../assets/purity_micro.png';
import intelligenceImg from '../assets/fluid_tech.png';

interface ContentProps {
  language: 'POR' | 'ENG';
}

const Content = ({ language }: ContentProps) => {
  return (
    <div className="premium-content">
      {/* SECTION 1: THE PURITY */}
      <section className="section section-purity">
        <div className="container">
          <div className="purity-grid">
            <motion.div
              className="purity-text"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <h3 className="accent-font">{language === 'POR' ? 'Essência' : 'Essence'}</h3>
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {language === 'POR' ? 'A Pureza que Transforma' : 'The Purity that Transforms'}
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                {language === 'POR'
                  ? 'Exploramos os limites da ciência para entregar a água em sua forma mais pura e inteligente.'
                  : 'We explore the limits of science to deliver water in its purest and most intelligent form.'}
              </motion.p>

              <div className="purity-cards">
                {[
                  { title: language === 'POR' ? 'Filtração Molecular' : 'Molecular Filtration', desc: '99.9% Purity' },
                  { title: language === 'POR' ? 'Bio-compatível' : 'Bio-compatible', desc: 'Cellular Synergy' }
                ].map((card, i) => (
                  <motion.div
                    key={i}
                    className="purity-card glass"
                    whileHover={{ y: -5 }}
                  >
                    <h4>{card.title}</h4>
                    <span>{card.desc}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="purity-image-container"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
            >
              <img src={purityImg} alt="Water Purity Macro" className="floating-img" />
              <div className="circle-blur"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: THE INTELLIGENCE */}
      <section className="section section-intelligence">
        <div className="intelligence-bg">
          <div className="fluid-gradient"></div>
        </div>
        <div className="container">
          <motion.div
            className="intelligence-content"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <div className="intelligence-header">
              <motion.h2
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
              >
                {language === 'POR' ? 'Tecnologia Elevada' : 'Technology Elevated'}
              </motion.h2>
              <p className="subtitle">
                {language === 'POR' ? 'Inteligência Fluida' : 'Fluid Intelligence'}
              </p>
            </div>

            <div className="intelligence-grid">
              <div className="intelligence-info">
                {[1, 2, 3].map((num) => (
                  <motion.div
                    key={num}
                    className="info-item"
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: num * 0.2, duration: 0.8 }}
                  >
                    <div className="info-number">0{num}</div>
                    <div className="info-text">
                      <h4>{language === 'POR' ? `Inovação Nível ${num}` : `Level ${num} Innovation`}</h4>
                      <p>{language === 'POR' ? 'Processamento em tempo real de fluxos hidratantes.' : 'Real-time processing of hydrating flows.'}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="intelligence-visual">
                <motion.img
                  src={intelligenceImg}
                  alt="Fluid Technology"
                  className="tech-mask"
                  initial={{ opacity: 0, rotate: -5 }}
                  whileInView={{ opacity: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5 }}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 3: THE IMPACT */}
      <section className="section section-impact">
        <div className="container">
          <div className="impact-header">
            <motion.h2
              className="title-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              {language === 'POR' ? 'Impacto Global' : 'Global Impact'}
            </motion.h2>
          </div>

          <div className="stats-grid">
            {[
              { label: 'Research Projects', val: '120+' },
              { label: 'Scientific Awards', val: '15' },
              { label: 'Gallons Purified', val: '2.4B' }
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="stat-value">{stat.val}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="contact-box glass">
            <h3>{language === 'POR' ? 'Pronto para elevar sua experiência?' : 'Ready to elevate your experience?'}</h3>
            <button className="gold-btn">{language === 'POR' ? 'Fale Conosco' : 'Get in Touch'}</button>
          </div>
        </div>
      </section>

      <style>{`
        .section {
          padding: 160px 0;
          position: relative;
          overflow: hidden;
        }
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 40px;
        }
        
        /* Purity Section */
        .section-purity {
          background: var(--bg-light);
          color: var(--text-dark);
        }
        .purity-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }
        .accent-font {
          font-family: var(--font-accent);
          color: var(--accent-gold);
          font-size: 2rem;
          margin-bottom: 10px;
          font-style: italic;
        }
        .purity-text h2 {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 30px;
          color: var(--primary-blue);
        }
        .purity-text p {
          font-size: 1.1rem;
          color: #64748b;
          margin-bottom: 40px;
          max-width: 500px;
        }
        .purity-cards {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .purity-card {
          padding: 30px;
          border-radius: 20px;
          background: white;
          border: 1px solid rgba(0,0,0,0.05);
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }
        .purity-card h4 {
          color: var(--primary-blue);
          margin-bottom: 5px;
        }
        .purity-card span {
          color: var(--accent-gold);
          font-weight: 700;
          font-size: 0.8rem;
          text-transform: uppercase;
        }
        .purity-image-container {
          position: relative;
        }
        .floating-img {
          width: 100%;
          border-radius: 40px;
          box-shadow: var(--shadow-premium);
          z-index: 2;
          position: relative;
        }
        .circle-blur {
          position: absolute;
          top: -20%;
          right: -20%;
          width: 100%;
          height: 100%;
          background: radial-gradient(circle, rgba(197, 160, 89, 0.2), transparent);
          filter: blur(60px);
          z-index: 1;
        }

        /* Intelligence Section */
        .section-intelligence {
          background: var(--bg-dark);
          min-height: 100vh;
        }
        .intelligence-bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .fluid-gradient {
          position: absolute;
          width: 200%;
          height: 200%;
          top: -50%;
          left: -50%;
          background: radial-gradient(circle at 30% 30%, rgba(30, 58, 95, 0.4) 0%, transparent 50%),
                      radial-gradient(circle at 70% 70%, rgba(197, 160, 89, 0.1) 0%, transparent 50%);
          animation: rotate 20s linear infinite;
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .intelligence-header {
          text-align: center;
          margin-bottom: 100px;
        }
        .intelligence-header h2 {
          font-size: 4rem;
          margin-bottom: 15px;
        }
        .intelligence-header .subtitle {
          color: var(--accent-gold);
          text-transform: uppercase;
          letter-spacing: 0.3em;
          font-weight: 600;
        }
        .intelligence-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 100px;
          align-items: center;
        }
        .info-item {
          display: flex;
          gap: 30px;
          margin-bottom: 50px;
          padding-bottom: 50px;
          border-bottom: 1px solid rgba(255,255,255,0.1);
        }
        .info-number {
          font-size: 1.2rem;
          color: var(--accent-gold);
          font-weight: 700;
          font-family: var(--font-heading);
        }
        .info-text h4 {
          font-size: 1.5rem;
          margin-bottom: 10px;
        }
        .info-text p {
          color: var(--text-dim);
        }
        .tech-mask {
          width: 100%;
          border-radius: 100% 0% 100% 0% / 50% 100% 0% 50%; /* Organic shape mask */
          box-shadow: 0 0 100px rgba(30, 58, 95, 0.5);
        }

        /* Impact Section */
        .title-center {
          text-align: center;
          font-size: 3rem;
          margin-bottom: 80px;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 40px;
          margin-bottom: 100px;
        }
        .stat-card {
          text-align: center;
          padding: 60px 40px;
          border-radius: 30px;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.05);
        }
        .stat-value {
          font-size: 4rem;
          font-family: var(--font-heading);
          font-weight: 700;
          color: var(--accent-gold);
          line-height: 1;
          margin-bottom: 10px;
        }
        .stat-label {
          color: var(--text-dim);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          font-size: 0.9rem;
        }
        .contact-box {
          padding: 80px;
          border-radius: 40px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 30px;
          border: 1px solid var(--glass-border);
        }
        .contact-box h3 {
          font-size: 2.5rem;
          max-width: 600px;
        }
        .gold-btn {
          padding: 1.2rem 3rem;
          background: var(--accent-gold);
          border: none;
          border-radius: 100px;
          color: white;
          font-weight: 700;
          font-size: 1.1rem;
          cursor: pointer;
          transition: var(--transition-smooth);
        }
        .gold-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(197, 160, 89, 0.3);
        }

        @media (max-width: 1024px) {
          .purity-grid, .intelligence-grid { grid-template-columns: 1fr; gap: 60px; }
          .purity-text h2, .intelligence-header h2 { font-size: 2.5rem; }
          .stats-grid { grid-template-columns: 1fr; }
          .contact-box { padding: 40px 20px; }
          .contact-box h3 { font-size: 1.8rem; }
        }
      `}</style>
    </div>
  );
};

export default Content;
