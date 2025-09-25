# Overview

This is a full-stack web application for Norwaves Networks AS, a Norwegian system integrator specializing in private 5G networks. The application features a modern marketing website showcasing the company's services, expertise, and contact information. Built as a single-page application with React frontend and Express backend, it provides an elegant presentation of the company's offerings in private 5G, edge computing, AI integration, and Wi-Fi solutions.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system and shadcn/ui component library
- **State Management**: TanStack Query (React Query) for server state management
- **Build Tool**: Vite for fast development and optimized production builds
- **UI Components**: Comprehensive shadcn/ui component system with Radix UI primitives

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Structure**: RESTful endpoints with basic health check functionality
- **Storage**: In-memory storage implementation with interface for future database integration
- **Development**: Hot reload and middleware for request logging

## Component Design
- **Modular Structure**: Organized into logical sections (Header, Hero, About, Services, Blog, Contact, Footer)
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: Semantic HTML and ARIA attributes throughout components
- **Reusable UI**: Centralized component library with consistent styling patterns

## Development Workflow
- **TypeScript Configuration**: Strict typing with path aliases for clean imports
- **Build Process**: Separate build steps for frontend (Vite) and backend (ESBuild)
- **Development Mode**: Integrated Vite dev server with Express backend proxy
- **Code Organization**: Shared types and utilities between frontend and backend

## External Dependencies

- **Database**: Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- **Email Service**: SendGrid integration for contact form functionality
- **Icons**: Lucide React for consistent iconography, React Icons for social media
- **Fonts**: Google Fonts integration (Inter, DM Sans, Fira Code, Geist Mono, Architects Daughter)
- **Development Tools**: Replit-specific plugins for enhanced development experience
- **UI Frameworks**: Radix UI primitives for accessible component foundations
- **Date Handling**: date-fns for date manipulation and formatting