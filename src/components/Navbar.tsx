import { Menu } from 'lucide-react';

interface NavbarProps {
  onMenuToggle: () => void;
  language: 'POR' | 'ENG';
  setLanguage: (lang: 'POR' | 'ENG') => void;
}

const Navbar = ({ onMenuToggle, language, setLanguage }: NavbarProps) => {
  const menuItems = [
    { por: 'HOME', eng: 'HOME' },
    { por: 'EMPRESA', eng: 'COMPANY' },
    { por: 'TECNOLOGIAS', eng: 'TECH' },
    { por: 'CONTATO', eng: 'CONTACT' },
  ];

  return (
    <nav className="navbar">
      <div className="nav-top">
        <button className="nav-lang-toggle" onClick={() => setLanguage(language === 'POR' ? 'ENG' : 'POR')}>
          {language === 'POR' ? 'IDIOMA ▾' : 'LANGUAGE ▾'}
        </button>
      </div>

      <div className="nav-main">
        <div className="mobile-only">
          <button className="hamburger" onClick={onMenuToggle}>
            <Menu size={24} />
          </button>
        </div>

        <ul className="nav-links desktop-only">
          {menuItems.map((item, index) => (
            <li key={index}>
              <a href="#">{language === 'POR' ? item.por : item.eng}</a>
            </li>
          ))}
        </ul>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 100%);
          padding: 20px 40px;
          display: flex;
          flex-direction: column;
        }
        .nav-top {
          display: flex;
          justify-content: flex-start;
          margin-bottom: 10px;
        }
        .nav-lang-toggle {
          background: none;
          border: none;
          color: var(--text-dim);
          font-size: 0.7rem;
          font-weight: 600;
          cursor: pointer;
          letter-spacing: 0.1em;
        }
        .nav-main {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .nav-links {
          display: flex;
          list-style: none;
          gap: 40px;
        }
        .nav-links a {
          color: var(--text-main);
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.2em;
          transition: var(--transition-smooth);
          opacity: 0.6;
        }
        .nav-links a:hover {
          opacity: 1;
          color: var(--accent-gold);
        }
        .mobile-only { display: none; }
        .hamburger {
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .desktop-only { display: none; }
          .mobile-only { display: block; }
          .navbar { padding: 15px 20px; }
          .nav-main { justify-content: flex-end; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
