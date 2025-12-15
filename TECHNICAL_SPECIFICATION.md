# DLVRED Courier Platform - Technical Specification

## Project Overview

**DLVRED** is a modern courier booking platform built with React TypeScript, featuring real-time quote calculation, multi-step booking flows, and comprehensive admin management. The platform serves as a full-stack courier service solution with gradient-driven UI design and mobile-first approach.

---

## 🏗️ Architecture & Technology Stack

### Frontend
- **Framework**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 6.4.1
- **Styling**: Tailwind CSS v3.4.16 with custom design system
- **Routing**: React Router DOM v6
- **State Management**: React hooks + sessionStorage for booking persistence
- **UI Components**: Radix UI primitives with custom implementations
- **Icons**: Lucide React (364 icons)
- **Forms**: React Hook Form with Zod validation

### Backend & Services
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Edge Functions**: Supabase Functions (Deno runtime)
- **Payment Processing**: Stripe integration
- **File Storage**: Supabase Storage buckets
- **Real-time**: Supabase real-time subscriptions

### Development Tools
- **Package Manager**: npm (configured for pnpm compatibility)
- **Code Quality**: ESLint 9.15.0, TypeScript ESLint 8.15.0
- **Development Server**: Vite dev server (port 5173)

---

## 📁 Project Structure

