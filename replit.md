# Product Inventory Admin System - CHAPI

## Overview

This is a full-stack product inventory management system built with React, Express, and PostgreSQL for an academic project demonstrating various computer science algorithms. The application provides a comprehensive interface with product management, algorithm demonstrations (Binary Tree, Bubble Sort, FIFO, Hashing), and a teal-themed modern design. The system uses **JavaScript (converted from TypeScript)**, Vite for frontend tooling, Drizzle ORM for database management, and shadcn/ui components for the interface.

**Store Information:**
- Physical Location: Jhocson Street, Sampaloc Manila, Philippines
- Currency: Philippine Peso (PHP)
- All prices displayed with automatic 2-decimal formatting (e.g., "PHP 27.00", "PHP 27.50")

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Updates (October 7, 2025)

### Latest Changes - Stock Status Sorting & Admin Search (Current Session)
- **User Interface Enhancements**:
  - ✅ **Stock Status Sorting**: New sorting option prioritizing products by availability
    - In Stock (stock > 10) shown first
    - Low Stock (0 < stock <= 10) in middle
    - Out of Stock (stock = 0) at bottom
    - Uses Quick Sort algorithm for efficient sorting
  - ✅ **Visual Stock Indicators**: Out-of-stock products displayed with reduced opacity (40%) for better visual distinction

- **Admin Interface Improvements**:
  - ✅ **Product Search**: Search products by name in admin panel
    - Real-time filtering as you type
    - Works seamlessly with all sorting options
  - ✅ **Alphabetical Sorting**: A-Z sorting option for admin product list
    - Uses Selection Sort algorithm for alphabetical ordering
    - Helps find products quickly when managing large inventories

### Previous Changes - Full CRUD & Enhanced Design
- **Admin Product Management**: Complete CRUD operations implemented
  - ✅ **Form Validation**: Required fields (name & price) with clear error messages
  - ✅ **Edit Products**: Click pencil icon to edit product name/price in dialog
  - ✅ **Delete Products**: Click trash icon with confirmation dialog before deletion
  - ✅ **Add Products**: Form with proper validation and toast notifications
  - All operations include success/error feedback with toast notifications

- **Enhanced UI/UX Design**:
  - **Gradient Text Effects**: Animated gradient on all card titles (CHAPI, Available Products, etc.)
  - **Scale-In Animations**: Cards smoothly scale in when loaded
  - **Slide-Up Animations**: Product rows/cards slide up with staggered delays (40-50ms)
  - **Button Interactions**: Hover scale (1.05-1.10), active scale (0.95) for tactile feedback
  - **Shimmer Effects**: Loading states with animated shimmer gradient
  - **Success Pulse**: Subtle pulse animation on successful actions

- **UI Cleanup from Previous Session**:
  - Removed algorithm references from customer-facing UI
  - Removed `/algorithms` route - algorithms work in code only
  - Store-focused descriptions throughout the app

- **Product Sorting**: Expanded sorting options on products page
  - Stock Status (Quick Sort - In Stock → Low Stock → Out of Stock)
  - Alphabetical A-Z (Bubble Sort)
  - Price: Low to High (Bubble Sort ascending)
  - Price: High to Low (Bubble Sort descending)
  - Latest Product (newest first - default)
  - Oldest Product (oldest first)

- **Technical Improvements**:
  - Decimal price support with numeric(10,2) schema
  - PHP currency formatting with 2-decimal precision
  - Form validation using Zod schemas with react-hook-form
  - Dialog components for edit/delete confirmation

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with JavaScript (converted from TypeScript)
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- React Query (@tanstack/react-query) for server state management

**UI Component Strategy:**
- shadcn/ui component library built on Radix UI primitives (including Tabs for algorithm demos)
- Tailwind CSS for styling with custom teal color tokens
- Design system with modern gradient effects and smooth animations
- Dark mode support with localStorage persistence
- Component library configured with "new-york" style variant
- Custom elevation system with hover-elevate and active-elevate-2 utilities
- Backdrop blur effects on sticky header

**State Management:**
- React Query for server state and caching
- Local React state (useState) for UI state
- Form state managed by react-hook-form with Zod validation

**Routing Strategy:**
- Single-page application with wouter for routing
- Routes:
  - `/` - Homepage with store information and branding
  - `/products` - Product inventory with 4 sorting options (Price Low/High, Latest/Oldest)
  - `/admin-login` - Admin authentication
  - `/admin` - Protected admin panel for product management
- 404 handling for undefined routes
- Note: `/algorithms` page removed from UI (algorithms still work in code)

### Backend Architecture

**Server Framework:**
- Express.js for HTTP server
- JavaScript (converted from TypeScript) for the backend
- Custom middleware for request logging and error handling

**API Design:**
- RESTful API endpoints prefixed with `/api`
- JSON request/response format
- Centralized error handling middleware

**Development Setup:**
- Vite middleware integration in development mode
- Hot module replacement (HMR) for frontend
- Separate build process for production (esbuild for backend, Vite for frontend)

### Data Storage Solutions

**Database:**
- PostgreSQL as the primary database (via Neon serverless)
- Drizzle ORM for type-safe database queries and migrations
- Database connection managed through `@neondatabase/serverless`

**Schema Design:**
- Products table with fields: id (UUID), name (text), price (numeric 10,2)
- Price stored as numeric with 2 decimal places for cents support
- Schema definitions in shared directory for reuse across frontend/backend
- Zod schemas derived from Drizzle schemas for validation

**Storage Abstraction:**
- IStorage interface pattern for potential storage backend swapping
- In-memory storage implementation (MemStorage) currently active
- Designed to easily swap with database-backed storage implementation

### External Dependencies

**UI Component Libraries:**
- Radix UI primitives for accessible components (@radix-ui/*)
- Lucide React for iconography
- Embla Carousel for carousel functionality
- cmdk for command palette

**Form & Validation:**
- react-hook-form for form state management
- Zod for schema validation
- @hookform/resolvers for integration

**Styling:**
- Tailwind CSS for utility-first styling
- class-variance-authority for component variants
- clsx and tailwind-merge for className composition

**Database & ORM:**
- Drizzle ORM (drizzle-orm) for database operations
- Drizzle Kit (drizzle-kit) for migrations
- @neondatabase/serverless for PostgreSQL connection
- drizzle-zod for schema-to-validation conversion

**Development Tools:**
- Replit-specific plugins for development (@replit/vite-plugin-*)
- JavaScript (converted from TypeScript on October 7, 2025)
- ESBuild for production backend bundling

**Key Architectural Decisions:**

1. **Monorepo Structure:** Frontend (client/), backend (server/), and shared code (shared/) in a single repository for easier code sharing.

2. **JavaScript Implementation:** Entire codebase converted from TypeScript to JavaScript on October 7, 2025. All .ts files converted to .js, all .tsx files converted to .jsx, with type annotations removed.

3. **Component Reusability:** Extensive use of shadcn/ui provides a consistent, accessible component library with minimal custom code.

4. **Storage Abstraction:** Interface-based storage design allows switching from in-memory to database without changing business logic.

5. **Build Optimization:** Separate build strategies for frontend (Vite) and backend (esbuild) optimized for their respective runtime environments.

6. **Academic Algorithm Integration (Hidden in Code):** Algorithms implemented for academic purposes but hidden from customer UI:
   - Binary Search Tree for product organization by price
   - Bubble Sort for ascending/descending price sorting
   - FIFO queue for Latest/Oldest product ordering
   - Hash Table for duplicate product name detection
   - Note: Algorithms function in code only, not visible to customers

7. **Localization:** Philippine Peso currency formatting and local store information throughout the application.