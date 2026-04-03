import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Career Objective', href: '#career' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-yellow-400 shadow-md py-2' : 'bg-yellow-400/95 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a href="#home" className="flex items-center">
            <img 
              src="https://i.ibb.co/3y6BKVB2/651854636-122106113595258630-5172237536547188461-n.jpg" 
              alt="Akhnaaz Insurance Logo" 
              className="h-12 md:h-14 w-auto object-contain mix-blend-multiply"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm font-bold text-blue-950 hover:text-blue-700 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="tel:9065108689"
              className="flex items-center gap-2 bg-blue-900 text-white px-5 py-2.5 rounded-full font-medium hover:bg-blue-800 transition-colors shadow-sm"
            >
              <Phone className="h-4 w-4 text-yellow-500" />
              <span>Call Now: 9065108689</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-blue-950"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-yellow-400 border-t border-yellow-500 absolute top-full left-0 right-0 shadow-lg">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-base font-bold text-blue-950 hover:text-blue-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="tel:9065108689"
              className="flex items-center justify-center gap-2 bg-blue-900 text-white px-5 py-3 rounded-lg font-medium mt-2"
            >
              <Phone className="h-5 w-5 text-yellow-500" />
              <span>Call Now: 9065108689</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
