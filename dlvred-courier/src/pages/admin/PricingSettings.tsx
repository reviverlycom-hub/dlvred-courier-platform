import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Save, Home, DollarSign, ArrowLeft } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface PricingConfig {
  id: number;
  min_job_fee_pence: number;
  base_pickup_fee_pence: number;
  pence_per_mile: number;
  same_day_multiplier: number;
  white_glove_fee: number;
  updated_at: string;
}

export default function PricingSettings() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [config, setConfig] = useState<PricingConfig | null>(null);

  const [formData, setFormData] = useState({
    min_job_fee_pence: 4000,
    base_pickup_fee_pence: 2500,
    pence_per_mile: 150,
    same_day_multiplier: 1.25,
    white_glove_fee: 5000,
  });

  // Load pricing config on component mount
  useEffect(() => {
    loadPricingConfig();
  }, []);

  const loadPricingConfig = async () => {
    setLoading(true);
    setError('');
    
    try {
      const { data, error } = await supabase
        .from('pricing_config')
        .select('*')
        .single();

      if (error) throw error;

      setConfig(data);
      setFormData({
        min_job_fee_pence: data.min_job_fee_pence,
        base_pickup_fee_pence: data.base_pickup_fee_pence,
        pence_per_mile: data.pence_per_mile,
        same_day_multiplier: data.same_day_multiplier,
        white_glove_fee: data.white_glove_fee || 5000,
      });
    } catch (err: any) {
      console.error('Error loading pricing config:', err);
      setError(err.message || 'Failed to load pricing configuration');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const { error } = await supabase
        .from('pricing_config')
        .update({
          ...formData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', config?.id || 1);

      if (error) throw error;

      setSuccess('Pricing configuration saved successfully!');
      await loadPricingConfig(); // Refresh the data
      
    } catch (err: any) {
      console.error('Error saving pricing config:', err);
      setError(err.message || 'Failed to save pricing configuration');
    } finally {
      setSaving(false);
    }
  };

  const formatPence = (pence: number) => {
    return (pence / 100).toFixed(2);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gradient-pickup mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading pricing configuration...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-50">
        <div className="container mx-auto px-5 lg:px-10">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <Link to="/">
                <img src="/dlvred-logo.png" alt="dlvred" className="h-8 w-auto" />
              </Link>
              <span className="text-neutral-600">Admin Dashboard</span>
            </div>
            <Link 
              to="/" 
              className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Back to Site
            </Link>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-neutral-200 min-h-screen">
          <nav className="p-4 space-y-2">
            <Link 
              to="/admin" 
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors"
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>
            <Link 
              to="/admin/bookings" 
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors"
            >
              <DollarSign className="w-5 h-5" />
              <span>Dispatcher</span>
            </Link>
            <Link 
              to="/admin/settings" 
              className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-gradient-journey text-white"
            >
              <DollarSign className="w-5 h-5" />
              <span>Price Commander</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="flex items-center space-x-4 mb-8">
              <Link 
                to="/admin" 
                className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-neutral-900">Price Commander</h1>
                <p className="text-neutral-600">Adjust your pricing variables</p>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="bg-white rounded-lg shadow-card p-6">
              <div className="space-y-6">
                {/* Base Pickup Fee */}
                <div>
                  <label className="block text-sm font-medium text-neutral-900 mb-2">
                    Base Pickup Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600">£</span>
                    <input
                      type="number"
                      step="0.01"
                      value={formatPence(formData.base_pickup_fee_pence)}
                      onChange={(e) => setFormData({
                        ...formData,
                        base_pickup_fee_pence: Math.round(parseFloat(e.target.value) * 100)
                      })}
                      className="w-full pl-8 pr-4 py-3 border border-neutral-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gradient-pickup focus:border-transparent"
                      required
                    />
                  </div>
                  <p className="text-xs text-neutral-600 mt-1">Minimum charge for any job</p>
                </div>

                {/* Pence Per Mile */}
                <div>
                  <label className="block text-sm font-medium text-neutral-900 mb-2">
                    Pence Per Mile
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600">£</span>
                    <input
                      type="number"
                      step="0.01"
                      value={formatPence(formData.pence_per_mile)}
                      onChange={(e) => setFormData({
                        ...formData,
                        pence_per_mile: Math.round(parseFloat(e.target.value) * 100)
                      })}
                      className="w-full pl-8 pr-4 py-3 border border-neutral-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gradient-pickup focus:border-transparent"
                      required
                    />
                  </div>
                  <p className="text-xs text-neutral-600 mt-1">Cost per mile traveled</p>
                </div>

                {/* Minimum Fare */}
                <div>
                  <label className="block text-sm font-medium text-neutral-900 mb-2">
                    Minimum Fare
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600">£</span>
                    <input
                      type="number"
                      step="0.01"
                      value={formatPence(formData.min_job_fee_pence)}
                      onChange={(e) => setFormData({
                        ...formData,
                        min_job_fee_pence: Math.round(parseFloat(e.target.value) * 100)
                      })}
                      className="w-full pl-8 pr-4 py-3 border border-neutral-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gradient-pickup focus:border-transparent"
                      required
                    />
                  </div>
                  <p className="text-xs text-neutral-600 mt-1">Minimum charge regardless of distance</p>
                </div>

                {/* Same Day Multiplier */}
                <div>
                  <label className="block text-sm font-medium text-neutral-900 mb-2">
                    Same-Day Surcharge Multiplier
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      value={formData.same_day_multiplier}
                      onChange={(e) => setFormData({
                        ...formData,
                        same_day_multiplier: parseFloat(e.target.value)
                      })}
                      className="w-full px-4 py-3 border border-neutral-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gradient-pickup focus:border-transparent"
                      required
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-600">x</span>
                  </div>
                  <p className="text-xs text-neutral-600 mt-1">Multiplier for same-day delivery (1.25 = 25% surcharge)</p>
                </div>

                {/* White Glove Fee */}
                <div>
                  <label className="block text-sm font-medium text-neutral-900 mb-2">
                    White Glove Service Fee
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-600">£</span>
                    <input
                      type="number"
                      step="0.01"
                      value={formatPence(formData.white_glove_fee)}
                      onChange={(e) => setFormData({
                        ...formData,
                        white_glove_fee: Math.round(parseFloat(e.target.value) * 100)
                      })}
                      className="w-full pl-8 pr-4 py-3 border border-neutral-200 rounded-sm focus:outline-none focus:ring-2 focus:ring-gradient-pickup focus:border-transparent"
                      required
                    />
                  </div>
                  <p className="text-xs text-neutral-600 mt-1">Additional fee for white-glove service</p>
                </div>
              </div>

              {/* Status Messages */}
              {error && (
                <div className="mt-6 p-4 bg-status-error bg-opacity-10 border border-status-error rounded-sm">
                  <p className="text-status-error text-sm">{error}</p>
                </div>
              )}

              {success && (
                <div className="mt-6 p-4 bg-status-success bg-opacity-10 border border-status-success rounded-sm">
                  <p className="text-status-success text-sm">{success}</p>
                </div>
              )}

              {/* Save Button */}
              <button
                type="submit"
                disabled={saving}
                className="w-full mt-6 py-4 bg-gradient-journey text-white rounded-base font-semibold hover:scale-105 transition-transform duration-fast disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center space-x-2"
              >
                {saving ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    <span>Save Global Pricing</span>
                  </>
                )}
              </button>
            </form>

            {/* Live Preview */}
            <div className="mt-8 bg-white rounded-lg shadow-card p-6">
              <h3 className="text-lg font-sem900 mb-4ibold text-neutral-">Live Pricing Preview</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="text-center p-4 bg-neutral-50 rounded-lg">
                  <p className="text-neutral-600 mb-1">5 Mile Job</p>
                  <p className="text-2xl font-bold text-neutral-900">
                    £{((formData.base_pickup_fee_pence + (formData.pence_per_mile * 5)) / 100).toFixed(2)}
                  </p>
                </div>
                <div className="text-center p-4 bg-neutral-50 rounded-lg">
                  <p className="text-neutral-600 mb-1">10 Mile Job</p>
                  <p className="text-2xl font-bold text-neutral-900">
                    £{((formData.base_pickup_fee_pence + (formData.pence_per_mile * 10)) / 100).toFixed(2)}
                  </p>
                </div>
                <div className="text-center p-4 bg-neutral-50 rounded-lg">
                  <p className="text-neutral-600 mb-1">Same-Day (5 miles)</p>
                  <p className="text-2xl font-bold text-neutral-900">
                    £{(((formData.base_pickup_fee_pence + (formData.pence_per_mile * 5)) * formData.same_day_multiplier) / 100).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}