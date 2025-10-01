import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

export function BoxingNavigationMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Home', sectionId: 'home' },
    { label: 'Programs', sectionId: 'programs' },
    { label: 'Membership', sectionId: 'membership' },
    { label: 'Coaches', sectionId: 'coaches' },
    { label: 'Schedule', sectionId: 'schedule' },
    { label: 'Contact', sectionId: 'contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-black/95 backdrop-blur-md border-b border-amber-400/20 shadow-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center space-x-3 group"
            >
              <img
                src="/Purpose Boxing_Light (5).png"
                alt="Purpose Boxing Club Logo"
                className="h-12 w-12 rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110"
              />
              <div className="hidden sm:block">
                <div className="text-white font-bold text-lg tracking-tight">
                  PURPOSE BOXING
                </div>
                <div className="text-amber-400 text-xs font-semibold tracking-wider">
                  CLUB
                </div>
              </div>
            </button>

            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.sectionId}
                  onClick={() => scrollToSection(item.sectionId)}
                  className="text-white hover:text-amber-400 transition-colors duration-200 font-medium text-sm tracking-wide"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="tel:+15096702454"
                className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 text-sm tracking-wide shadow-lg flex items-center space-x-2"
              >
                <Phone className="w-4 h-4" />
                <span>CALL NOW</span>
              </a>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white hover:text-amber-400 transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(false)}
          />
          <div className="absolute top-20 left-0 right-0 bg-gray-900 border-b border-amber-400/20 shadow-2xl">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.sectionId}
                  onClick={() => scrollToSection(item.sectionId)}
                  className="block w-full text-left text-white hover:text-amber-400 transition-colors duration-200 font-medium py-3 px-4 rounded-lg hover:bg-amber-400/10"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="tel:+15096702454"
                className="block w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold py-4 px-6 rounded-full transition-all duration-300 text-center"
              >
                <div className="flex items-center justify-center space-x-2">
                  <Phone className="w-5 h-5" />
                  <span>CALL NOW</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