```
dlvred-courier/
├── public/
│   ├── dlvred-logo.png
│   └── use.txt
├── src/
│   ├── components/
│   │   ├── ErrorBoundary.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   └── QuoteCalculator.tsx
│   ├── hooks/
│   │   └── use-mobile.tsx
│   ├── lib/
│   │   ├── supabase.ts
│   │   └── utils.ts
│   ├── pages/
│   │   ├── admin/
│   │   │   └── Dashboard.tsx
│   │   ├── BookingFlow.tsx
│   │   ├── HomePage.tsx
│   │   └── QuotePage.tsx
│   ├── App.tsx
│   ├── App.css
│   ├── main.tsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🎨 Design System

### Color Palette
- **Primary Gradient**: Green (#4ade80) to Red (#dc2626)
- **Neutral Scale**: 50-900 for grays
- **Semantic Colors**: Success, Warning, Error, Info
- **Accessibility**: WCAG 2.2 AA compliant (4.8:1 minimum contrast)

### Typography
- **Primary Font**: Inter, system-ui, sans-serif
- **Monospace**: JetBrains Mono for codes
- **Scale**: 12px to 48px responsive scaling
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spacing & Layout
- **4pt Grid System**: 8px base unit
- **Breakpoints**: 480px, 768px, 1024px, 1280px
- **Container Max-width**: 1200px
- **Border Radius**: 8px, 12px, 16px, 9999px

---

## 🚀 Core Features

### 1. Quote Calculator
**Location**: `src/components/QuoteCalculator.tsx`
- **Real-time distance calculation** via Supabase Edge Function
- **Dynamic pricing** based on distance, service type, and crew size
- **Service Types**: 
  - Same-Day (25% surcharge)
  - Next-Day (Standard)
  - White-Glove Service
- **Crew Options**: One-man, Two-man
- **Price Breakdown**: Base price, add-ons, VAT calculation
- **Validation**: UK postcode format with autocomplete

### 2. Booking Flow
**Location**: `src/pages/BookingFlow.tsx`
**4-Step Process**:
1. **Locations**: Pickup/delivery addresses and contacts
2. **Items**: Package details (dimensions, weight, description)
3. **Service Options**: Date, time slot selection
4. **Payment**: Stripe integration (demo mode implemented)

**Features**:
- Progress indicator with gradient visualization
- Form validation and error handling
- Session persistence across steps
- Multi-step navigation with state management

### 3. Admin Dashboard
**Location**: `src/pages/admin/Dashboard.tsx`
- **Real-time statistics**: Today's jobs, revenue, utilization
- **Booking management**: Recent bookings table with status indicators
- **Navigation**: Comprehensive admin menu system
- **Responsive design**: Collapsible sidebar for mobile

### 4. Homepage Marketing
**Location**: `src/pages/HomePage.tsx`
- **Hero section** with integrated quote calculator
- **Service showcase**: 6 service cards with pricing
- **Trust indicators**: Coverage, insurance, pricing transparency
- **Contact integration**: Phone, email, location display
- **Call-to-action flow**: Direct navigation to booking

---

## 🔧 Technical Implementation

### Supabase Integration
**Configuration**: `src/lib/supabase.ts`
```typescript
const supabaseUrl = 'https://nvmvjklvdmliynjqhufc.supabase.co'
const supabaseAnonKey = '[REDACTED]'
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
```

**Edge Functions**:
- `calculate-distance`: Distance calculation between postcodes
- `calculate-quote`: Pricing calculation with business logic
- `create-booking`: Booking creation and confirmation
- `create-payment-intent`: Stripe payment processing
- File upload functions for booking photos and documents

### Database Schema
**Tables**:
- `bookings`: Core booking data with pricing breakdown
- `booking_items`: Package details and specifications
- `profiles`: User account information
- `pricing_config`: Dynamic pricing rules
- `service_types`: Available service configurations
- `capacity_limits`: Fleet and resource management
- `notifications`: System notifications and alerts
- `promo_codes`: Discount and promotion codes

### State Management
**Booking Persistence**:
```typescript
// Session storage for multi-step flow
sessionStorage.setItem('dlvred_quote', JSON.stringify(quote))
sessionStorage.setItem('dlvred_form_data', JSON.stringify(formData))
```

**Form State**: React useState with TypeScript interfaces
**Error Handling**: Comprehensive try-catch with user feedback

---

## 🔐 Security & Authentication

### Client-Side Security
- **API Keys**: Supabase anon key exposed (acceptable for client-side)
- **Input Validation**: Zod schemas for form validation
- **XSS Protection**: React's built-in sanitization
- **CSRF**: Handled by Supabase

### Backend Security
- **Row Level Security**: Supabase RLS policies
- **Authentication**: Supabase Auth integration
- **API Security**: Edge function authentication
- **Payment Security**: Stripe secure payment processing

---

## 📱 Responsive Design

### Mobile-First Approach
- **Base Breakpoint**: 320px minimum width
- **Touch Targets**: Minimum 48×48px for interactive elements
- **Navigation**: Hamburger menu with slide-out drawer
- **Forms**: Optimized for mobile input and validation

### Responsive Patterns
- **Grid System**: 1-column mobile, 2-3 columns tablet/desktop
- **Typography**: Responsive scaling with clamp()
- **Images**: Responsive with aspect-ratio preservation
- **Navigation**: Collapsible on mobile, expanded on desktop

---

## ⚡ Performance Optimization

### Frontend Performance
- **Code Splitting**: React.lazy() for route-based splitting
- **Bundle Optimization**: Vite's built-in optimization
- **Image Optimization**: WebP format with fallbacks
- **Caching**: Service worker implementation ready

### Backend Performance
- **Database Indexing**: Optimized queries with proper indexes
- **Edge Computing**: Supabase Edge Functions for global performance
- **CDN**: Supabase CDN for static assets
- **Connection Pooling**: Supabase connection management

---

## 🧪 Testing Strategy

### Current Implementation
- **Error Boundaries**: React Error Boundary for graceful failures
- **Form Validation**: Client-side validation with user feedback
- **Loading States**: Comprehensive loading indicators

### Recommended Testing
- **Unit Tests**: Jest + React Testing Library
- **Integration Tests**: Cypress for user flows
- **E2E Tests**: Playwright for full user journeys
- **Performance Tests**: Lighthouse CI integration

---

## 🚀 Deployment Architecture

### Development Environment
- **Local Development**: Vite dev server (http://localhost:5173)
- **Hot Reload**: Automatic code reloading on changes
- **Environment Variables**: .env files for configuration

### Production Deployment
- **Frontend**: Static hosting (Vercel, Netlify, or similar)
- **Backend**: Supabase cloud hosting
- **CDN**: Global content delivery
- **Domain**: Custom domain with SSL

### Environment Configuration
```typescript
// Production considerations
- Environment-specific Supabase URLs
- API rate limiting
- Error monitoring (Sentry)
- Analytics tracking (Google Analytics)
```

---

## 📊 Analytics & Monitoring

### Business Metrics
- **Quote Conversions**: Quote to booking conversion rates
- **Revenue Tracking**: Daily/monthly revenue reporting
- **Service Performance**: Success rates by service type
- **Customer Satisfaction**: Post-delivery feedback

### Technical Monitoring
- **Performance Metrics**: Core Web Vitals monitoring
- **Error Tracking**: Client-side error logging
- **API Monitoring**: Supabase function performance
- **User Experience**: Real User Monitoring (RUM)

---

## 🔄 Integration Points

### Third-Party Services
- **Stripe**: Payment processing and subscription management
- **Google Maps**: Address validation and route optimization
- **Postcodes.io**: UK postcode validation and geocoding
- **Twilio**: SMS notifications (future implementation)

### API Integrations
- **Webhook Support**: Stripe webhooks for payment confirmation
- **Real-time Updates**: WebSocket connections for live tracking
- **File Uploads**: Photo and document upload functionality
- **Email Notifications**: Booking confirmations and updates

---

## 📈 Scalability Considerations

### Current Limitations
- **Client-side State**: Limited to session storage
- **Real-time Updates**: Basic implementation
- **Offline Support**: Not implemented
- **Mobile App**: Web-only currently

### Future Enhancements
- **Progressive Web App**: Offline capability and app-like experience
- **Real-time Tracking**: Live GPS tracking for customers
- **Driver Mobile App**: Dedicated iOS/Android driver application
- **Multi-tenant**: Support for multiple courier companies

---

## 🎯 Business Logic

### Pricing Algorithm
**Base Components**:
- Distance calculation (per-mile pricing)
- Service type multipliers (same-day: 1.25x)
- Crew size adjustments (two-man: +50%)
- Add-on services (white-glove, fragile handling)

**Dynamic Pricing**:
- Demand-based pricing (peak hours)
- Distance brackets (scaling rates)
- Bulk discount structures
- Promotional pricing support

### Service Types
1. **Same-Day Delivery**: 25% surcharge, time-critical
2. **Next-Day Delivery**: Standard service, competitive rates
3. **White-Glove Service**: Premium placement and assembly
4. **Two-Man Crew**: Professional team for heavy items
5. **Bulky & Fragile**: Specialized handling protocols
6. **Trade Services**: B2B multi-drop solutions

---

## 🛠️ Development Workflow

### Current Setup
- **Development Server**: `npm run dev` (Vite)
- **Build Process**: `npm run build` (TypeScript + Vite)
- **Code Quality**: ESLint configuration
- **Type Safety**: Full TypeScript coverage

### Recommended Workflow
1. **Feature Branches**: Git workflow for feature development
2. **Code Review**: Pull request review process
3. **Testing Pipeline**: Automated testing on PR
4. **Staging Environment**: Pre-production testing
5. **Deployment Pipeline**: Automated deployment to production

---

## 📋 Maintenance & Support

### Regular Maintenance
- **Dependency Updates**: Monthly security and feature updates
- **Performance Monitoring**: Weekly performance reviews
- **Security Audits**: Quarterly security assessments
- **User Feedback**: Monthly feature request reviews

### Technical Debt
- **Component Refactoring**: Modularize large components
- **State Management**: Consider Context API or Redux for complex state
- **Error Handling**: Implement comprehensive error boundaries
- **Documentation**: Maintain up-to-date API documentation

---

This technical specification provides a comprehensive overview of the DLVRED courier booking platform, covering architecture, implementation details, and future considerations for a production-ready courier service application.