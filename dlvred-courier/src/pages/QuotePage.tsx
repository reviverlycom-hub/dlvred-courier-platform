import Header from '../components/Header';
import Footer from '../components/Footer';
import QuoteCalculator from '../components/QuoteCalculator';
import { Calculator, Clock, Shield, Check } from 'lucide-react';

export default function QuotePage() {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-50">
      <Header />
      
      <main className="flex-grow">
        {/* Page Header */}
        <section className="bg-neutral-900 text-white py-12">
          <div className="container mx-auto px-5 lg:px-10">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Get an Instant Quote
              </h1>
              <p className="text-xl text-neutral-300">
                Transparent pricing based on real distance. Get your quote in seconds.
              </p>
            </div>
          </div>
        </section>

        {/* Quote Calculator Section */}
        <section className="py-12">
          <div className="container mx-auto px-5 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Calculator */}
              <div className="lg:col-span-2">
                <QuoteCalculator />
              </div>

              {/* Info Sidebar */}
              <div className="space-y-6">
                <div className="bg-white rounded-lg p-6 shadow-card">
                  <div className="flex items-start space-x-4 mb-4">
                    <Calculator className="w-6 h-6 text-gradient-pickup flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-2">How Pricing Works</h3>
                      <p className="text-sm text-neutral-600">
                        Our transparent pricing is based on actual road miles plus any service options you choose. No hidden fees.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-card">
                  <div className="flex items-start space-x-4 mb-4">
                    <Clock className="w-6 h-6 text-gradient-pickup flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-2">Quote Validity</h3>
                      <p className="text-sm text-neutral-600">
                        All quotes are valid for 7 days. Prices are locked once you proceed to booking.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-card">
                  <div className="flex items-start space-x-4 mb-4">
                    <Shield className="w-6 h-6 text-gradient-pickup flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-2">What's Included</h3>
                      <ul className="text-sm text-neutral-600 space-y-2">
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-gradient-pickup mr-2 flex-shrink-0 mt-0.5" />
                          <span>Goods-in-transit insurance</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-gradient-pickup mr-2 flex-shrink-0 mt-0.5" />
                          <span>Professional drivers</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-gradient-pickup mr-2 flex-shrink-0 mt-0.5" />
                          <span>Real-time tracking</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-gradient-pickup mr-2 flex-shrink-0 mt-0.5" />
                          <span>Email & SMS updates</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-journey text-white rounded-lg p-6">
                  <h3 className="font-semibold mb-2">Need Help?</h3>
                  <p className="text-sm text-white/90 mb-4">
                    Our team is available to assist with custom quotes or special requirements.
                  </p>
                  <a 
                    href="tel:+442081234567" 
                    className="inline-block px-4 py-2 bg-white text-neutral-900 rounded-base font-semibold hover:scale-105 transition-transform duration-fast text-sm"
                  >
                    Call 020 8123 4567
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
