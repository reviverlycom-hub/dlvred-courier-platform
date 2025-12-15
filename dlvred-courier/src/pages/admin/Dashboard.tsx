import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, Package, Settings, Users, Calendar, DollarSign, TrendingUp, Clock } from 'lucide-react';

export default function AdminDashboard() {
  const [stats] = useState({
    todayJobs: 12,
    tomorrowJobs: 18,
    revenue: 4250,
    utilization: 75,
  });

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Admin Header */}
      <header className="bg-white border-b border-neutral-200">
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
              className="flex items-center space-x-3 px-4 py-3 rounded-lg bg-gradient-journey text-white"
            >
              <Home className="w-5 h-5" />
              <span>Dashboard</span>
            </Link>
            <Link 
              to="/admin/bookings" 
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors"
            >
              <Package className="w-5 h-5" />
              <span>Bookings</span>
            </Link>
            <Link 
              to="/admin/calendar" 
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors"
            >
              <Calendar className="w-5 h-5" />
              <span>Calendar</span>
            </Link>
            <Link 
              to="/admin/pricing" 
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors"
            >
              <DollarSign className="w-5 h-5" />
              <span>Pricing</span>
            </Link>
            <Link 
              to="/admin/drivers" 
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors"
            >
              <Users className="w-5 h-5" />
              <span>Drivers</span>
            </Link>
            <Link 
              to="/admin/settings" 
              className="flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-600 hover:bg-neutral-50 transition-colors"
            >
              <Settings className="w-5 h-5" />
              <span>Settings</span>
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-8">Dashboard</h1>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-600">Today's Jobs</span>
                <Clock className="w-5 h-5 text-gradient-pickup" />
              </div>
              <p className="text-3xl font-bold text-neutral-900">{stats.todayJobs}</p>
              <p className="text-xs text-neutral-600 mt-1">Active deliveries</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-600">Tomorrow's Jobs</span>
                <Calendar className="w-5 h-5 text-gradient-pickup" />
              </div>
              <p className="text-3xl font-bold text-neutral-900">{stats.tomorrowJobs}</p>
              <p className="text-xs text-neutral-600 mt-1">Scheduled</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-600">Today's Revenue</span>
                <DollarSign className="w-5 h-5 text-gradient-pickup" />
              </div>
              <p className="text-3xl font-bold text-neutral-900">£{stats.revenue.toLocaleString()}</p>
              <p className="text-xs text-status-success mt-1">+12% from yesterday</p>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-600">Utilization</span>
                <TrendingUp className="w-5 h-5 text-gradient-pickup" />
              </div>
              <p className="text-3xl font-bold text-neutral-900">{stats.utilization}%</p>
              <p className="text-xs text-neutral-600 mt-1">Fleet capacity</p>
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-lg shadow-card p-6">
            <h2 className="text-xl font-semibold text-neutral-900 mb-4">Recent Bookings</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-200">
                    <th className="text-left py-3 px-4 text-sm font-medium text-neutral-600">Reference</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-neutral-600">From → To</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-neutral-600">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-neutral-600">Status</th>
                    <th className="text-right py-3 px-4 text-sm font-medium text-neutral-600">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { ref: 'DLV001', from: 'SW1A 1AA', to: 'M1 1AE', date: '2025-11-05', status: 'Booked', amount: 125.50 },
                    { ref: 'DLV002', from: 'W1T 3NW', to: 'E1 6AN', date: '2025-11-05', status: 'En Route', amount: 45.00 },
                    { ref: 'DLV003', from: 'SE1 9SG', to: 'N1 9AG', date: '2025-11-06', status: 'Booked', amount: 35.00 },
                  ].map((booking, index) => (
                    <tr key={index} className="border-b border-neutral-100 hover:bg-neutral-50 transition-colors">
                      <td className="py-3 px-4 font-mono text-sm">{booking.ref}</td>
                      <td className="py-3 px-4 text-sm">
                        <span className="text-neutral-900">{booking.from}</span>
                        <span className="text-neutral-400 mx-2">→</span>
                        <span className="text-neutral-900">{booking.to}</span>
                      </td>
                      <td className="py-3 px-4 text-sm text-neutral-600">{booking.date}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                          booking.status === 'Booked' ? 'bg-gradient-pickup/10 text-gradient-pickup' :
                          booking.status === 'En Route' ? 'bg-status-warning/10 text-status-warning' :
                          'bg-neutral-100 text-neutral-600'
                        }`}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-neutral-900">
                        £{booking.amount.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
