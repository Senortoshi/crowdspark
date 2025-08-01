# BSV Crowdfunding Platform

## Overview

A professional crowdfunding platform built specifically for the Bitcoin SV ecosystem. The application enables project creators to submit innovative BSV-related projects and allows investors to discover and fund promising initiatives. The platform features a modern React frontend with a Node.js/Express backend, using PostgreSQL for data persistence and Drizzle ORM for database operations.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (August 1, 2025)

### Production Launch Preparation
- **Date**: August 1, 2025
- **Action**: Cleared all test projects from database for clean production launch
- **Status**: Platform ready for deployment with complete BSV wallet integration

### Wallet Backup Download Fix
- **Date**: August 1, 2025
- **Issue**: Automatic wallet backup download was failing during project creation
- **Solution**: Fixed backup download to use wallet data directly instead of relying on hook state
- **Implementation**: Creates backup JSON file immediately after wallet generation with proper error handling
- **Result**: Wallet backups now download reliably to user's Downloads folder upon project submission

### Project Creation Timestamps
- **Date**: August 1, 2025
- **Feature**: Added visible creation timestamps to all project displays
- **Implementation**: Shows formatted creation date/time on project cards and home page
- **Display Format**: "Created Aug 1, 2025, 6:03 AM" for full details and "Aug 1, 2025" for compact view
- **Location**: Visible on both home page featured projects and dedicated projects page

### Real-Time Blockchain Monitoring - Every Second
- **Date**: August 1, 2025
- **Feature**: Ultra-fast real-time BSV blockchain funding synchronization
- **Implementation**: 
  - WhatsOnChain API integration for live balance checking
  - **Real-time monitoring every 1 second** for all projects with funding addresses
  - Parallel sync processing for maximum performance
  - Smart change detection to only update UI when balances change
  - Platform statistics update automatically with real funding data
  - Live monitoring indicator with visual feedback
  - **Live BSV raised calculation** from actual project balances not funding records
  - **Live investor count tracking** with automatic funding record creation
- **API Endpoint**: `/api/projects/:id/sync-blockchain` fetches actual BSV balances
- **Performance**: Only invalidates cache when actual funding changes detected
- **Result**: Platform reflects blockchain funding changes within 1 second of transaction confirmation
- **Stats**: Platform stats now show live BSV raised (₿0.00001000) and investor counts

### SHUAllet.js Wallet Integration - Complete Implementation
- **Date**: August 1, 2025  
- **Feature**: Full BSV wallet management system with sending capabilities
- **Implementation**:
  - Downloaded SHUAllet.js, BSV library, and message signing components from GitHub
  - Created `useWallet()` React hook for comprehensive wallet management
  - Built `WalletManager` component for wallet interaction and BSV sending
  - Added funding address and deployer info fields to project schema
  - **Project Submission**: Auto-generates unique BSV address per project
  - **Automatic Backup**: JSON wallet backup downloads immediately upon project creation
  - **Wallet Access**: Available on project detail pages for wallet owners
- **Security Features**:
  - Private keys stored locally in browser only (never sent to server)
  - Automatic JSON backup download triggered on project submission
  - Platform stores only project details, funding addresses, and deployer info
  - No private key access by platform (user-controlled wallet)
  - **One unique address per project** - cannot be combined with other projects
- **Wallet Features**:
  - View BSV funding address with copy functionality
  - Download wallet backup JSON file anytime
  - Send BSV functionality with amount and recipient address
  - Real-time balance checking (ready for blockchain API integration)
- **Files Modified**: 
  - Added `client/public/scripts/` with SHUAllet components
  - Created `client/src/hooks/use-wallet.tsx` with full wallet management
  - Created `client/src/components/wallet/wallet-manager.tsx` for UI interaction
  - Updated `shared/schema.ts` with `fundingAddress` and `deployerInfo` fields
  - Modified `client/src/pages/create-project.tsx` with automatic wallet generation
  - Enhanced `client/src/pages/project-detail.tsx` with wallet management interface
  - Fixed `server/storage.ts` and `server/routes.ts` for proper database handling

### Scientifically Accurate Meteor Effects
- **Date**: August 1, 2025
- **Feature**: Implemented research-based shooting star effects replacing previous implementation
- **Specifications**: 
  - 4px bright core representing heated plasma around particles
  - 1.2-second duration matching real meteor visibility (~1 second)
  - Double-layer 80px trail system representing heated atmospheric gases  
  - Natural white/blue colors from ionized air around meteors
  - 5-20 second intervals matching sporadic meteor frequency
  - Quick burn-up fade mimicking real atmospheric physics
- **Files Modified**: `client/src/index.css`, `client/src/components/effects/shooting-stars.tsx`

### Community Page Removal
- **Date**: August 1, 2025
- **Change**: Completely removed Community page from the platform
- **Impact**: Simplified navigation to focus on core functionality (Projects and Project Creation)
- **Files Modified**: 
  - Deleted `client/src/pages/community.tsx`
  - Updated `client/src/App.tsx` routing
  - Modified `client/src/components/layout/header.tsx` navigation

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