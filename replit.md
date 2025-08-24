# Family Finance Application

## Overview

This is a full-stack family finance management application built with React, Express, and PostgreSQL. The application helps families track their financial health through account management, expense tracking, calendar-based financial planning, and data import capabilities. It features a modern UI built with shadcn/ui components and Tailwind CSS, with a focus on providing comprehensive financial insights and projections.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components based on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESM modules
- **API Design**: RESTful API with dedicated routes for accounts, transactions, calendar events, pay periods, and notes
- **Development**: Hot module replacement via Vite middleware in development mode
- **Build**: ESBuild for production server bundling

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM
- **Schema**: Shared schema definitions between client and server using Drizzle and Zod
- **Migrations**: Drizzle Kit for database schema management
- **Connection**: Neon Database serverless driver for PostgreSQL connections
- **Fallback**: In-memory storage implementation for development/testing

### Database Schema Design
The application uses a relational schema with the following core entities:
- **Users**: Basic user authentication and identification
- **Accounts**: Financial accounts (checking, savings, credit cards) with balances and metadata
- **Transactions**: Financial transactions linked to accounts with categorization
- **Calendar Events**: Financial events (payments, income, reminders) with scheduling
- **Pay Periods**: Recurring income schedule management
- **Notes**: Financial planning and general notes with categorization

### API Architecture
- **Endpoint Structure**: RESTful endpoints under `/api` prefix
- **Data Validation**: Zod schemas for request/response validation
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **File Upload**: Multer middleware for CSV/Excel file processing
- **Mock Authentication**: Simple mock user ID system for development

### External Dependencies

#### Core Runtime Dependencies
- **@neondatabase/serverless**: PostgreSQL serverless driver for Neon Database
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-zod**: Integration between Drizzle schemas and Zod validation

#### UI and Frontend Libraries
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives
- **@tanstack/react-query**: Server state management and caching
- **class-variance-authority**: Type-safe variant handling for components
- **clsx & tailwind-merge**: Utility for conditional CSS classes
- **cmdk**: Command palette and search functionality
- **date-fns**: Date manipulation and formatting

#### Development and Build Tools
- **tsx**: TypeScript execution for development server
- **esbuild**: Fast JavaScript bundler for production
- **vite**: Frontend build tool and development server
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for Replit environment
- **@replit/vite-plugin-cartographer**: Development tools integration

#### File Processing
- **multer**: Multipart form data handling for file uploads
- **connect-pg-simple**: PostgreSQL session store (prepared for session management)

#### Validation and Type Safety
- **zod**: Runtime type validation and schema definition
- **drizzle-zod**: Bridge between database schemas and validation

The application is designed with a clean separation between client and server code, shared type definitions, and a modular component architecture that supports both development and production environments.