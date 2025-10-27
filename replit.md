# Geometric Area Calculator

## Overview

This is an educational web application for learning and practicing geometric area and perimeter calculations. The application provides an interactive interface for students to understand geometric formulas through theory, practice calculations, take quizzes, and track their calculation history. It supports eight geometric shapes: circle, triangle, rectangle, trapezoid, parallelogram, ellipse, pentagon, and hexagon.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18+ with TypeScript, using Vite as the build tool and development server.

**UI Component Library**: The application uses shadcn/ui components (Radix UI primitives) with Tailwind CSS for styling. The design follows Material Design principles with a focus on educational clarity, implementing a "New York" style variant with neutral base colors and CSS variables for theming.

**State Management**: React's built-in hooks (useState, useEffect) for local component state. TanStack Query (React Query) is configured for server state management, though currently the application operates client-side only.

**Routing**: Wouter for lightweight client-side routing. The application has a single main route (`/`) that displays the calculator interface.

**Component Structure**:
- **Tab-based Navigation**: Four main tabs (Theory, Practice, Quiz, History) using Radix UI tabs
- **Shape Diagram Component**: SVG-based visual representations of geometric shapes that scale dynamically
- **Form Components**: Shadcn/ui form inputs with labels for dimension entry
- **Unit Converter**: Supports conversion between metric and imperial area/perimeter units

**Design System**:
- Typography: Roboto font family (400, 500, 700 weights) with systematic scale
- Spacing: Tailwind's spacing units (2, 4, 6, 8) for consistent layout
- Color System: CSS custom properties for theming with light/dark mode support
- Grid Layout: Responsive two-column layout on medium+ screens, single column on mobile

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js.

**Development Setup**: Vite middleware integration for hot module replacement during development. In production, serves static built assets from the `dist/public` directory.

**API Structure**: The routes file (`server/routes.ts`) is currently a placeholder, with all calculation logic happening client-side. The storage interface is designed for future database integration.

**Build Process**: 
- Client builds with Vite to `dist/public`
- Server bundles with esbuild to `dist/index.js`
- ESM module format throughout

### Data Storage Solutions

**Current Implementation**: In-memory storage using a `MemStorage` class that implements the `IStorage` interface. Calculation history is maintained in React component state and lost on page refresh.

**Database Configuration**: Drizzle ORM is configured with PostgreSQL dialect, indicating intention to add persistent storage. The schema file (`shared/schema.ts`) defines Zod validation schemas for calculation requests and responses, but no database tables are currently defined.

**Data Models**:
- `CalculateAreaRequest`: Shape type and dimension key-value pairs
- `CalculateAreaResponse`: Calculated area, perimeter, and formula strings
- `CalculationHistory`: Records of calculations with timestamps for history tracking

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives (accordion, alert-dialog, avatar, checkbox, dialog, dropdown-menu, hover-card, label, menubar, navigation-menu, popover, progress, radio-group, scroll-area, select, separator, slider, switch, tabs, toast, tooltip)
- class-variance-authority for component variant styling
- clsx and tailwind-merge for className utilities
- cmdk for command palette functionality
- embla-carousel-react for carousel components
- lucide-react for icons

**Form Management**:
- react-hook-form for form state
- @hookform/resolvers for validation integration
- Zod (via drizzle-zod) for schema validation

**Styling**:
- Tailwind CSS with PostCSS and Autoprefixer
- Custom CSS variables for theming
- Google Fonts CDN for Roboto, Architects Daughter, DM Sans, Fira Code, and Geist Mono

**Database & ORM** (configured but not actively used):
- @neondatabase/serverless for PostgreSQL connection
- Drizzle ORM for type-safe database queries
- connect-pg-simple for session storage (configured but unused)

**Development Tools**:
- @replit/vite-plugin-runtime-error-modal for error overlays
- @replit/vite-plugin-cartographer and dev-banner for Replit integration
- TypeScript for type safety across client and server
- ESLint/Prettier configuration via shared configs

**Utilities**:
- date-fns for date formatting and manipulation
- nanoid for generating unique IDs
- wouter for lightweight routing