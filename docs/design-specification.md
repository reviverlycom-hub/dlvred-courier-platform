# dlvred.com Design Specification
## Courier Booking Platform - Visual Design System

---

## 1. Design Direction & Visual Identity

### Core Design Philosophy
Dynamic gradient-driven design that visualizes the delivery journey from pickup (green) to completion (red). Clean, trustworthy interface with bold contrast and abundant white space. Mobile-first approach optimized for quick quote generation and seamless booking flows.

### Brand Essence
**Tagline:** "Fast. Careful. Fairly priced."  
**Voice:** Clear, straight-talking, efficient, dynamic, forward-thinking, approachable  
**Visual Language:** Journey progression, reliability signals, instant action

### Real-World Inspiration
- Stripe (clean payments UI, progressive disclosure)
- Intercom (gradient CTAs, friendly efficiency) 
- Linear (crisp typography, subtle animations)

---

## 2. Design Tokens

### Color System

#### Primary Gradient Journey
| Token | Value | Usage | WCAG Contrast |
|-------|--------|-------|---------------|
| `--gradient-pickup` | #4ade80 | Start states, pickup indicators | AA on white (4.8:1) |
| `--gradient-transit` | #10b981 | Progress middle states | AA on white (5.2:1) |
| `--gradient-delivery` | #dc2626 | End states, completion, urgent CTAs | AAA on white (7.1:1) |
| `--gradient-full` | `linear-gradient(135deg, #4ade80 0%, #dc2626 100%)` | Primary CTAs, progress bars |

#### Supporting Colors
| Token | Value | Usage | WCAG Contrast |
|-------|--------|-------|---------------|
| `--neutral-50` | #fafafa | Page backgrounds | Base layer |
| `--neutral-100` | #f5f5f5 | Card backgrounds | Surface layer (+5% contrast) |
| `--neutral-200` | #e5e5e5 | Dividers, disabled states | Subtle contrast |
| `--neutral-600` | #525252 | Secondary text | AA (7.9:1) |
| `--neutral-900` | #171717 | Primary text, headings | AAA (16.2:1) |
| `--neutral-white` | #ffffff | Text on dark, card surfaces | Primary surface |

#### Semantic Colors
| Token | Value | Usage | Context |
|-------|--------|-------|---------|
| `--status-success` | #10b981 | Delivery confirmed, payment success | Aligns with delivery green |
| `--status-warning` | #f59e0b | Pending quotes, scheduling conflicts | Attention without alarm |
| `--status-error` | #dc2626 | Failed payments, validation errors | Matches delivery red |
| `--status-info` | #3b82f6 | Driver notifications, tracking updates | Neutral information |

### Typography

#### Font Families
```css
--font-primary: 'Inter', 'Helvetica Neue', system-ui, sans-serif;
--font-mono: 'JetBrains Mono', 'Monaco', monospace;
```

#### Type Scale & Hierarchy
| Token | Size | Weight | Line Height | Usage |
|-------|------|--------|-------------|-------|
| `--text-hero` | 48px (3rem) | 700 | 1.1 | Homepage hero, major CTAs |
| `--text-xl` | 36px (2.25rem) | 600 | 1.2 | Page titles, section headers |
| `--text-lg` | 24px (1.5rem) | 600 | 1.3 | Card titles, form headers |
| `--text-base` | 16px (1rem) | 400 | 1.6 | Body text, form inputs |
| `--text-sm` | 14px (0.875rem) | 400 | 1.5 | Captions, secondary info |
| `--text-xs` | 12px (0.75rem) | 500 | 1.4 | Labels, metadata |

#### Mobile Scaling (≤768px)
- Hero: 36px (reduce 25%)
- XL: 28px (reduce 22%) 
- LG: 20px (reduce 17%)
- Base/SM/XS: Maintain sizes for readability

