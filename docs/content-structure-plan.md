# Content Structure Plan - dlvred.com Courier Platform

## 1. Material Inventory

**Content Files:**
- User requirements document (289 lines, comprehensive feature specification)

**Key Content Themes:**
- Instant quote calculator with postcode-to-postcode pricing
- 4-step booking flow with payment integration
- Service offerings (Same-Day, Next-Day, Two-Man, White-Glove, Trade, etc.)
- Trust indicators (UK-wide, Fully insured, Real-time tracking, Fixed pricing)
- Admin pricing management and scheduling tools
- Customer portal for booking management
- Driver operations interface

**Brand Assets:**
- Logo: Green-to-red gradient van silhouette on black background
- Gradient represents journey progression (pickup → delivery)
- Typography: Bold modern sans-serif "dlvred" wordmark

**Visual Assets Required:**
- Van/fleet photography (LWB Mercedes Sprinter)
- Crew photography (one-man and two-man options)
- Delivery items imagery (envelopes to sofas range)
- Trust badges (insurance certificates, accreditations)
- UK coverage map visualization
- Signature/delivery capture examples

## 2. Website Structure

**Type:** MPA (Multi-Page Application)

**Reasoning:** 
- 6+ distinct user interfaces with different purposes
- Multiple user personas (consumers, trade customers, drivers, admin)
- Content volume >3000 words across features
- Complex functionality requiring dedicated pages
- SEO requirements for service pages and city routes
- Different authentication levels (public, customer, driver, admin)

## 3. Interface Breakdown

---

### Interface 1: PUBLIC WEBSITE (`/`)

**Purpose:** Instant quote generation, service discovery, trust building, lead capture

