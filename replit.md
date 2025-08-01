# BSV Crowdfunding Platform

## Overview

A professional crowdfunding platform built specifically for the Bitcoin SV ecosystem. The application enables project creators to submit innovative BSV-related projects and allows investors to discover and fund promising initiatives. The platform features a modern React frontend with a Node.js/Express backend, using PostgreSQL for data persistence and Drizzle ORM for database operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (August 1, 2025)

### Community Page Removal
- **Date**: August 1, 2025
- **Change**: Completely removed Community page from the platform
- **Impact**: Simplified navigation to focus on core functionality (Projects and Project Creation)
- **Files Modified**: 
  - Deleted `client/src/pages/community.tsx`
  - Updated `client/src/App.tsx` routing
  - Modified `client/src/components/layout/header.tsx` navigation

### Grok.com-inspired Starry Background Implementation
- **Date**: August 1, 2025
- **Feature**: Added cosmic starry background effects to Projects and Create Project pages
- **Specifications**: 
  - 15 stars total (10 twinkling + 5 shooting stars)
  - Exact Grok.com color scheme (#0A0A0A background, #FFFFFF stars, #D3D3D3 tails)
  - Precise timing cycles (1.5s-2.5s twinkling, 10-second shooting star cycle)
  - 3px star size with proper positioning
- **Files Modified**: `client/src/index.css`, `client/src/pages/projects.tsx`, `client/src/pages/create-project.tsx`

## System Architecture

### Frontend Architecture

The frontend is built with React and TypeScript, using Vite as the build tool. Key architectural decisions include:

- **Component Library**: Utilizes shadcn/ui components built on Radix UI primitives for a consistent, accessible design system
- **Styling**: Tailwind CSS with a custom dark theme featuring matte black and glossy white colors, specifically designed for the BSV brand
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe form management
- **Design System**: Custom CSS variables and utility classes for hover effects, Bitcoin logos, and professional styling

### Backend Architecture

The backend follows a RESTful API design with Express.js:

- **API Structure**: RESTful endpoints for projects, funding, users, and statistics
- **Middleware**: Custom logging middleware for API request tracking and performance monitoring
- **Error Handling**: Centralized error handling with structured error responses
- **Development Setup**: Vite integration for development with HMR and static file serving in production
- **Modular Storage**: Abstracted storage interface allowing for future database implementations

### Data Management

- **Database**: PostgreSQL with Neon serverless hosting for scalability and reliability
- **ORM**: Drizzle ORM with PostgreSQL for type-safe database operations  
- **Schema Design**: Well-structured tables for projects, funding records, and users with proper relationships
- **Relations**: Explicit modeling of relationships between users, projects, and funding records
- **Storage Layer**: DatabaseStorage implementation replacing in-memory storage for production-ready persistence
- **Validation**: Zod schemas for runtime type checking and API validation
- **Data Types**: Support for BSV amounts using decimal precision, JSON fields for complex data like milestones and images

### Project Management System

The platform organizes projects into four distinct categories:
- **Ideas**: Initial project concepts seeking community feedback
- **Funding Required**: Projects ready for investment with defined goals
- **In Progress**: Actively funded projects under development
- **Completed**: Successfully delivered projects

### Key Features

- **Project Creation**: Comprehensive project submission with milestones, funding goals, and timeline tracking
- **Funding System**: BSV-based investment tracking with transaction records
- **Statistics Dashboard**: Real-time platform metrics including funding progress and success rates
- **Responsive Design**: Mobile-first approach with adaptive layouts for all screen sizes
- **Grok.com-inspired Starry Background**: Cosmic UI effects with 15 stars (10 twinkling + 5 shooting) on Projects and Create Project pages

## External Dependencies

### Database
- **PostgreSQL**: Primary database using Neon serverless PostgreSQL for scalability
- **Drizzle Kit**: Database migrations and schema management

### UI Framework
- **Radix UI**: Accessible component primitives for complex UI elements
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Consistent icon library for the user interface

### Development Tools
- **TypeScript**: End-to-end type safety across frontend and backend
- **Vite**: Fast development server and optimized production builds
- **ESBuild**: High-performance bundling for server-side code

### Third-party Services
- **Replit Integration**: Development environment optimizations and runtime error handling
- **Date-fns**: Date manipulation and formatting utilities
- **Nanoid**: Secure unique ID generation for various platform entities

The architecture prioritizes developer experience, type safety, and performance while maintaining the flexibility to scale and integrate additional BSV-specific features in the future.