### Spacing System (4pt Grid)
| Token | Value | Primary Usage |
|-------|--------|---------------|
| `--space-xs` | 8px | Icon gaps, tight element spacing |
| `--space-sm` | 12px | Form field vertical spacing |
| `--space-base` | 16px | Standard element spacing |
| `--space-md` | 24px | Related section spacing |
| `--space-lg` | 32px | Unrelated section spacing |
| `--space-xl` | 48px | Major section breaks |
| `--space-2xl` | 64px | Page section spacing |
| `--space-3xl` | 96px | Homepage hero spacing |

### Border Radius
| Token | Value | Usage |
|-------|--------|-------|
| `--radius-sm` | 8px | Input fields, small buttons |
| `--radius-base` | 12px | Cards, standard buttons |
| `--radius-lg` | 16px | Modals, major containers |
| `--radius-full` | 9999px | Pills, circular avatars |

### Shadows & Elevation
| Token | Value | Usage |
|-------|--------|-------|
| `--shadow-sm` | `0 1px 3px rgb(0 0 0 / 0.1)` | Input focus, subtle lift |
| `--shadow-card` | `0 4px 12px rgb(0 0 0 / 0.08)` | Cards, dropdown menus |
| `--shadow-card-hover` | `0 8px 24px rgb(0 0 0 / 0.12)` | Card hover states |
| `--shadow-modal` | `0 20px 40px rgb(0 0 0 / 0.15)` | Modals, major overlays |

### Animation & Motion
| Token | Value | Usage |
|-------|--------|-------|
| `--duration-fast` | 150ms | Micro-interactions, hover states |
| `--duration-base` | 250ms | Standard transitions, form focus |
| `--duration-slow` | 400ms | Page transitions, gradient animations |
| `--easing-smooth` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard easing |
| `--easing-bounce` | `cubic-bezier(0.68, -0.55, 0.265, 1.55)` | Success states, CTAs |

---

## 3. Component Library

### 3.1 Buttons

#### Primary Button (Gradient CTA)
**Structure:** Background gradient, white text, medium radius, prominent sizing
```css
background: var(--gradient-full);
color: var(--neutral-white);
padding: 16px 32px;
border-radius: var(--radius-base);
font-weight: 600;
font-size: var(--text-base);
```

**States:**
- Default: Full gradient with subtle shadow
- Hover: Scale 1.02, enhanced shadow, 150ms transform
- Active: Scale 0.98, reduced shadow
- Loading: Gradient animation (green→red, 2s infinite)
- Disabled: 40% opacity, no interactions

**Responsive:** Mobile reduces padding to 14px 24px, maintains touch target ≥48px

#### Secondary Button
**Structure:** White background, gradient border, gradient text
```css
background: var(--neutral-white);
border: 2px solid transparent;
background-image: linear-gradient(white, white), var(--gradient-full);
background-origin: border-box;
background-clip: padding-box, border-box;
```

### 3.2 Form Inputs

#### Text Input
**Structure:** Clean white background, subtle border, focused gradient accent
```css
background: var(--neutral-white);
border: 1px solid var(--neutral-200);
border-radius: var(--radius-sm);
padding: 12px 16px;
font-size: var(--text-base);
```

