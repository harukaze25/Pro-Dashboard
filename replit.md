# FlipTech Pro Dashboard

## Overview

FlipTech Pro Dashboard is a client-facing project management portal designed to automate service delivery for FlipTech's projects. The application provides clients with real-time project tracking, AI-powered communication, deliverable management, and support functionality. It replaces traditional email-based project management with a centralized, automated dashboard experience.

The system serves as a comprehensive workspace where clients can monitor project progress, interact with AI agents, provide feedback, access deliverables, and request human support when needed.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript and Vite for development/build tooling
- **UI Library**: Radix UI components with shadcn/ui design system
- **Styling**: Tailwind CSS with custom FlipTech brand colors and CSS variables
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with structured route handlers
- **File Uploads**: Multer middleware for handling file uploads with 10MB size limits
- **Development**: Hot module replacement via Vite integration in development mode

### Data Storage
- **Database**: PostgreSQL with Neon serverless hosting
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema**: Structured with users, projects, timeline weeks, messages, deliverables, feedback, and support tickets
- **Connection**: Connection pooling with @neondatabase/serverless and WebSocket support

### Component Architecture
- **Dashboard Layout**: Tabbed interface with navigation between onboarding, timeline, chat, deliverables, feedback, and support
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Reusable Components**: Comprehensive UI component library built on Radix primitives
- **Toast Notifications**: User feedback system for actions and errors

### Data Models
- **Projects**: Core entity with status tracking, progress indicators, and client associations
- **Timeline Management**: Weekly breakdown system with status tracking (todo/in_progress/completed)
- **Messaging System**: Real-time communication between clients and AI agents
- **File Management**: Deliverable upload/download with metadata tracking
- **Feedback System**: Multi-format feedback collection (ratings, comments, structured feedback)
- **Support Ticketing**: Human support request system with priority levels

### Authentication & Security
- **Session Management**: Cookie-based sessions with connect-pg-simple for PostgreSQL storage
- **File Security**: Secure file upload handling with type validation and size limits
- **Environment Configuration**: Secure environment variable management for database connections

## External Dependencies

- **Database Hosting**: Neon serverless PostgreSQL for scalable data storage
- **UI Components**: Radix UI primitives for accessible component foundation
- **File Storage**: Local file system storage for uploaded deliverables (configurable for cloud storage)
- **Development Tools**: Replit integration for development environment with runtime error handling
- **Build System**: Vite with esbuild for optimized production builds
- **Deployment**: Node.js compatible hosting with ES module support