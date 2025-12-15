import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Check, MapPin, Package, CreditCard, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface BookingData {
  // Location data
  pickupPostcode: string;
  pickupAddress: string;
  pickupName: string;
  pickupPhone: string;
  pickupEmail: string;
  pickupNotes: string;
  deliveryPostcode: string;
  deliveryAddress: string;
  deliveryName: string;
  deliveryPhone: string;
  deliveryEmail: string;
  deliveryNotes: string;
  // Item data
  items: Array<{
    itemType: string;
    quantity: number;
    description: string;
    lengthCm?: number;
    widthCm?: number;
    heightCm?: number;
    weightKg?: number;
  }>;
  // Service options
  scheduledDate: string;
  timeSlot: string;
  // Quote data
  quote: any;
}

export default function BookingFlow() {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  
  // Get quote data from location state or sessionStorage
  const getQuoteData = () => {
    if (location.state?.quote) {
      return location.state.quote;
    }
    const stored = sessionStorage.getItem('dlvred_quote');
    return stored ? JSON.parse(stored) : null;
  };

  const getFormData = () => {
    if (location.state?.formData) {
      return location.state.formData;
    }
    const stored = sessionStorage.getItem('dlvred_form_data');
    return stored ? JSON.parse(stored) : null;
  };

  const quoteData = getQuoteData();
  const formData = getFormData();

  const [bookingData, setBookingData] = useState<Partial<BookingData>>({
    items: [],
    quote: quoteData,
  });

  useEffect(() => {
    if (!quoteData) {
      navigate('/quote');
    }
  }, [quoteData, navigate]);

  const steps = [
    { number: 1, title: 'Locations', icon: <MapPin className="w-5 h-5" /> },
    { number: 2, title: 'Items', icon: <Package className="w-5 h-5" /> },
    { number: 3, title: 'Service Options', icon: <Check className="w-5 h-5" /> },
    { number: 4, title: 'Payment', icon: <CreditCard className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50">
      <Header />
      
      <main className="flex-grow py-12">
        <div className="container mx-auto px-5 lg:px-10">
          {/* Progress Indicator */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div 
                      className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold mb-2 transition-all ${
                        step.number <= currentStep
                          ? 'bg-gradient-journey text-white'
                          : 'bg-neutral-200 text-neutral-600'
                      }`}
                    >
                      {step.number < currentStep ? <Check className="w-6 h-6" /> : step.icon}
                    </div>
                    <span className={`text-sm font-medium ${
                      step.number <= currentStep ? 'text-neutral-900' : 'text-neutral-600'
                    }`}>
                      {step.title}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 rounded ${
                      step.number < currentStep ? 'bg-gradient-journey' : 'bg-neutral-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Booking Content */}
          <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-card p-8">
            <Routes>
              <Route path="/" element={
                <Step1Locations 
                  setStep={setCurrentStep} 
                  bookingData={bookingData}
                  setBookingData={setBookingData}
                  formData={formData}
                />
              } />
              <Route path="/step-2" element={
                <Step2Items 
                  setStep={setCurrentStep}
                  bookingData={bookingData}
                  setBookingData={setBookingData}
                />
              } />
              <Route path="/step-3" element={
                <Step3Options 
                  setStep={setCurrentStep}
                  bookingData={bookingData}
                  setBookingData={setBookingData}
                />
              } />
              <Route path="/step-4" element={
                <Step4Payment 
                  setStep={setCurrentStep}
                  bookingData={bookingData}
                  quoteData={quoteData}
                />
              } />
            </Routes>
          </div>

          {/* Quote Summary Sidebar */}
          {quoteData && (
            <div className="max-w-4xl mx-auto mt-6 bg-white rounded-lg shadow-card p-6">
              <h3 className="font-semibold text-neutral-900 mb-4">Quote Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-600">Distance:</span>
                  <span className="font-medium">{quoteData.distanceMiles} miles</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-600">Base Price:</span>
                  <span className="font-medium">£{(quoteData.basePrice / 100).toFixed(2)}</span>
                </div>
                <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
                  <span>Total (inc. VAT):</span>
                  <span className="text-gradient-pickup">£{(quoteData.priceIncVat / 100).toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Step 1: Locations
function Step1Locations({ setStep, bookingData, setBookingData, formData }: any) {
  const navigate = useNavigate();
  const [formState, setFormState] = useState({
    pickupPostcode: formData?.fromPostcode || '',
    pickupAddress: '',
    pickupName: '',
    pickupPhone: '',
    pickupEmail: '',
    pickupNotes: '',
    deliveryPostcode: formData?.toPostcode || '',
    deliveryAddress: '',
    deliveryName: '',
    deliveryPhone: '',
    deliveryEmail: '',
    deliveryNotes: '',
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingData({ ...bookingData, ...formState });
    setStep(2);
    navigate('/book/step-2');
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">Collection & Delivery Details</h2>
      <form onSubmit={handleNext} className="space-y-6">
        <div>
          <h3 className="font-semibold text-neutral-900 mb-4">Collection Address</h3>
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Postcode" 
              value={formState.pickupPostcode}
              onChange={(e) => setFormState({...formState, pickupPostcode: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              required 
            />
            <input 
              type="text" 
              placeholder="Full Address" 
              value={formState.pickupAddress}
              onChange={(e) => setFormState({...formState, pickupAddress: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              required 
            />
            <input 
              type="text" 
              placeholder="Contact Name" 
              value={formState.pickupName}
              onChange={(e) => setFormState({...formState, pickupName: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              required 
            />
            <input 
              type="tel" 
              placeholder="Contact Phone" 
              value={formState.pickupPhone}
              onChange={(e) => setFormState({...formState, pickupPhone: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              required 
            />
            <input 
              type="email" 
              placeholder="Contact Email" 
              value={formState.pickupEmail}
              onChange={(e) => setFormState({...formState, pickupEmail: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              required 
            />
            <textarea 
              placeholder="Access Notes (e.g., parking, entry instructions)" 
              value={formState.pickupNotes}
              onChange={(e) => setFormState({...formState, pickupNotes: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              rows={3}
            />
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-neutral-900 mb-4">Delivery Address</h3>
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Postcode" 
              value={formState.deliveryPostcode}
              onChange={(e) => setFormState({...formState, deliveryPostcode: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              required 
            />
            <input 
              type="text" 
              placeholder="Full Address" 
              value={formState.deliveryAddress}
              onChange={(e) => setFormState({...formState, deliveryAddress: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              required 
            />
            <input 
              type="text" 
              placeholder="Contact Name" 
              value={formState.deliveryName}
              onChange={(e) => setFormState({...formState, deliveryName: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              required 
            />
            <input 
              type="tel" 
              placeholder="Contact Phone" 
              value={formState.deliveryPhone}
              onChange={(e) => setFormState({...formState, deliveryPhone: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              required 
            />
            <input 
              type="email" 
              placeholder="Contact Email (optional)" 
              value={formState.deliveryEmail}
              onChange={(e) => setFormState({...formState, deliveryEmail: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
            />
            <textarea 
              placeholder="Access Notes (e.g., parking, floor level)" 
              value={formState.deliveryNotes}
              onChange={(e) => setFormState({...formState, deliveryNotes: e.target.value})}
              className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
              rows={3}
            />
          </div>
        </div>

        <button type="submit" className="w-full py-4 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform flex items-center justify-center space-x-2">
          <span>Continue to Items</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}

// Step 2: Items
function Step2Items({ setStep, bookingData, setBookingData }: any) {
  const navigate = useNavigate();
  const [item, setItem] = useState({
    itemType: '',
    quantity: 1,
    description: '',
    lengthCm: undefined,
    widthCm: undefined,
    heightCm: undefined,
    weightKg: undefined,
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    const items = item.itemType ? [item] : [];
    setBookingData({ ...bookingData, items });
    setStep(3);
    navigate('/book/step-3');
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">What are you sending?</h2>
      <form onSubmit={handleNext} className="space-y-6">
        <div className="space-y-4">
          <input 
            type="text" 
            placeholder="Item Description (e.g., Sofa, Boxes, Furniture)" 
            value={item.itemType}
            onChange={(e) => setItem({...item, itemType: e.target.value})}
            className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
            required 
          />
          <textarea 
            placeholder="Detailed Description" 
            value={item.description}
            onChange={(e) => setItem({...item, description: e.target.value})}
            className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
            rows={2}
          />
          <input 
            type="number" 
            placeholder="Quantity" 
            value={item.quantity}
            onChange={(e) => setItem({...item, quantity: parseInt(e.target.value)})}
            className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
            min="1" 
            required 
          />
          <div className="grid grid-cols-3 gap-4">
            <input 
              type="number" 
              placeholder="Length (cm)" 
              value={item.lengthCm || ''}
              onChange={(e) => setItem({...item, lengthCm: e.target.value ? parseFloat(e.target.value) : undefined})}
              className="px-4 py-3 border border-neutral-200 rounded-sm" 
            />
            <input 
              type="number" 
              placeholder="Width (cm)" 
              value={item.widthCm || ''}
              onChange={(e) => setItem({...item, widthCm: e.target.value ? parseFloat(e.target.value) : undefined})}
              className="px-4 py-3 border border-neutral-200 rounded-sm" 
            />
            <input 
              type="number" 
              placeholder="Height (cm)" 
              value={item.heightCm || ''}
              onChange={(e) => setItem({...item, heightCm: e.target.value ? parseFloat(e.target.value) : undefined})}
              className="px-4 py-3 border border-neutral-200 rounded-sm" 
            />
          </div>
          <input 
            type="number" 
            placeholder="Weight (kg)" 
            value={item.weightKg || ''}
            onChange={(e) => setItem({...item, weightKg: e.target.value ? parseFloat(e.target.value) : undefined})}
            className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
            step="0.1" 
          />
        </div>

        <div className="flex space-x-4">
          <button type="button" onClick={() => { setStep(1); navigate('/book'); }} className="flex-1 py-4 border-2 border-neutral-200 text-neutral-900 rounded-base font-semibold hover:bg-neutral-50 transition-colors">
            Back
          </button>
          <button type="submit" className="flex-1 py-4 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform flex items-center justify-center space-x-2">
            <span>Continue</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}

// Step 3: Service Options
function Step3Options({ setStep, bookingData, setBookingData }: any) {
  const navigate = useNavigate();
  const [options, setOptions] = useState({
    scheduledDate: '',
    timeSlot: 'am',
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingData({ ...bookingData, ...options });
    setStep(4);
    navigate('/book/step-4');
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">Service Options</h2>
      <form onSubmit={handleNext} className="space-y-6">
        <div>
          <label className="block font-medium text-neutral-900 mb-2">Delivery Date</label>
          <input 
            type="date" 
            value={options.scheduledDate}
            onChange={(e) => setOptions({...options, scheduledDate: e.target.value})}
            className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
            required 
            min={new Date().toISOString().split('T')[0]}
          />
        </div>

        <div>
          <label className="block font-medium text-neutral-900 mb-2">Time Slot</label>
          <select 
            value={options.timeSlot}
            onChange={(e) => setOptions({...options, timeSlot: e.target.value})}
            className="w-full px-4 py-3 border border-neutral-200 rounded-sm" 
            required
          >
            <option value="am">Morning (08:00-12:00)</option>
            <option value="pm">Afternoon (12:00-16:00)</option>
            <option value="evening">Evening (16:00-20:00)</option>
          </select>
        </div>

        <div className="flex space-x-4">
          <button type="button" onClick={() => { setStep(2); navigate('/book/step-2'); }} className="flex-1 py-4 border-2 border-neutral-200 text-neutral-900 rounded-base font-semibold hover:bg-neutral-50 transition-colors">
            Back
          </button>
          <button type="submit" className="flex-1 py-4 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform flex items-center justify-center space-x-2">
            <span>Continue to Payment</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}

// Step 4: Payment
function Step4Payment({ setStep, bookingData, quoteData }: any) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleComplete = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Create booking in database
      const bookingPayload = {
        pickupPostcode: bookingData.pickupPostcode,
        pickupAddress: bookingData.pickupAddress,
        pickupName: bookingData.pickupName,
        pickupPhone: bookingData.pickupPhone,
        pickupEmail: bookingData.pickupEmail,
        pickupNotes: bookingData.pickupNotes || '',
        deliveryPostcode: bookingData.deliveryPostcode,
        deliveryAddress: bookingData.deliveryAddress,
        deliveryName: bookingData.deliveryName,
        deliveryPhone: bookingData.deliveryPhone,
        deliveryEmail: bookingData.deliveryEmail || '',
        deliveryNotes: bookingData.deliveryNotes || '',
        scheduledDate: bookingData.scheduledDate,
        timeSlot: bookingData.timeSlot,
        distanceMiles: quoteData.distanceMiles,
        crewType: 'one_man',
        basePricePence: quoteData.basePrice,
        addOnsPricePence: quoteData.addOnsPrice || 0,
        totalPriceExVatPence: quoteData.priceExVat,
        vatAmountPence: quoteData.vatAmount,
        totalPriceIncVatPence: quoteData.priceIncVat,
        status: 'booked',
        items: bookingData.items || [],
      };

      const { data, error: bookingError } = await supabase.functions.invoke('create-booking', {
        body: bookingPayload,
      });

      if (bookingError) throw bookingError;

      const booking = data?.data?.booking || data?.booking;
      const bookingReference = data?.data?.bookingReference || data?.bookingReference;

      // Navigate to confirmation
      navigate('/', { 
        state: { 
          bookingSuccess: true,
          bookingReference,
          booking 
        }
      });

    } catch (err: any) {
      console.error('Booking creation error:', err);
      setError(err.message || 'Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-neutral-900 mb-6">Payment</h2>
      
      <div className="bg-gradient-to-br from-gradient-pickup/10 to-gradient-delivery/10 rounded-lg p-6 mb-6 border-2 border-gradient-pickup">
        <div className="space-y-3 mb-4">
          <h3 className="font-semibold text-neutral-900">Booking Summary</h3>
          <div className="text-sm space-y-1">
            <p><span className="text-neutral-600">From:</span> {bookingData.pickupPostcode}</p>
            <p><span className="text-neutral-600">To:</span> {bookingData.deliveryPostcode}</p>
            <p><span className="text-neutral-600">Date:</span> {bookingData.scheduledDate}</p>
            <p><span className="text-neutral-600">Time:</span> {bookingData.timeSlot?.toUpperCase()}</p>
          </div>
          <div className="border-t pt-3 mt-3">
            <div className="flex justify-between text-lg font-bold">
              <span>Total Amount:</span>
              <span className="text-gradient-pickup">£{(quoteData?.priceIncVat / 100).toFixed(2)}</span>
            </div>
            <p className="text-xs text-neutral-600 mt-1">Includes VAT</p>
          </div>
        </div>

        <p className="text-sm text-neutral-600 bg-white/50 rounded p-3">
          <strong>Demo Mode:</strong> This is a demonstration booking system. In production, Stripe payment integration would process the payment here. Click "Complete Booking" to create your booking.
        </p>
      </div>

      {error && (
        <div className="mb-4 p-4 bg-status-error/10 border border-status-error rounded-sm">
          <p className="text-status-error text-sm">{error}</p>
        </div>
      )}

      <form onSubmit={handleComplete} className="space-y-6">
        <div className="flex space-x-4">
          <button 
            type="button" 
            onClick={() => { setStep(3); navigate('/book/step-3'); }} 
            className="flex-1 py-4 border-2 border-neutral-200 text-neutral-900 rounded-base font-semibold hover:bg-neutral-50 transition-colors"
            disabled={loading}
          >
            Back
          </button>
          <button 
            type="submit" 
            className="flex-1 py-4 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform flex items-center justify-center space-x-2 disabled:opacity-50 disabled:hover:scale-100"
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Creating Booking...</span>
              </>
            ) : (
              <>
                <span>Complete Booking</span>
                <Check className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
