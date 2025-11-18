# Born Again Church Website

## Overview

This is a modern, responsive church website for Born Again Church in Nashville, TN. The site features a single-page application design with smooth scrolling navigation, highlighting the church's 2025 theme "THE WAY" (John 14:1-6). The website includes sections for mission and vision, service times, contact information, and an integrated chatbot for visitor engagement.

The application is built as a full-stack TypeScript project with a React frontend and Express backend, designed to be deployed as a static site to Netlify while maintaining the option for backend functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript, using Vite as the build tool and development server.

**Routing**: Implements client-side routing via Wouter (lightweight React router). Currently configured with a single home route and a 404 fallback.

**UI Component Library**: Built on shadcn/ui components (Radix UI primitives) with Tailwind CSS for styling. The design system uses a custom color palette focused on spiritual warmth with blue gradients (#1c4cbb to #2166cc) as the primary brand colors.

**State Management**: Uses TanStack Query (React Query) for server state management, though the current implementation primarily operates as a static site without API calls.

**Design Philosophy**: Following the design_guidelines.md, the site emphasizes:
- Spiritual warmth with modern aesthetics
- Clear visual hierarchy with immediately accessible CTAs
- Full-viewport hero section with animated gradients
- Intersection Observer-based scroll animations for sections
- Mobile-responsive layouts with smooth transitions

**Key UI Patterns**:
- Single-page application with smooth scroll navigation
- Animated gradient backgrounds and floating elements
- Card-based information architecture
- Responsive navigation with mobile menu
- Embedded chatbot iframe from external service (bacchat.audamaur.workers.dev)

### Backend Architecture

**Server Framework**: Express.js with TypeScript, configured for both development (with Vite middleware) and production static serving.

**Development Mode**: Integrates Vite's HMR (Hot Module Replacement) server in middleware mode, enabling fast refresh during development while serving API routes on the same port.

**Production Build**: The build process:
1. Compiles frontend assets via Vite to `dist/public`
2. Bundles backend code via esbuild to `dist/index.js`
3. Serves static files from the Express server

**Storage Layer**: Implements an abstraction pattern with `IStorage` interface and `MemStorage` implementation. Currently includes user management methods (CRUD operations) but isn't actively used. The architecture allows easy swapping to database-backed storage (PostgreSQL via Drizzle ORM is configured but not implemented).

**API Structure**: Configured to support `/api` prefixed routes with JSON request/response logging. No routes are currently implemented, leaving the backend ready for future features.

### Data Storage

**ORM**: Drizzle ORM configured for PostgreSQL with schema definitions in `shared/schema.ts`.

**Schema Design**: Defines a basic `users` table with:
- UUID primary key (generated via `gen_random_uuid()`)
- Username (unique, text)
- Password (text)
- Zod validation schemas via drizzle-zod

**Database Provider**: Configured for Neon Database (@neondatabase/serverless) via DATABASE_URL environment variable.

**Migration Strategy**: Uses Drizzle Kit with migrations output to `./migrations` directory. Database operations can be pushed via `npm run db:push`.

**Current State**: Database schema is defined but not actively used. The application currently operates with in-memory storage (`MemStorage`), making it fully functional as a static site while maintaining the infrastructure for future database integration.

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives (accordion, dialog, dropdown, navigation, tooltip, etc.)
- Tailwind CSS for utility-first styling
- Lucide React for icons
- React Icons (specifically for social media icons: Facebook, Instagram, YouTube)

**Form Handling**:
- React Hook Form with Zod resolvers for validation
- Drizzle-Zod for schema-based validation

**Fonts**: Google Fonts integration in HTML head:
- Architects Daughter
- DM Sans (variable weight)
- Fira Code (variable weight)
- Geist Mono (variable weight)

**Third-Party Services**:
- Chatbot: Embedded iframe from `https://bacchat.audamaur.workers.dev/` with microphone permissions
- Social Media: Links to Facebook, Instagram, and YouTube (URLs not hardcoded in visible code)

**Deployment**:
- Netlify for static site hosting
- Configured via `netlify.toml` with SPA redirect rules
- Build command: `vite build`
- Publish directory: `dist/public`

**Development Tools**:
- Replit-specific plugins (cartographer, dev banner, runtime error overlay)
- TypeScript with strict mode enabled
- Path aliases: `@/` for client source, `@shared/` for shared code, `@assets/` for attached assets

**Database & Backend** (configured but not actively used):
- Neon Database (PostgreSQL serverless)
- Drizzle ORM with PostgreSQL dialect
- Connect-pg-simple for session storage (dependency present)
- Express session management infrastructure available