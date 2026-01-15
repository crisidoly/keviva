import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuOverlay from './components/MenuOverlay';
import Content from './components/Content';

function App() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [language, setLanguage] = useState<'POR' | 'ENG'>('POR');

    return (
        <div className="app-container">
            <Navbar
                onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
                language={language}
                setLanguage={setLanguage}
            />

            <main>
                <Hero language={language} />
                <Content language={language} />
            </main>

            <AnimatePresence>
                {isMenuOpen && (
                    <MenuOverlay
                        onClose={() => setIsMenuOpen(false)}
                        language={language}
                    />
                )}
            </AnimatePresence>
        </div>
    );
}

export default App;
