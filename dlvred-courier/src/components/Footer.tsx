import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="container mx-auto px-5 lg:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <img 
              src="/dlvred-logo.png" 
              alt="dlvred" 
              className="h-10 w-auto mb-4 brightness-0 invert"
            />
            <p className="text-neutral-400 text-sm mb-4">
              Fast. Careful. Fairly priced.
            </p>
            <p className="text-neutral-400 text-sm">
              Professional courier services across the UK
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-2 text-neutral-400 text-sm">
              <li><Link to="/quote" className="hover:text-white transition-colors">Same-Day Delivery</Link></li>
              <li><Link to="/quote" className="hover:text-white transition-colors">Next-Day Delivery</Link></li>
              <li><Link to="/quote" className="hover:text-white transition-colors">Two-Man Crew</Link></li>
              <li><Link to="/quote" className="hover:text-white transition-colors">White-Glove Service</Link></li>
              <li><Link to="/quote" className="hover:text-white transition-colors">Trade Services</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-2 text-neutral-400 text-sm">
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#coverage" className="hover:text-white transition-colors">Coverage</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-neutral-400 text-sm">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>020 8123 4567</span>
              </li>
              <li className="flex items-start space-x-2 text-neutral-400 text-sm">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>hello@dlvred.com</span>
              </li>
              <li className="flex items-start space-x-2 text-neutral-400 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>London, UK</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Operator Access - Prominent Section */}
        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="text-center">
            <h3 className="font-semibold text-lg mb-6 text-gradient-pickup">Operator Access</h3>
            <div className="space-y-4">
              <Link 
                to="/login" 
                className="inline-block px-8 py-4 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform duration-fast text-lg"
              >
                Driver Login
              </Link>
              <p className="text-neutral-500 text-sm">For authorized drivers only</p>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-neutral-400 text-sm">
          <p>&copy; {new Date().getFullYear()} dlvred.com. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
