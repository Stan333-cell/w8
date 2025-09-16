import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Services', 'Packages & Pricing', 'Gallery', 'About', 'FAQ'];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-2xl border-b border-brand-yellow/30' : 'bg-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src="/Logo.PNG" 
                alt="Warehouse Detailing" 
                className="h-12 w-auto"
              />
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-').replace('&', '')}`}
                  className={`font-medium transition-colors duration-200 ${
                    isScrolled 
                      ? 'text-gray-300 hover:text-yellow-400' 
                      : 'text-white hover:text-yellow-400'
                  }`}
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <a
                href="tel:+1234567890"
                className={`flex items-center space-x-2 px-6 py-3 border-2 font-bold rounded-xl transition-all duration-200 ${
                  isScrolled
                    ? 'border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-black'
                    : 'border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-black'
                }`}
              >
                <Phone size={18} />
                <span>Call Us</span>
              </a>
              <a
                href="#booking"
                className="px-8 py-3 bg-brand-yellow text-black font-bold rounded-xl hover:bg-yellow-400 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden p-2 ${isScrolled ? 'text-white' : 'text-white'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black border-t border-brand-yellow/30">
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase().replace(/\s+/g, '-').replace('&', '')}`}
                  className="block py-2 text-gray-300 hover:text-brand-yellow font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="pt-4 space-y-2">
                <a
                  href="tel:+1234567890"
                  className="block w-full text-center py-3 border-2 border-brand-yellow text-brand-yellow font-bold rounded-xl hover:bg-brand-yellow hover:text-black transition-colors duration-200"
                >
                  Call Us
                </a>
                <a
                  href="#booking"
                  className="block w-full text-center py-3 bg-brand-yellow text-black font-bold rounded-xl"
                >
                  Book Now
                </a>
              </div>
            </div>
          </div>
        )}
    </header>
  );
};

export default Header;