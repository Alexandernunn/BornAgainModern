# Born Again Church Website - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern community platforms (Airbnb for warmth and approachability) combined with contemporary spiritual websites and clean SaaS landing pages. The design should feel welcoming, trustworthy, and spiritually uplifting while maintaining modern web standards.

## Core Design Principles

1. **Spiritual Warmth**: Create an inviting, peaceful atmosphere that encourages community connection
2. **Clear Hierarchy**: Service times, contact info, and CTAs must be immediately accessible
3. **Modern Reverence**: Balance contemporary aesthetics with respectful, timeless design
4. **Community Focus**: Highlight people, connection, and belonging

## Typography System

**Primary Font**: Inter or Manrope (via Google Fonts) - clean, modern, highly legible
**Accent Font**: Crimson Pro or Playfair Display - for spiritual/elegant headlines

**Hierarchy**:
- Hero Headline: 3xl to 6xl, accent font, font-semibold
- Section Headers: 2xl to 4xl, primary font, font-bold
- Subheadings: xl to 2xl, primary font, font-semibold
- Body Text: base to lg, primary font, font-normal, leading-relaxed
- Small Text/Labels: sm, primary font, font-medium

## Layout System

**Spacing Scale**: Use Tailwind units 4, 6, 8, 12, 16, 20, 24 for consistency
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: space-y-8 to space-y-12
- Grid gaps: gap-6 to gap-8
- Container: max-w-7xl mx-auto px-6

## Page Structure

### Hero Section (100vh)
- Full-viewport height with background image (worship/community scene with warm lighting)
- Centered content with dove logo (w-24 to w-32)
- "WE ARE BORN AGAIN" as primary headline
- "2025 theme: THE WAY" as subheading
- "JOHN 14:1-6" scripture reference
- Primary CTA: "JOIN US LIVE" button with blurred background (backdrop-blur-md bg-white/20)
- Social media icons (Facebook, Instagram, YouTube) in top-right corner
- Subtle scroll indicator at bottom

### About Section
Two-column layout (lg:grid-cols-2):
- Mission card with icon
- Vision card with numbered list (1-5)
- Use soft rounded corners (rounded-xl) and subtle elevation (shadow-lg)
- Each card: p-8, bg-white/95

### What's Happening Section
Dynamic grid showcasing upcoming events/announcements
- 3-column grid on desktop (lg:grid-cols-3)
- Card-based layout with images, titles, dates
- Cards: rounded-lg, overflow-hidden, hover:shadow-xl transition

### Connect Section
Information grid (md:grid-cols-2 lg:grid-cols-3):
- Service Times card (Sunday, Wednesday with Zoom details)
- Prayer Line schedule card
- Parking information card
- Each card: Clear iconography, organized time listings, easy-to-scan layout

### Children's Ministry Section
Single featured section with:
- Large heading
- Age-group breakdown in organized list format
- Note about 4th/5th Sunday sanctuary worship
- Warm imagery of children in church activities (background or side placement)

### Contact Section
Two-column layout (lg:grid-cols-2):
- Left: Contact form with fields (Name, Email, Phone, Inquiry Type dropdown, Message textarea, Text notification checkbox)
- Right: Contact information (Address, Phone, Email) with map placeholder
- Form styling: rounded-lg inputs with focus states, generous padding (p-4)
- Submit button: Primary CTA style with full width on mobile

### Footer
Multi-column layout (md:grid-cols-3):
- Column 1: Logo, mission statement excerpt
- Column 2: Quick links (About, Connect, Contact, Privacy Policy, Terms)
- Column 3: Social media links, contact info
- Bottom bar: Copyright, additional links

## Component Library

### Navigation
- Fixed top navigation with backdrop blur (backdrop-blur-lg bg-white/90)
- Logo on left, links centered/right
- Mobile: Hamburger menu with slide-in drawer
- Smooth scroll behavior to sections

### Buttons
Primary CTA: px-8 py-4, rounded-full, font-semibold, shadow-lg
Secondary: px-6 py-3, rounded-lg, border-2
On images: backdrop-blur-md bg-white/20 text-white (no hover color changes)

### Cards
- Rounded corners: rounded-xl
- Padding: p-6 to p-8
- Shadows: shadow-md to shadow-xl
- Hover: subtle lift (hover:shadow-2xl transition-shadow)

### Forms
- Input fields: rounded-lg, border, p-4, focus:ring-2 focus:border-transparent
- Labels: text-sm font-medium mb-2
- Checkboxes: Custom styled with rounded corners
- Form container: bg-white p-8 rounded-xl shadow-lg

### Chatbot Integration
- Floating button: Fixed bottom-right (bottom-6 right-6), rounded-full, shadow-2xl, z-50
- Icon: Message/chat bubble
- Popup: Modal overlay (fixed inset-0 bg-black/50) with iframe centered
- Iframe container: max-w-2xl w-full h-[600px] rounded-xl overflow-hidden shadow-2xl
- Responsive: On mobile, iframe becomes full-screen (h-screen w-screen)
- Close button: Absolute top-right, rounded-full with backdrop blur
- Smooth open/close animations (scale and fade)

## Images

### Required Images
1. **Hero Background**: Wide-angle worship scene or community gathering with warm, natural lighting - full viewport coverage
2. **Mission/Vision Section**: Subtle background pattern or soft gradient overlay
3. **Children's Ministry**: Joyful children in church activities, placed as section background or side element
4. **Contact Section**: Map placeholder or church building exterior (optional background)
5. **Logo**: Use provided dove image throughout (header, footer, hero)

All images should have:
- Modern aspect ratios (16:9, 3:2)
- Subtle overlays for text readability where needed (bg-gradient-to-t from-black/60)
- Lazy loading attributes

## Accessibility & Polish

- High contrast text on all backgrounds
- Form labels clearly associated with inputs
- Skip to main content link
- Keyboard navigation for chatbot toggle
- ARIA labels on social media icons
- Focus indicators on all interactive elements (ring-2 ring-offset-2)

## Animation Strategy

**Minimal, purposeful animations**:
- Smooth scroll behavior for navigation
- Fade-in on scroll for section content (use Intersection Observer)
- Hover transforms on cards (scale-105)
- Chatbot open/close transitions
- Button hover states (subtle brightness change)

Avoid: Auto-playing carousels, excessive parallax, distracting background animations