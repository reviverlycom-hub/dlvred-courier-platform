import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Home, Package, Check, X, Clock, ArrowLeft, RefreshCw } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Booking {
  id: string;
  booking_reference: string;
  pickup_postcode: string;
  delivery_postcode: string;
  pickup_address: string;
  delivery_address: string;
  scheduled_date: string;
  total_price_inc_vat_pence: number;
  status: 'quote' | 'booked' | 'confirmed' | 'en_route' | 'on_site' | 'delivered' | 'cancelled';
  created_at: string;
  service_type_id?: number;
}

export default function DispatcherDashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    setLoading(true);
    setError('');
    
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .in('status', ['quote', 'booked', 'confirmed'])
        .order('created_at', { ascending: false })
        .limit(50);

      if (error) throw error;
      setBookings(data || []);
    } catch (err: any) {
      console.error('Error loading bookings:', err);
      setError(err.message || 'Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (bookingId: string) => {
    setUpdating(bookingId);
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ 
          status: 'confirmed',
          updated_at: new Date().toISOString()
        })
        .eq('id', bookingId);

      if (error) throw error;

      // Update local state
      setBookings(prev => prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'confirmed' as const }
          : booking
      ));

      // Mock email notification
      console.log('Email sent: Booking confirmed for', bookingId);
      
    } catch (err: any) {
      console.error('Error accepting booking:', err);
      setError(err.message || 'Failed to accept booking');
    } finally {
      setUpdating(null);
    }
  };

  const handleReject = async (bookingId: string) => {
    setUpdating(bookingId);
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ 
          status: 'cancelled',
          updated_at: new Date().toISOString()
        })
        .eq('id', bookingId);

      if (error) throw error;

      // Update local state
      setBookings(prev => prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'cancelled' as const }
          : booking
      ));

      // Mock email notification
      console.log('Email sent: Booking rejected for', bookingId);
      
    } catch (err: any) {
      console.error('Error rejecting booking:', err);
      setError(err.message || 'Failed to reject booking');
    } finally {
      setUpdating(null);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'quote': return 'bg-status-warning/10 text-status-warning';
      case 'booked': return 'bg-gradient-pickup/10 text-gradient-pickup';
      case 'confirmed': return 'bg-status-success/10 text-status-success';
      case 'cancelled': return 'bg-status-error/10 text-status-error';
      default: return 'bg-neutral-100 text-neutral-600';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'quote': return 'Quote';
      case 'booked': return 'Booked';
      case 'confirmed': return 'Confirmed';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  };

  const formatPrice = (pence: number) => {
    return (pence / 100).toFixed(2);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gradient-pickup mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading bookings...</p>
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
            <div className="flex items-center space-x-4">
              <button 
                onClick={loadBookings}
                className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
                title="Refresh bookings"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <Link 
                to="/" 
                className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                Back to Site
              </Link>
            </div>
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
              className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-gradient-journey text-white"
            >
              <Package className="w-5 h-5" />
              <span>Dispatcher</span>
            </Link>
            <Link 
              to="/admin/settings" 
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors"
            >
              <Package className="w-5 h-5" />
              <span>Price Commander</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <Link 
                to="/admin" 
                className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-neutral-900">Dispatcher</h1>
                <p className="text-neutral-600">Manage incoming bookings</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-neutral-600">Total Bookings</p>
              <p className="text-2xl font-bold text-neutral-900">{bookings.length}</p>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-status-error bg-opacity-10 border border-status-error rounded-sm">
              <p className="text-status-error text-sm">{error}</p>
            </div>
          )}

          {/* Bookings List */}
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <div className="bg-white rounded-lg shadow-card p-8 text-center">
                <Package className="w-12 h-12 text-neutral-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">No Bookings</h3>
                <p className="text-neutral-600">No quotes or bookings to manage at the moment.</p>
              </div>
            ) : (
              bookings.map((booking) => (
                <div key={booking.id} className="bg-white rounded-lg shadow-card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-lg font-semibold text-neutral-900">
                          {booking.booking_reference}
                        </h3>
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                          {getStatusText(booking.status)}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <p className="text-neutral-600 mb-1">Pickup</p>
                          <p className="font-medium text-neutral-900">{booking.pickup_postcode}</p>
                          <p className="text-neutral-600 text-xs">{booking.pickup_address}</p>
                        </div>
                        <div>
                          <p className="text-neutral-600 mb-1">Delivery</p>
                          <p className="font-medium text-neutral-900">{booking.delivery_postcode}</p>
                          <p className="text-neutral-600 text-xs">{booking.delivery_address}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-4 text-sm">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4 text-neutral-400" />
                            <span className="text-neutral-600">
                              {booking.scheduled_date ? formatDate(booking.scheduled_date) : 'No date set'}
                            </span>
                          </div>
                          <div className="text-neutral-600">
                            {formatDate(booking.created_at)}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-neutral-900">
                            £{formatPrice(booking.total_price_inc_vat_pence)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  {(booking.status === 'quote' || booking.status === 'booked') && (
                    <div className="flex space-x-3 pt-4 border-t border-neutral-200">
                      <button
                        onClick={() => handleAccept(booking.id)}
                        disabled={updating === booking.id}
                        className="flex-1 py-3 px-4 bg-status-success text-white rounded-base font-semibold hover:scale-105 transition-transform duration-fast disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center space-x-2"
                      >
                        {updating === booking.id ? (
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        ) : (
                          <>
                            <Check className="w-5 h-5" />
                            <span>🟢 ACCEPT</span>
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => handleReject(booking.id)}
                        disabled={updating === booking.id}
                        className="flex-1 py-3 px-4 bg-status-error text-white rounded-base font-semibold hover:scale-105 transition-transform duration-fast disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center space-x-2"
                      >
                        {updating === booking.id ? (
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        ) : (
                          <>
                            <X className="w-5 h-5" />
                            <span>🔴 REJECT</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Status Message */}
                  {booking.status === 'confirmed' && (
                    <div className="mt-4 p-3 bg-status-success bg-opacity-10 border border-status-success rounded-sm">
                      <p className="text-status-success text-sm text-center">
                        ✅ Booking confirmed - Customer notified
                      </p>
                    </div>
                  )}

                  {booking.status === 'cancelled' && (
                    <div className="mt-4 p-3 bg-status-error bg-opacity-10 border border-status-error rounded-sm">
                      <p className="text-status-error text-sm text-center">
                        ❌ Booking cancelled - Customer notified
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
}