**Page 1.1: Home (`/`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Navigation | Fixed Header + Mobile Menu | - | Logo, navigation links (Services, Coverage, About, Contact) | Logo with gradient |
| Hero | Hero Pattern (500-600px) | Requirements L273-276 | H1: "Couriered properly." + Subheading + Instant Quote CTA | Van photography |
| Trust Strip | 4-Column Info Bar | Requirements L34 | UK-wide • Fully insured • Real-time tracking • Fixed pricing | Trust icons (SVG) |
| Quote Widget | Interactive Calculator (embedded) | Requirements L42-54 | From/To postcodes, Item category, Show price CTA | - |
| Services Grid | 4-Column Card Grid | Requirements L36 | 8 services: Same-Day, Next-Day, Two-Man, White-Glove, Bulky, Trade, Events, eCommerce | Service icons (SVG) |
| Social Proof | 3-Column Testimonial Cards | - | Featured customer reviews with ratings | Customer photos (optional) |
| CTA Section | Centered CTA Block | - | "Get an instant quote" + "Book now" buttons with gradient | - |
| Footer | Multi-Column Footer | Requirements L80 | Services links, Legal links, Contact info, Payment logos | Payment method icons |

**Page 1.2: Get a Quote (`/quote`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Page Header | Page Title (200px) | - | "Get an Instant Quote" + Subheading | - |
| Quote Calculator | Multi-Step Form (centered 8-col) | Requirements L219-237 | From/To postcodes, Item category, Weight/dims, Floors, Speed, Two-man toggle, Add-ons | - |
| Live Price Display | Price Breakdown Card | Requirements L88-98 | Price calculation with line items, VAT display, Total | - |
| Time Slot Preview | Availability Grid | Requirements L127 | AM/PM/Evening windows with availability status | - |
| CTA | Gradient Button (56-64px) | - | "Book this job" → Pre-filled booking form | - |

**Page 1.3: Services Detail Pages (`/services/*`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Service Hero | Service Header Pattern | Requirements L68 | Service name, description, key benefits | Service-specific photo |
| Inclusions/Exclusions | 2-Column Comparison | Requirements L68 | What's included vs. not included | Checkmarks/X icons |
| Use Cases | 3-Column Example Cards | Requirements L68 | Typical scenarios for this service | Scenario illustrations |
| FAQ Accordion | Expandable List | Requirements L68 | Common questions with answers | - |
| SLA Info | Info Card | Requirements L68 | Timing guarantees, conditions | Clock icon |
| CTA | Sticky Bottom CTA | - | "Get a quote for [service]" | - |

**Page 1.4: Coverage & Fleet (`/coverage`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Coverage Map | Full-Width Interactive Map | Requirements L72 | UK coverage areas, service zones | UK map visualization |
| Fleet Details | 2-Column Layout | Requirements L72 | LWB Mercedes Sprinter specs, capacity, features | Vehicle photos |
| Route Examples | City Pair Grid | Requirements L167 | Popular routes (London↔Manchester, etc.) | Route icons |

**Page 1.5: About & Insurance (`/about`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Company Story | Text Block (8-col center) | Requirements L74 | Credentials, experience, values | Team/crew photos |
| Insurance Info | Document Cards | Requirements L74 | Insurance certificate downloads, method statement | Certificate thumbnails |
| Certifications | Badge Grid | Requirements L74 | Accreditations, memberships | Badge images |

**Page 1.6: Contact (`/contact`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Contact Methods | 3-Column Cards | Requirements L76 | Phone, WhatsApp, Email with one-tap actions | Communication icons |
| Contact Form | Smart Form (6-col) | Requirements L144-151 | Name, Email, Phone, Company, Reason selector, Message, File upload | - |
| Auto-Response Info | Info Banner | Requirements L151 | SLA: "We reply within 1 working hour 08:00–18:00" | - |

**Page 1.7: Legal Pages (`/privacy`, `/terms`, `/cookies`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Legal Content | Text Document Pattern | Requirements L80 | Privacy policy, Terms & conditions, Cookie policy | - |

---

### Interface 2: BOOKING FLOW (`/book`)

**Purpose:** Convert quote to confirmed booking with payment

**Page 2.1: Booking Step 1 - Locations (`/book/step-1`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Progress Indicator | 4-Step Progress Bar (gradient) | - | Step 1 of 4 active state | - |
| Pickup Details | Form Section | Requirements L59, L240-242 | Postcode, Address autocomplete, Name, Phone, Email, Parking notes | Location pin icon |
| Delivery Details | Form Section | Requirements L59, L243-244 | Postcode, Address autocomplete, Name, Phone, Email, Access notes | Destination icon |
| Navigation | Dual CTA Buttons | - | "Save & Continue" (gradient) | - |

**Page 2.2: Booking Step 2 - Items (`/book/step-2`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Progress Indicator | 4-Step Progress Bar (gradient) | - | Step 2 of 4 active state | - |
| Items List | Repeatable Item Form | Requirements L60, L245-246 | Type, Quantity, Dimensions, Weight | - |
| Photo Upload | Multi-File Upload | Requirements L135 | Drag-drop photo upload area | Camera icon |
| Item Summary | Summary Card | - | Total items, Total weight | - |
| Navigation | Back + Continue Buttons | - | "Back to Step 1" + "Save & Continue" | - |

**Page 2.3: Booking Step 3 - Service Options (`/book/step-3`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Progress Indicator | 4-Step Progress Bar (gradient) | - | Step 3 of 4 active state | - |
| Crew Selection | Toggle Card (One-man / Two-man) | Requirements L61, L247 | Crew options with price difference preview | Crew icons |
| Time Slot Picker | Slot Grid | Requirements L127, L248 | AM/PM/Evening slots with availability | Clock icon |
| Add-On Services | Checkbox List | Requirements L50 | Waiting time, Stairs, Heavy items, Assembly, Out-of-hours, Congestion | Add-on icons |
| Price Preview | Live Price Card | - | Running total with breakdown | - |
| Navigation | Back + Continue Buttons | - | "Back to Step 2" + "Save & Continue" | - |

**Page 2.4: Booking Step 4 - Payment (`/book/step-4`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Progress Indicator | 4-Step Progress Bar (gradient) | - | Step 4 of 4 active state | - |
| Booking Summary | Summary Card | Requirements L64, L249 | From/To, Items, Service, Time slot | Summary icons |
| Price Breakdown | Line Item List | Requirements L109 | Base fee + Miles + Add-ons + VAT = Total | - |
| Payment Options | Payment Method Selector | Requirements L64 | Deposit / Pay-in-full toggle | - |
| Payment Form | Stripe Embed | Requirements L157 | Card details, Apple Pay, Google Pay buttons | Payment logos |
| Terms Checkbox | Checkbox + Link | Requirements L253 | Accept terms & conditions | - |
| Submit CTA | Large Gradient Button | - | "Confirm & Pay £XXX.XX" | - |

**Page 2.5: Confirmation (`/book/confirmation`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Success Message | Centered Success Card | Requirements L65 | Booking confirmed message, Booking reference | Success checkmark |
| Booking Details | Details Card | - | Full booking summary with reference number | - |
| Next Steps | Numbered List | Requirements L138 | Email sent, SMS sent, 24hr reminder scheduled | - |
| CTA | Secondary Actions | - | "View booking" + "Book another delivery" | - |

---

### Interface 3: ADMIN BACK-OFFICE (`/admin/*`)

**Purpose:** Pricing management, scheduling, booking oversight, operations control

**Page 3.1: Dashboard (`/admin/dashboard`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Key Metrics | 4-Column Metric Cards (gradient accents) | Requirements L257 | Today's jobs, Tomorrow's jobs, Revenue, Utilization % | Metric icons |
| Calendar Preview | Week View Calendar | Requirements L259 | Crew schedule overview with drag-drop zones | - |
| Recent Bookings | Data Table | - | Latest 10 bookings with status badges | - |
| Abandoned Quotes | Alert Card | Requirements L257 | Count of abandoned quotes with action link | Warning icon |
| Quick Actions | Action Button Grid | - | New booking, Edit pricing, View calendar, Export data | Action icons |

**Page 3.2: Pricing Management (`/admin/pricing`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Base Pricing | Form Section | Requirements L188-212 | Min job fee, Base pickup fee, Pence per mile bands | - |
| Two-Man Rates | Form Section | Requirements L197-202 | Day rate, Pro-rata per hour, Rounding settings | - |
| Surcharges | Form Section | Requirements L203-209 | Waiting, Stairs, Heavy item, Out-of-hours, ULEZ fees | - |
| Multipliers | Form Section | Requirements L208-209 | Same-day multiplier, Next-day multiplier | - |
| VAT Settings | Toggle + Input | Requirements L210-211 | VAT enabled toggle, Currency selector | - |
| Preview Calculator | Live Preview Widget | - | Test pricing with sample inputs | - |
| Save Actions | Action Bar | - | "Save changes" + "Reset to defaults" | - |

**Page 3.3: Calendar & Scheduling (`/admin/calendar`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Calendar View | Full Calendar Grid | Requirements L259 | Day/Week/Month views with crew assignments | - |
| Job Cards | Draggable Job Cards | - | Job details with drag-to-reschedule | - |
| Crew Panel | Side Panel | Requirements L269 | Crew list with availability status | - |
| Capacity Indicators | Status Badges | Requirements L129 | Available/Booked/Full status per slot | - |
| Filter Controls | Top Bar Filters | - | Filter by crew, service type, status | - |

**Page 3.4: Bookings Management (`/admin/bookings`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Bookings Table | Sortable Data Table | - | All bookings with search and filters | - |
| Status Filters | Tab Navigation | - | All, Booked, En-route, Delivered, Cancelled | - |
| Booking Detail Modal | Slide-Out Panel | - | Full booking details with edit actions | - |
| Manual Override | Price Edit Form | Requirements L267 | Override price and lock for specific booking | - |
| Export Actions | Export Button | Requirements L260 | CSV/PDF export with date range selector | - |

**Page 3.5: Customers (`/admin/customers`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Customer List | Data Table | - | Customer database with search | - |
| Customer Detail | Detail View | - | Contact info, Booking history, Lifetime value | - |
| Tags | Tag System | Requirements L161 | new-quote, new-booking, trade-lead tags | - |

**Page 3.6: Drivers (`/admin/drivers`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Driver List | Card Grid | Requirements L269 | Driver profiles with role assignment | Driver avatars |
| Schedule Assignment | Drag-Drop Interface | - | Assign drivers to jobs/dates | - |
| Performance Metrics | Stats Cards | - | Deliveries completed, On-time %, Ratings | - |

**Page 3.7: Configuration (`/admin/config`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Service Areas | Map Editor | Requirements L116 | Enable/disable coverage zones | Map visualization |
| Blackout Dates | Calendar Picker | Requirements L122 | Set unavailable dates | - |
| Capacity Limits | Number Inputs | Requirements L129 | Max jobs per day/slot | - |
| Email/SMS Templates | Template Editor | Requirements L263 | Edit notification templates | - |
| Promo Codes | Promo Code Manager | Requirements L265 | Create/edit discount codes | - |

---

### Interface 4: CUSTOMER PORTAL (`/portal/*`)

**Purpose:** Booking management, history, tracking, re-booking

**Page 4.1: Dashboard (`/portal/dashboard`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Active Bookings | Card List | Requirements L79 | Current bookings with status tracking | Status icons |
| Quick Actions | Action Button Grid | - | New booking, View history, Manage addresses | Action icons |
| Recent Invoices | Document List | Requirements L79 | Latest 5 invoices/receipts with download | Document icon |

**Page 4.2: Booking History (`/portal/bookings`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Bookings List | Timeline/Table View | Requirements L79 | All past bookings with filters | - |
| Re-Book Action | Quick Action Button | Requirements L79 | One-click re-book with same details | Repeat icon |
| Invoice Download | Download Links | Requirements L79 | PDF invoice/receipt download | - |

**Page 4.3: Tracking (`/portal/track/:id`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Status Timeline | Vertical Progress Timeline (gradient) | Requirements L139 | Booked → En-route → On-site → Delivered | Progress icons |
| Live Location | Map Embed (optional) | Requirements L139 | Real-time driver location if available | Map visualization |
| Details Card | Info Card | - | Booking reference, Crew, Contact, ETA | - |
| Delivery Proof | Image Gallery | Requirements L141 | Signature capture + Delivery photos | Photo thumbnails |

**Page 4.4: Profile (`/portal/profile`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Personal Info | Form Section | Requirements L79 | Name, Email, Phone with edit capability | - |
| Saved Addresses | Address List | Requirements L79 | Frequently used addresses for quick booking | Location icons |
| Payment Methods | Saved Cards (Stripe) | - | Saved payment methods with manage actions | Card icons |

**Page 4.5: Invoices (`/portal/invoices`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Invoice List | Table/List View | Requirements L79 | All invoices with date, amount, status | - |
| Download Actions | Action Buttons | - | Download PDF, Email invoice | Download icon |
| Print View | Print-Optimized Layout | Requirements L170 | Clean print-friendly invoice format | - |

---

### Interface 5: DRIVER OPERATIONS (`/driver/*`)

**Purpose:** Job management, status updates, delivery capture (mobile-optimized)

**Page 5.1: Job List (`/driver/jobs`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Active Jobs | Large Card List (touch-friendly) | Requirements L141 | Today's assigned jobs with priority order | - |
| Job Card | Touch-Optimized Card (≥48px tap) | Requirements L141 | From/To addresses, Contact details, Notes | - |
| Status Badges | Color-Coded Badges (gradient) | Requirements L141 | Booked (green), En-route (amber), On-site (red) | - |
| Quick Actions | Large Action Buttons | - | "Start route" + "Call customer" (tel: link) | Phone icon |

**Page 5.2: Job Detail (`/driver/job/:id`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Job Summary | Summary Card | Requirements L141 | Full pickup/delivery details, Items, Notes | - |
| Contact Info | Touch-to-Call Cards | Requirements L141 | Pickup/Delivery contacts with tap-to-call/SMS | Contact icons |
| Navigation | Map Integration | Requirements L142 | "Navigate" button → Google Maps/Waze | Navigation icon |
| Access Notes | Alert Cards | Requirements L133 | Parking restrictions, Access codes, Warnings | Warning icon |
| Status Update | Status Buttons | Requirements L139 | Update to: En-route, On-site, Delivered | - |

**Page 5.3: Delivery Capture (`/driver/deliver/:id`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Signature Pad | Touch Signature Canvas | Requirements L141 | Capture customer signature | - |
| Photo Upload | Camera Capture | Requirements L141 | Take delivery proof photos (native camera) | Camera icon |
| Notes Field | Text Area | - | Optional delivery notes or issues | - |
| Complete Button | Large Gradient CTA (≥56px) | - | "Complete delivery" → Update status | Checkmark |

**Page 5.4: History (`/driver/history`)**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|------------------|-------------|-------------------|--------------|
| Completed Jobs | List View | - | Past deliveries with completion time | - |
| Performance Stats | Stat Cards | - | Jobs today, On-time %, Total earnings | - |

---

### Interface 6: SHARED COMPONENTS

**Mobile Sticky Elements (Cross-Site)**

| Component | Pattern | Usage | Visual Asset |
|-----------|---------|-------|--------------|
| Sticky Bottom Bar | Fixed Bottom CTA Bar | Public site: "Get Quote • Book • Call" with gradient buttons | - |
| Sticky Quote Button | Floating Action Button | Appears on scroll with gradient pulse | Quote icon |
| Sticky Header | Fixed Top Nav | Logo + Menu + CTA on all pages | Logo gradient |

---

## 4. Content Analysis

**Information Density:** High
- 289 lines of detailed feature specifications
- 6 distinct user interfaces with different purposes
- Complex calculator logic with 10+ configurable variables
- Multi-step booking flow with validation requirements
- Real-time pricing and availability calculations

**Content Balance:**
- Text: ~2500 words (40%)
- Forms/Inputs: 20+ form interfaces (35%)
- Data/Tables: Admin tables, pricing grids (15%)
- Visual Elements: Photography, maps, icons (10%)

**Content Type:** Mixed (Form-heavy application with supporting content)

**Key Design Challenges:**
- Calculator interface must be instant and intuitive
- Mobile-first forms with complex validation
- Gradient system must enhance (not distract from) functionality
- Multi-persona interfaces require clear visual separation
- Real-time updates and status tracking across interfaces

**Priority Content Flow:**
1. Home → Quote (5 seconds to price)
2. Quote → Booking (2 minutes to completion)
3. Booking → Confirmation (payment success)
4. Portal → Tracking (status visibility)
5. Driver → Delivery Capture (proof collection)
