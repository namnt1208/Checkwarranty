# WarrantyGuard

## Overview

WarrantyGuard is a warranty management application that allows users to upload product invoices, automatically extract warranty information using AI, and track warranty expiry dates. The system uses OCR and AI-powered extraction to identify serial numbers, purchase dates, and calculate warranty expiration from uploaded PDF or image files.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight React router)
- **State Management**: TanStack React Query for server state and caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens (CSS variables for theming)
- **Animations**: Framer Motion for smooth transitions and animations
- **File Handling**: react-dropzone for drag-and-drop file uploads

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES Modules
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for validation
- **File Processing**: Multer for multipart form-data handling (invoice uploads)
- **PDF Parsing**: pdf-parse library for extracting text from PDF documents

### Data Storage
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` - contains warranty and chat message tables
- **Migrations**: Drizzle Kit for database migrations (`drizzle-kit push`)

### AI Integration
- **Provider**: OpenAI API (via Replit AI Integrations)
- **Use Cases**: 
  - Extracting warranty information from invoice text/images
  - Chat functionality for conversational features
  - Image generation capabilities
- **Batch Processing**: Utility module with rate limiting and retry logic for bulk AI operations

### Key Data Models
- **Warranties**: Stores serial number, product name, invoice date, warranty period, expiry date, and extracted data
- **Conversations/Messages**: Chat history storage for AI assistant features

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/   # UI components
│       ├── hooks/        # Custom React hooks
│       ├── pages/        # Route pages (Dashboard, Upload, Verify)
│       └── lib/          # Utilities and query client
├── server/           # Express backend
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Database operations
│   └── replit_integrations/  # AI service modules
├── shared/           # Shared types and schemas
│   ├── schema.ts     # Drizzle database schema
│   └── routes.ts     # API route definitions with Zod
└── migrations/       # Database migrations
```

## External Dependencies

### Database
- **PostgreSQL**: Primary database accessed via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### AI Services
- **OpenAI API**: Configured via `AI_INTEGRATIONS_OPENAI_API_KEY` and `AI_INTEGRATIONS_OPENAI_BASE_URL` environment variables
- Used for invoice text extraction, chat responses, and image generation

### Key NPM Packages
- `express`: Web server framework
- `drizzle-orm` / `drizzle-zod`: Database ORM and validation
- `@tanstack/react-query`: Data fetching and caching
- `pdf-parse`: PDF text extraction
- `multer`: File upload handling
- `openai`: OpenAI API client
- `date-fns`: Date manipulation utilities
- `zod`: Schema validation