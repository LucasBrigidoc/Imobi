# Design Guidelines: White-Label Real Estate Platform

## Design Approach
**Reference-Based Approach** - Drawing inspiration from successful real estate platforms (Zillow, Rightmove) combined with Airbnb's visual-first property showcase strategy. This creates a professional, trust-building experience where property imagery takes center stage while maintaining broker credibility.

## Core Design Principles
- **Property-First Visual Hierarchy**: Images dominate, information supports
- **Trust & Professionalism**: Clean, corporate aesthetic suitable for white-labeling
- **Scan-Friendly Layouts**: Property cards optimized for quick browsing
- **Mobile-First Contact Flow**: Seamless WhatsApp integration for conversions

## Color Palette

**Light Mode**:
- Primary: 220 70% 50% (Professional blue - trustworthy, corporate)
- Background: 0 0% 98% (Soft white - clean canvas for property images)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 220 20% 15%
- Text Secondary: 220 15% 45%
- Border: 220 15% 88%
- Success: 142 70% 45% (For "Available" status)

**Dark Mode**:
- Primary: 220 80% 60%
- Background: 220 18% 10%
- Surface: 220 15% 14%
- Text Primary: 220 15% 95%
- Text Secondary: 220 12% 70%
- Border: 220 12% 25%

**Accent** (use sparingly): 25 95% 53% (Warm orange for WhatsApp CTA buttons)

## Typography

**Font Families**:
- Headings: 'Inter', sans-serif (700, 600, 500 weights)
- Body: 'Inter', sans-serif (400, 500 weights)
- Numeric Data: 'Roboto Mono', monospace (for prices, areas)

**Scale**:
- Hero/Page Titles: text-4xl md:text-5xl font-bold
- Section Headers: text-2xl md:text-3xl font-semibold
- Property Titles: text-xl font-semibold
- Property Details: text-base
- Labels/Metadata: text-sm text-secondary
- Price Display: text-2xl font-bold font-mono

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16, 24
- Card padding: p-6
- Section spacing: py-16 md:py-24
- Grid gaps: gap-6 md:gap-8
- Form fields: space-y-4

**Container Strategy**:
- Max width: max-w-7xl mx-auto px-4 md:px-6
- Property grid: 3 columns on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Admin forms: max-w-3xl for optimal form width

## Component Library

**Public Pages**:

*Hero Section*: Full-width image carousel (h-96 md:h-[600px]) showcasing featured properties with overlaid search bar. Clean, semi-transparent overlay (bg-black/40) with white text.

*Property Cards*:
- Aspect ratio 4:3 image with hover zoom effect
- Price badge (top-right, semi-transparent dark background with blur)
- Key stats (bed, bath, sqm) with icons in horizontal row
- Location with map pin icon
- WhatsApp button (full-width, orange accent, with phone icon)
- Subtle shadow on hover for depth

*Property Detail Page*:
- Large image gallery (masonry or carousel, 2/3 width on desktop)
- Sticky sidebar (1/3 width) with details and WhatsApp CTA
- Characteristics grid (2-column on desktop, icons + labels)
- Description section with generous line-height
- Location map integration placeholder

**Admin Panel**:

*Dashboard Layout*:
- Sidebar navigation (fixed, w-64, dark surface)
- Main content area with breadcrumb navigation
- Action buttons (top-right, primary color)

*Property Management Table*:
- Thumbnail preview column
- Sortable columns (price, date, status)
- Quick actions dropdown (edit, delete)
- Status badges (Available/Sold with appropriate colors)

*Property Form*:
- Two-column layout for efficiency
- Image upload zone with drag-drop (border-dashed, large dropzone)
- Multi-image preview grid with remove buttons
- Grouped sections (Basic Info, Characteristics, Location, Media)
- Save/Publish button (sticky bottom bar on mobile)

## Images

**Homepage Hero**: Wide panoramic shot of modern property exterior or cityscape (1920x1080), positioned as full-width background with centered search overlay

**Property Cards**: Professional exterior/interior photos (800x600), all properties should show primary listing image

**Property Details**: Gallery of 6-12 professional images showing different rooms and property features

**Admin Interface**: No decorative images, focus on data and functionality

## Navigation

**Public Navigation**:
- Transparent on hero, solid on scroll
- Logo (left), navigation links (center), Login button (right)
- Sticky header (backdrop-blur-lg when scrolled)

**Admin Navigation**:
- Vertical sidebar with sections: Dashboard, Properties, New Listing, Settings
- Mobile: Collapsible hamburger menu

## Interactive Elements

**WhatsApp Integration**:
- Prominent orange button on every property card and detail page
- Pre-formatted message: "Olá! Tenho interesse no imóvel [Property Title] - [Property ID]"
- Opens WhatsApp Web/App with broker's number

**Filters** (Public Page):
- Horizontal filter bar with dropdowns (Price Range, Bedrooms, Property Type, Location)
- Clear all filters button
- Active filter count badge

**Authentication** (Admin):
- Simple login modal (centered, max-w-md)
- No public registration - admin credentials only

## Animations

Use sparingly:
- Image hover: scale(1.05) transition-transform duration-300
- Card hover: shadow elevation transition
- Page transitions: Fade-in only for initial load
- Button states: Default framework hover/active states only

## Responsiveness

**Breakpoints**:
- Mobile: < 768px (single column, stacked layout)
- Tablet: 768px - 1024px (2-column grid)
- Desktop: > 1024px (3-column grid, sidebar layouts)

**Mobile Priorities**:
- WhatsApp button always visible (sticky or prominent)
- Touch-friendly tap targets (min-h-12)
- Simplified filters (bottom sheet on mobile)
- Image galleries optimized for swipe

This design balances professional credibility with visual richness, ensuring properties are showcased beautifully while maintaining the efficiency and trust expected in real estate platforms.