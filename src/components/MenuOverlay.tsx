import { motion } from 'framer-motion';
import { X } from 'lucide-react';

interface MenuOverlayProps {
  onClose: () => void;
  language: 'POR' | 'ENG';
}

const MenuOverlay = ({ onClose, language }: MenuOverlayProps) => {
  const menuItems = [
    { por: 'Sobre Nós', eng: 'About Us' },
    { por: 'Conheça a Equipe', eng: 'Meet the Team' },
    { por: 'Eventos', eng: 'Events' },
    { por: 'Notícias', eng: 'News' },
    { por: 'Parceiros', eng: 'Partners' },
    { por: 'Terapia', eng: 'Therapy' },
    { por: 'P&D', eng: 'R&D' },
    { por: 'Fale Conosco', eng: 'Contact Us' },
  ];

  return (
    <motion.div
      className="menu-overlay glass"
      initial={{ opacity: 0, x: '100%' }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
    >
      <button className="close-btn" onClick={onClose}>
        <X size={40} />
      </button>

      <div className="menu-content">
        <ul className="menu-list">
          {menuItems.map((item, index) => (
            <motion.li
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <a href="#" onClick={onClose}>
                {language === 'POR' ? item.por : item.eng}
              </a>
            </motion.li>
          ))}
        </ul>
      </div>

      <style>{`
        .menu-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(2, 6, 23, 0.98);
          backdrop-filter: blur(20px);
        }
        .close-btn {
          position: absolute;
          top: 40px;
          right: 40px;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
          opacity: 0.5;
          transition: var(--transition-smooth);
        }
        .close-btn:hover {
          opacity: 1;
          transform: rotate(90deg);
        }
        .menu-list {
          list-style: none;
          text-align: center;
        }
        .menu-list li {
          margin: 15px 0;
        }
        .menu-list a {
          font-family: var(--font-heading);
          font-size: 3.5rem;
          font-weight: 700;
          text-transform: uppercase;
          transition: var(--transition-smooth);
          color: white;
          opacity: 0.3;
          letter-spacing: -0.02em;
        }
        .menu-list a:hover {
          opacity: 1;
          color: var(--accent-gold);
          padding-left: 20px;
        }
        @media (max-width: 768px) {
          .menu-list a { font-size: 2rem; }
          .close-btn { right: 20px; top: 20px; }
        }
      `}</style>
    </motion.div>
  );
};

export default MenuOverlay;
