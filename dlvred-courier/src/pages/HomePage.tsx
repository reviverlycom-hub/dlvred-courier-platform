import Header from '../components/Header';
import Footer from '../components/Footer';
import QuoteCalculator from '../components/QuoteCalculator';
import { Check, Shield, MapPin, TrendingUp, Truck, Users, Star, Package, Clock, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const services = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Same-Day Delivery',
      description: 'Urgent courier service with 25% surcharge for time-critical deliveries',
      price: 'From £40',
    },
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Next-Day Delivery',
      description: 'Standard delivery service with competitive rates and reliable timing',
      price: 'From £30',
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Two-Man Crew',
      description: 'Professional team for heavy or bulky items requiring extra hands',
      price: 'Day rate',
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: 'White-Glove Service',
      description: 'Premium service with room-of-choice placement and assembly included',
      price: 'From £150',
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: 'Bulky & Fragile',
      description: 'Specialized handling for large furniture and delicate items',
      price: 'From £45',
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Trade Services',
      description: 'B2B courier solutions with multi-drop routes and account facilities',
      price: 'Custom',
    },
  ];

  const trustIndicators = [
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'UK-wide Coverage',
      description: 'Professional courier services across England, Scotland, and Wales',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Fully Insured',
      description: 'Comprehensive goods-in-transit insurance for complete peace of mind',
    },
    {
      icon: <Check className="w-6 h-6" />,
      title: 'Fixed Per-Mile Pricing',
      description: 'Transparent pricing with no hidden fees or surprise charges',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-neutral-900 to-neutral-800 text-white py-16 md:py-24">
        <div className="container mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Couriered properly.
              </h1>
              <p className="text-xl md:text-2xl text-neutral-300 mb-8 leading-relaxed">
                Fast. Careful. Fairly priced.
              </p>
              <p className="text-lg text-neutral-400 mb-8">
                Professional same-day and next-day courier services across the UK. Get an instant quote in seconds with our transparent per-mile pricing.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link 
                  to="/quote" 
                  className="px-8 py-4 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform duration-fast text-center"
                >
                  Get Instant Quote
                </Link>
                <a 
                  href="tel:+442081234567" 
                  className="px-8 py-4 bg-white text-neutral-900 rounded-base font-semibold hover:scale-105 transition-transform duration-fast text-center flex items-center justify-center space-x-2"
                >
                  <PhoneCall className="w-5 h-5" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>
            
            {/* Quote Calculator Widget */}
            <div className="lg:block">
              <QuoteCalculator />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white py-8 border-b border-neutral-200">
        <div className="container mx-auto px-5 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustIndicators.map((indicator, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-journey rounded-full flex items-center justify-center text-white">
                  {indicator.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-900 mb-1">{indicator.title}</h3>
                  <p className="text-sm text-neutral-600">{indicator.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24">
        <div className="container mx-auto px-5 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              From urgent same-day deliveries to specialist white-glove services, we have the right solution for your courier needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-lg p-6 shadow-card hover:shadow-card-hover transition-shadow duration-base border border-neutral-200"
              >
                <div className="w-16 h-16 bg-gradient-journey rounded-lg flex items-center justify-center text-white mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-neutral-600 mb-4 text-sm">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gradient-pickup font-semibold">{service.price}</span>
                  <Link 
                    to="/quote" 
                    className="text-sm text-neutral-900 hover:text-gradient-pickup transition-colors"
                  >
                    Get Quote →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-journey text-white py-16 md:py-20">
        <div className="container mx-auto px-5 lg:px-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to book your delivery?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Get an instant quote in seconds. No hidden fees, no surprises. Just transparent, reliable courier service.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link 
              to="/quote" 
              className="px-8 py-4 bg-white text-neutral-900 rounded-base font-semibold hover:scale-105 transition-transform duration-fast"
            >
              Get Instant Quote
            </Link>
            <a 
              href="#contact" 
              className="px-8 py-4 border-2 border-white text-white rounded-base font-semibold hover:bg-white hover:text-neutral-900 transition-all duration-fast"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-5 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
              Get In Touch
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Need a custom quote or have questions? We're here to help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-journey rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <PhoneCall className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">Phone</h3>
              <a href="tel:+442081234567" className="text-gradient-pickup hover:underline">
                020 8123 4567
              </a>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-journey rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <Package className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">Email</h3>
              <a href="mailto:hello@dlvred.com" className="text-gradient-pickup hover:underline">
                hello@dlvred.com
              </a>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-journey rounded-full flex items-center justify-center text-white mx-auto mb-4">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">Location</h3>
              <p className="text-neutral-600">London, UK</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
