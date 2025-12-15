import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Package, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function QuoteCalculator() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    fromPostcode: '',
    toPostcode: '',
    serviceType: 'next-day',
    crewType: 'one_man',
  });
  const [quote, setQuote] = useState<any>(null);

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setQuote(null);

    try {
      // Step 1: Calculate distance
      const { data: distanceData, error: distanceError } = await supabase.functions.invoke('calculate-distance', {
        body: {
          fromPostcode: formData.fromPostcode,
          toPostcode: formData.toPostcode,
        },
      });

      if (distanceError) throw distanceError;
      
      const distance = distanceData?.data || distanceData;

      // Step 2: Calculate quote
      const { data: quoteData, error: quoteError } = await supabase.functions.invoke('calculate-quote', {
        body: {
          distanceMiles: distance.distanceMiles,
          crewType: formData.crewType,
          serviceTypeSlug: formData.serviceType,
          sameDay: formData.serviceType === 'same-day',
        },
      });

      if (quoteError) throw quoteError;
      
      const calculatedQuote = quoteData?.data || quoteData;
      setQuote({ ...calculatedQuote, ...distance });

    } catch (err: any) {
      console.error('Quote calculation error:', err);
      setError(err.message || 'Failed to calculate quote. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = () => {
    if (quote) {
      // Store in sessionStorage to persist across navigation
      sessionStorage.setItem('dlvred_quote', JSON.stringify(quote));
      sessionStorage.setItem('dlvred_form_data', JSON.stringify(formData));
      navigate('/book', { 
        state: { quote, formData },
        replace: false 
      });
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-card p-6 md:p-8">
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">Get Instant Quote</h2>
      
      <form onSubmit={handleCalculate} className="space-y-4">
        {/* From Postcode */}
        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            From Postcode
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-600" />
            <input
              type="text"
              value={formData.fromPostcode}
              onChange={(e) => setFormData({ ...formData, fromPostcode: e.target.value.toUpperCase() })}
              placeholder="e.g., SW1A 1AA"
              className="w-full pl-10 pr-4 py-3 border border-neutral-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gradient-pickup focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* To Postcode */}
        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            To Postcode
          </label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-600" />
            <input
              type="text"
              value={formData.toPostcode}
              onChange={(e) => setFormData({ ...formData, toPostcode: e.target.value.toUpperCase() })}
              placeholder="e.g., M1 1AE"
              className="w-full pl-10 pr-4 py-3 border border-neutral-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gradient-pickup focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Service Type */}
        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            Service Type
          </label>
          <div className="relative">
            <Package className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-600" />
            <select
              value={formData.serviceType}
              onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
              className="w-full pl-10 pr-4 py-3 border border-neutral-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gradient-pickup focus:border-transparent appearance-none bg-white"
            >
              <option value="same-day">Same-Day (25% surcharge)</option>
              <option value="next-day">Next-Day (Standard)</option>
              <option value="white-glove">White-Glove Service</option>
            </select>
          </div>
        </div>

        {/* Crew Type */}
        <div>
          <label className="block text-sm font-medium text-neutral-900 mb-2">
            Crew Size
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, crewType: 'one_man' })}
              className={`py-3 px-4 rounded-sm border-2 transition-all ${
                formData.crewType === 'one_man'
                  ? 'border-gradient-pickup bg-gradient-pickup bg-opacity-10 text-gradient-pickup font-semibold'
                  : 'border-neutral-200 text-neutral-900'
              }`}
            >
              One Man
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, crewType: 'two_man' })}
              className={`py-3 px-4 rounded-sm border-2 transition-all ${
                formData.crewType === 'two_man'
                  ? 'border-gradient-pickup bg-gradient-pickup bg-opacity-10 text-gradient-pickup font-semibold'
                  : 'border-neutral-200 text-neutral-900'
              }`}
            >
              Two Man
            </button>
          </div>
        </div>

        {/* Calculate Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform duration-fast disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center space-x-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Calculating...</span>
            </>
          ) : (
            <>
              <span>Calculate Quote</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mt-4 p-4 bg-status-error bg-opacity-10 border border-status-error rounded-sm">
          <p className="text-status-error text-sm">{error}</p>
        </div>
      )}

      {/* Quote Result */}
      {quote && (
        <div className="mt-6 p-6 bg-gradient-to-br from-gradient-pickup/10 to-gradient-delivery/10 rounded-lg border-2 border-gradient-pickup">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-neutral-900">Your Quote</h3>
            <div className="text-right">
              <p className="text-sm text-neutral-600">Total (inc. VAT)</p>
              <p className="text-3xl font-bold text-neutral-900">
                £{(quote.priceIncVat / 100).toFixed(2)}
              </p>
            </div>
          </div>

          <div className="space-y-2 mb-4 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-600">Distance:</span>
              <span className="font-medium">{quote.distanceMiles} miles</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">Base Price:</span>
              <span className="font-medium">£{(quote.basePrice / 100).toFixed(2)}</span>
            </div>
            {quote.addOnsPrice > 0 && (
              <div className="flex justify-between">
                <span className="text-neutral-600">Add-ons:</span>
                <span className="font-medium">£{(quote.addOnsPrice / 100).toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-neutral-600">Subtotal (ex. VAT):</span>
              <span className="font-medium">£{(quote.priceExVat / 100).toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-600">VAT (20%):</span>
              <span className="font-medium">£{(quote.vatAmount / 100).toFixed(2)}</span>
            </div>
          </div>

          <button
            onClick={handleBookNow}
            className="w-full py-3 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform duration-fast flex items-center justify-center space-x-2"
          >
            <span>Book This Job</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <p className="text-xs text-neutral-600 text-center mt-2">
            Quote valid for 7 days
          </p>
        </div>
      )}
    </div>
  );
}
