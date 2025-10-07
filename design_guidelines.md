# Product Inventory Admin System - Design Guidelines

## Design Approach: Modern Utility Dashboard
**Selected Framework:** Material Design principles with Linear/Notion-inspired aesthetic for clean, data-focused interfaces  
**Rationale:** Utility-focused admin tool requiring clarity, efficiency, and data readability over visual flair

## Core Design Elements

### A. Color Palette - Teal Shades

**Dark Mode (Primary):**
- Background Base: 180 20% 8%
- Surface Elevated: 180 18% 12% 
- Border Subtle: 180 12% 18%
- Primary Accent: 180 75% 50% (vibrant teal for actions)
- Success Green: 142 70% 45% (for confirmations)
- Text Primary: 180 8% 95%
- Text Secondary: 180 8% 65%

**Light Mode:**
- Background: 180 15% 98%
- Surface: 180 20% 99%
- Border: 180 10% 88%
- Primary: 180 75% 42% (teal accent)
- Text Primary: 180 20% 15%

### B. Typography
- **Primary Font:** 'Inter' or 'DM Sans' (Google Fonts)
- **Headings:** Font weight 600-700, sizes: text-2xl (admin header), text-xl (section titles)
- **Body:** Font weight 400-500, text-base for labels, text-sm for table content
- **Mono:** 'JetBrains Mono' for numerical values/amounts

### C. Layout System
**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, 16
- Component padding: p-4 to p-6
- Section spacing: gap-6 to gap-8
- Container margins: mx-4 to mx-8
- Table cell padding: px-4 py-3

### D. Component Library

**Dashboard Layout:**
- Two-column split on desktop (Admin | User view)
- Stacked views on mobile with tab switching
- Sticky header with system title
- Max-width container: max-w-7xl

**Input Form (Admin Side):**
- Floating label inputs with focus states
- Product name: text-lg input field
- Amount: number input with mono font
- Primary CTA button (large, full-width on mobile)
- Recent entries list below form (5 most recent visible)

**Data Tables:**
- Clean borders between rows (border-b)
- Alternating subtle row backgrounds (hover state: bg-surface)
- Column headers: uppercase text-xs font-semibold with sort indicators
- Amount column: right-aligned, mono font, text-lg
- Icon indicators for newest entries (Admin view only)

**Navigation:**
- Top bar: h-16 with logo/title left, view toggle right
- Breadcrumb trail showing Admin/User mode
- Minimal icon set (Heroicons)

**Cards & Containers:**
- Border radius: rounded-lg (8px)
- Subtle shadows: shadow-sm on elevated surfaces
- Glass-morphism effect on input containers: backdrop-blur-sm with bg-opacity-80

### E. Interactions & States
- Button hover: smooth elevation with background color transition (200ms ease)
- Input focus: teal border glow using ring-2 ring-primary
- Row selection: highlight with teal at 10% opacity
- Loading states: skeleton screens with pulse animation
- Success feedback: subtle teal flash on product add
- Page transitions: fade-in with subtle upward motion (300ms)
- **Animations:** Smooth transitions on all interactive elements (200ms duration)
- All elements have transition-colors for seamless theme changes

## Layout Specifications

**Admin Panel (Left/Top):**
- Input form in elevated card (p-6)
- Live unsorted product list below with latest-first indicator
- Add button positioned prominently (sticky bottom on mobile)

**User View (Right/Bottom):**
- Full-width sortable table
- Amount prominently displayed (text-2xl, mono)
- Sort indicator always visible on amount column
- Responsive: scroll horizontally on narrow screens

**Responsive Breakpoints:**
- Mobile (<768px): Stacked single column, tab navigation
- Tablet (768-1024px): Maintain split with reduced padding
- Desktop (>1024px): Full two-column layout

## Visual Hierarchy
1. Product amount (largest, mono font)
2. Product name (medium, clear sans-serif)
3. Metadata/timestamps (smallest, muted color)
4. Action buttons (vibrant primary color)

## Data Display Principles
- Numbers always right-aligned
- Consistent column widths across views
- Visual separator between admin actions and user display
- Empty states with helpful illustration + copy

**Images:** None required (utility dashboard - data-focused interface)