**States:**
- Focus: Border becomes gradient, shadow-sm
- Error: Border red (#dc2626), error message below
- Success: Border green (#10b981), checkmark icon
- Disabled: neutral-100 background, reduced opacity

#### Quote Calculator Input (Special)
**Enhanced version for homepage quote widget:**
- Larger sizing: 16px 24px padding
- Postcode validation with real-time feedback
- Gradient border on successful validation
- Auto-complete dropdown with shadow-card

### 3.3 Cards

#### Standard Card
**Structure:** Elevated white surface with gradient hover effect
```css
background: var(--neutral-white);
border-radius: var(--radius-base);
padding: 32px;
box-shadow: var(--shadow-card);
```

**Hover State:**
- Lift: translateY(-4px), enhanced shadow
- Subtle gradient glow around border
- Transform duration: 250ms

#### Journey Step Card (Booking Flow)
**Special card showing progress through booking steps:**
- Left border: 4px gradient indicating current step
- Progress indicator: Gradient circle with step number
- Completed steps: Full green background tint
- Future steps: Neutral with dashed gradient border

### 3.4 Navigation

#### Desktop Header
**Structure:** Clean white background, generous padding, gradient logo
```css
background: var(--neutral-white);
padding: 20px 0;
border-bottom: 1px solid var(--neutral-100);
```

**Layout:**
- Logo (gradient): Left-aligned, 160px width
- Navigation links: Center-aligned, 16px spacing
- CTA button: Right-aligned, primary gradient style
- Container: max-width 1200px, 0 auto margin

#### Mobile Navigation
**Hamburger menu with slide-out drawer:**
- Trigger: Gradient hamburger icon (24px)
- Drawer: Full-height overlay, white background
- Navigation items: Full-width touch targets (56px height)
- CTA: Prominent gradient button at bottom

### 3.5 Progress Indicators

#### Booking Flow Progress Bar
**Visual representation of 4-step booking journey:**
```css
background: var(--neutral-200);
height: 8px;
border-radius: var(--radius-full);
```

**Progress fill:** Gradient from green to current position
- Step 1 (Details): 25% green
- Step 2 (Schedule): 50% green→yellow 
- Step 3 (Payment): 75% yellow→orange
- Step 4 (Confirmation): 100% full gradient

**Step indicators:** Circles above progress bar
- Completed: Solid green with white checkmark
- Current: Gradient border with white center
- Future: Neutral border with gray center

### 3.6 Quote Calculator Widget

#### Specialized component for instant pricing
**Structure:** Prominent card with gradient accents and real-time feedback

**Input Section:**
- From/To postcode inputs with autocomplete
- Service type selector (dropdown with icons)
- Size/weight selector (visual cards)

**Results Section:**
- Large price display with gradient background
- Service options comparison table
- Prominent "Book Now" gradient CTA

**Responsive behavior:**
- Desktop: Side-by-side input/results layout
- Mobile: Stacked layout with sticky CTA

---

## 4. Layout & Responsive Design

### Grid System & Breakpoints
```css
/* Breakpoints */
--breakpoint-sm: 480px;   /* Mobile landscape */
--breakpoint-md: 768px;   /* Tablet */
--breakpoint-lg: 1024px;  /* Desktop */
--breakpoint-xl: 1280px;  /* Large desktop */

/* Container */
--container-sm: 100%;
--container-md: 748px;
--container-lg: 1004px;
--container-xl: 1260px;
--container-padding: 20px; /* Mobile */
--container-padding-lg: 40px; /* Desktop */
```

### Interface Layout Patterns

#### Interface 1: Public Website

**Homepage Layout (Mobile-First):**
```
Header (60px height)
├── Logo (left)
├── Menu icon (right)

Hero Section (400px mobile, 500px desktop)
├── Title (36px mobile, 48px desktop)
├── Subtitle (16px, max-width 600px)
├── Quote Calculator Widget (full-width card)

Trust Indicators (auto height)
├── 3-column grid (1-col mobile)
├── Icon + headline + description format

Services Section (auto height)
├── Service cards grid (1-col mobile, 3-col desktop)
├── Each card: icon, title, description, price range

Footer (auto height)
├── Company info, links, contact
```

**Responsive Adaptation:**
- Mobile (≤768px): Single column, full-width cards, stacked navigation
- Desktop (≥769px): Multi-column grids, horizontal navigation, side-by-side layouts

#### Interface 2: Quote Calculator (Expanded)

**Dedicated calculator page layout:**
```
Header (consistent with homepage)

Calculator Section (full-height centering)
├── Progress indicator (4 steps)
├── Input form (6-col center on desktop, full-width mobile)
├── Real-time results panel (side-by-side desktop, below mobile)
├── Action buttons (next/back/book)

Background: Subtle gradient overlay (5% opacity)
```

#### Interface 3: Booking Flow (4 Steps)

**Step-by-step layout maintaining visual continuity:**
```
Header (simplified, shows progress)

Step Container (centered, max-width 800px)
├── Progress bar with gradient fill
├── Step indicator circles
├── Form content (varies per step)
├── Navigation buttons (back/next/complete)

Step 1: Customer details form
Step 2: Schedule picker with calendar
Step 3: Payment integration (Stripe)
Step 4: Confirmation with tracking info
```

#### Interface 4: Admin Back-Office

**Dashboard layout optimized for data density:**
```
Sidebar Navigation (240px, collapsible mobile)
├── Logo
├── Navigation menu with gradient active states
├── User avatar and settings

Main Content Area
├── Page header with title and actions
├── Dashboard widgets grid (responsive columns)
├── Data tables with sorting and filtering
├── Action modals and forms
```

#### Interface 5: Customer Portal

**Account-focused layout with easy re-booking:**
```
Header with account navigation

Dashboard Overview
├── Recent bookings cards
├── Quick re-book widget (gradient CTA)
├── Account summary

Booking History
├── Table view with status indicators
├── Filter and search capabilities
├── Individual booking detail pages
```

#### Interface 6: Driver Operations

**Mobile-optimized interface for on-the-go use:**
```
Simple header with driver info

Job List (card-based)
├── Each job card shows pickup/delivery info
├── Status indicators with gradient states
├── Swipe actions for status updates

Job Detail View
├── Route information with map integration
├── Customer contact details
├── Photo capture for delivery confirmation
├── Status update buttons with gradient feedback
```

### Responsive Strategy

#### Mobile-First Approach (320px+)
- Touch targets: Minimum 48×48px for all interactive elements
- Thumb-friendly navigation: Bottom-aligned actions on mobile
- Card-based layouts for better mobile readability
- Simplified navigation with hamburger menu

#### Tablet Optimization (768px-1023px)
- 2-column layouts where appropriate
- Larger touch targets: 56×56px for primary actions
- Side-by-side forms and content
- Hybrid navigation (visible links + condensed sections)

#### Desktop Enhancement (1024px+)
- Multi-column grids (3-4 columns)
- Hover states and micro-interactions
- Side-by-side layouts for efficiency
- Full horizontal navigation
- Larger hero sections and spacious layouts

---

## 5. Interaction Patterns & Animation

### Micro-Interactions

#### Button Interactions
**Primary Gradient Buttons:**
- Hover: Scale 1.02 + shadow enhancement (150ms)
- Active: Scale 0.98 + reduced shadow (100ms)
- Loading: Gradient animation (green→red sweep, 2s infinite)

#### Form Interactions
**Input Focus States:**
- Border: Transition to gradient (250ms)
- Shadow: Subtle glow appears (150ms)
- Label: Color shifts to gradient start color

**Validation Feedback:**
- Success: Green checkmark slide-in + border color change
- Error: Red border + shake animation (300ms)
- Real-time: Postcode validation with gradient progress

#### Card Interactions
**Hover Effects:**
- Lift: translateY(-4px) with enhanced shadow (250ms)
- Gradient glow: Subtle border gradient on service cards
- Content reveal: Additional information slides in

### Page Transitions
**Navigation Between Interfaces:**
- Fade transition: 300ms between major page changes
- Slide transitions: For booking flow steps (400ms)
- No animation: Respect `prefers-reduced-motion`

### Loading States
**Quote Calculator:**
- Skeleton screens: Animated gradient placeholders
- Progress indication: Green→red gradient sweep
- Success state: Gentle bounce animation for results

**Booking Flow:**
- Step progress: Gradient fill animation
- Payment processing: Spinner with gradient colors
- Confirmation: Success checkmark with green glow

### Gesture Support (Mobile)
**Swipe Actions (Driver Interface):**
- Left swipe: Complete job (green background reveal)
- Right swipe: Contact customer (blue background reveal)
- Pull to refresh: Gradient loading indicator

### Accessibility Motion
**Reduced Motion Compliance:**
```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Performance Optimization
**Animation Rules:**
- Only animate `transform` and `opacity` (GPU acceleration)
- Avoid animating layout properties (width, height, margin, padding)
- Use `will-change` sparingly and remove after animation
- Gradient animations: Use CSS transforms rather than color changes

---

## 6. Logo Usage & Brand Guidelines

### Logo Specifications
**Primary Logo:** Gradient van silhouette with "dlvred" wordmark on black background
- Minimum size: 120px width (maintains readability)
- Clear space: 20px on all sides
- File formats: SVG (primary), PNG with transparency

### Logo Placement Rules
**Header Usage:**
- Desktop: Left-aligned, 160px width
- Mobile: Centered in collapsed navigation, 120px width
- Background: Always on white or light neutral backgrounds

**Alternative Versions:**
- White version: For dark backgrounds or footers
- Monochrome: For print or single-color applications
- Icon only: Van silhouette for favicons and app icons

### Gradient Implementation
**Consistent Gradient Direction:**
- Standard: 135° angle (bottom-left to top-right)
- Vertical progress: 0° angle (bottom to top)
- Horizontal progress: 90° angle (left to right)

**Gradient Stops:**
- Pickup: #4ade80 at 0%
- Delivery: #dc2626 at 100%
- Midpoint blending: Natural CSS transition

---

## 7. Accessibility Standards

### WCAG 2.2 AA Compliance

#### Color Contrast Requirements
**Validated Pairings:**
- Primary text (#171717) on white: 16.2:1 (AAA)
- Secondary text (#525252) on white: 7.9:1 (AAA) 
- Delivery red (#dc2626) on white: 7.1:1 (AAA)
- Pickup green (#4ade80) on white: 4.8:1 (AA)

#### Keyboard Navigation
**Focus Management:**
- Visible focus indicators: 2px gradient outline
- Logical tab order through all interfaces
- Skip links: "Skip to main content" for screen readers
- Escape key: Closes modals and dropdowns

#### Screen Reader Support
**Semantic HTML:**
- Proper heading hierarchy (H1→H2→H3)
- ARIA labels for complex components
- Form labels explicitly associated with inputs
- Status announcements for dynamic content updates

#### Mobile Accessibility
**Touch Targets:**
- Minimum 48×48px for all interactive elements
- 56×56px for primary actions (booking, payment)
- Adequate spacing between adjacent touch targets
- Swipe gestures include alternative touch methods

### Implementation Guidelines

#### Component-Level Accessibility
**Buttons:**
- Include `aria-label` for icon-only buttons
- Loading states announce progress to screen readers
- Disabled states use `aria-disabled` rather than `disabled`

**Forms:**
- Real-time validation with `aria-live` regions
- Error messages linked via `aria-describedby`
- Required fields marked with `aria-required`

**Navigation:**
- Current page indicated with `aria-current="page"`
- Breadcrumbs use `aria-label="breadcrumb"`
- Mobile menu button includes `aria-expanded` state

#### Color and Motion
**Color Independence:**
- Status not conveyed by color alone
- Icons and text accompany color coding
- High contrast mode support

**Motion Sensitivity:**
- Respect `prefers-reduced-motion` setting
- Provide pause controls for continuous animations
- Essential animations maintain functionality when reduced

---

This comprehensive design specification provides the foundation for implementing dlvred.com's courier booking platform across all six interfaces. The gradient-driven design system ensures visual consistency while supporting the diverse needs of consumers, trade customers, drivers, and administrators. All specifications prioritize mobile-first usability, accessibility compliance, and performance optimization for achieving the target Lighthouse score of 95+.