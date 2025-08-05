import React, { useState, useEffect } from 'react';
import { Menu, X, Bot as Lotus } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-sage-100' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-300 ${
              isScrolled ? 'bg-sage-100' : 'bg-white/20 backdrop-blur-sm'
            }`}>
              <Lotus className={`w-6 h-6 transition-colors duration-300 ${
                isScrolled ? 'text-sage-700' : 'text-white'
              }`} />
            </div>
            <div>
              <h1 className={`text-xl font-light transition-colors duration-300 ${
                isScrolled ? 'text-sage-900' : 'text-white'
              }`}>
                Inner Peace
              </h1>
              <p className={`text-sm transition-colors duration-300 ${
                isScrolled ? 'text-sage-600' : 'text-white/80'
              }`}>
                Meditation Center
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className={`font-medium transition-colors duration-300 hover:scale-105 transform ${
                isScrolled 
                  ? 'text-sage-700 hover:text-sage-900' 
                  : 'text-white hover:text-sage-100'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className={`font-medium transition-colors duration-300 hover:scale-105 transform ${
                isScrolled 
                  ? 'text-sage-700 hover:text-sage-900' 
                  : 'text-white hover:text-sage-100'
              }`}
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('register')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 hover:scale-105 transform ${
                isScrolled
                  ? 'bg-sage-600 text-white hover:bg-sage-700 shadow-md'
                  : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 border border-white/30'
              }`}
            >
              Register Now
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors duration-300 ${
              isScrolled 
                ? 'text-sage-700 hover:bg-sage-100' 
                : 'text-white hover:bg-white/20'
            }`}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-sage-100 shadow-lg">
            <nav className="px-6 py-4 space-y-4">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left text-sage-700 hover:text-sage-900 font-medium py-2 transition-colors duration-200"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block w-full text-left text-sage-700 hover:text-sage-900 font-medium py-2 transition-colors duration-200"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection('register')}
                className="block w-full text-left bg-sage-600 text-white px-4 py-3 rounded-lg hover:bg-sage-700 font-medium transition-colors duration-200"
              >
                Register Now
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;