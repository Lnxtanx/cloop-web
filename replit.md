# Cloop - AI Tutoring Platform

## Overview

Cloop is a web application for an AI-powered tutoring platform that predicts student scores and provides personalized learning experiences. The project is a marketing/landing page website built with React and Express, featuring a modern UI with sections showcasing the product's features, curriculum support, and app download links.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Build Tool**: Vite with React plugin

The frontend follows a component-based architecture with:
- Pages in `client/src/pages/` containing section components
- Reusable UI components in `client/src/components/ui/`
- Custom hooks in `client/src/hooks/`
- Utility functions in `client/src/lib/`

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful routes prefixed with `/api`
- **Storage Layer**: Abstract storage interface (`IStorage`) with in-memory implementation
- **Development Server**: Vite middleware integration for HMR

The backend uses a clean separation between:
- Route registration in `server/routes.ts`
- Storage operations in `server/storage.ts`
- Vite dev server setup in `server/vite.ts`

### Database Schema
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts`
- **Validation**: Zod schemas generated from Drizzle schemas via `drizzle-zod`
- **Current Tables**: Users table with id, username, and password fields

### Build Configuration
- Development: `tsx` for TypeScript execution with Vite middleware
- Production: Vite builds frontend to `dist/public`, esbuild bundles server to `dist/index.js`
- Path aliases: `@/` maps to client source, `@shared/` maps to shared code

## External Dependencies

### Database
- **Neon Database**: PostgreSQL serverless database via `@neondatabase/serverless`
- **Connection**: Requires `DATABASE_URL` environment variable
- **Migrations**: Managed via `drizzle-kit push`

### UI Framework
- **shadcn/ui**: Pre-built accessible components using Radix UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom theme configuration
- **Lucide React**: Icon library

### Development Tools
- **Replit Plugins**: Runtime error overlay, cartographer, and dev banner for Replit environment
- **TypeScript**: Strict mode enabled with bundler module resolution