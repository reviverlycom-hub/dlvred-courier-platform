import { Link } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
      <div className="container mx-auto px-5 lg:px-10">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img 
              src="/dlvred-logo.png" 
              alt="dlvred" 
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-neutral-900 hover:text-gradient-pickup transition-colors">
              Home
            </Link>
            <Link to="/quote" className="text-neutral-900 hover:text-gradient-pickup transition-colors">
              Get Quote
            </Link>
            <a href="#services" className="text-neutral-900 hover:text-gradient-pickup transition-colors">
              Services
            </a>
            <a href="#about" className="text-neutral-900 hover:text-gradient-pickup transition-colors">
              About
            </a>
            <a href="#contact" className="text-neutral-900 hover:text-gradient-pickup transition-colors">
              Contact
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="tel:+442081234567" 
              className="flex items-center space-x-2 text-neutral-900 hover:text-gradient-pickup transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span className="font-semibold">020 8123 4567</span>
            </a>
            <Link 
              to="/book" 
              className="px-6 py-3 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform duration-fast"
            >
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-neutral-200">
            <Link 
              to="/" 
              className="block py-2 text-neutral-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/quote" 
              className="block py-2 text-neutral-900"
              onClick={() => setMobileMenuOpen(false)}
            >
              Get Quote
            </Link>
            <a href="#services" className="block py-2 text-neutral-900">
              Services
            </a>
            <a href="#about" className="block py-2 text-neutral-900">
              About
            </a>
            <a href="#contact" className="block py-2 text-neutral-900">
              Contact
            </a>
            <Link 
              to="/book" 
              className="block py-3 px-6 bg-gradient-journey text-white rounded-base font-semibold text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Now
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
