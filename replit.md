# DeckDraft - AI-Powered Presentation Generator

## Overview

DeckDraft is a full-stack web application that generates professional PowerPoint presentations using AI. Tagline: "Your Quick and Easy Slides Maker. The ChatGPT of Slides." Users enter a topic, and the system automatically creates executive-ready .pptx files through an agentic architecture that combines LLM reasoning with deterministic Python-based slide generation.

The application follows a multi-agent workflow where:
1. A Planner Agent creates slide outlines
2. A Content Agent writes slide text and speaker notes
3. A QA Agent validates quality standards
4. A Python generator creates the final .pptx file using python-pptx

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state with automatic polling for pending presentations
- **Styling**: Tailwind CSS with shadcn/ui component library (New York style variant)
- **Animations**: Framer Motion for smooth transitions
- **Build Tool**: Vite with path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` defines all database tables
- **API Pattern**: RESTful endpoints defined in `shared/routes.ts` with Zod validation
- **Build Process**: Custom esbuild script that bundles server dependencies for faster cold starts

### AI Agent System
- **LLM Provider**: OpenAI via Replit AI Integrations (environment variables handle auth)
- **Agent Pattern**: Prompt IR (Intermediate Representation) architecture where:
  - LLMs output structured JSON for slide data
  - Python (python-pptx) handles all PowerPoint rendering
  - Slides follow consulting-grade standards (max 5 bullets, 12 words per bullet)
- **Generation Flow**: Background async processing with status polling (pending → generating → completed/failed)

### File Generation
- **Output Directory**: `generated/` folder stores created .pptx files
- **Generator**: Python script (`server/generator.py`) using python-pptx library
- **Slide Layouts**: Title, Content, and Section layouts with speaker notes support

### Key Design Decisions
1. **Separation of LLM and Rendering**: LLMs only produce structured JSON; Python handles all formatting to ensure consistent, professional output
2. **Background Processing**: Presentation generation runs async to prevent blocking the API
3. **Shared Types**: `shared/` directory contains schema and route definitions used by both frontend and backend
4. **Polling for Updates**: Frontend polls every 2 seconds when presentations are in progress

## External Dependencies

### Database
- **PostgreSQL**: Primary database accessed via `DATABASE_URL` environment variable
- **Drizzle ORM**: Schema management with `drizzle-kit push` for migrations

### AI Services
- **OpenAI API**: Accessed through Replit AI Integrations
  - `AI_INTEGRATIONS_OPENAI_API_KEY`: API key
  - `AI_INTEGRATIONS_OPENAI_BASE_URL`: Base URL for API calls
- **Models Used**: GPT for text generation, gpt-image-1 for image generation (in replit_integrations)

### Key NPM Packages
- **Frontend**: React, TanStack Query, shadcn/ui (Radix primitives), Framer Motion, date-fns
- **Backend**: Express, Drizzle ORM, Zod, OpenAI SDK, python-pptx (via Python subprocess)
- **Build**: Vite, esbuild, tsx

### Python Dependencies
- **python-pptx**: PowerPoint file generation (runs as subprocess from Node.js)

### Replit Integrations
Located in `server/replit_integrations/`:
- **Batch Processing**: Rate-limited LLM batch operations with retry logic
- **Chat**: Conversation persistence with streaming responses
- **Image Generation**: OpenAI image generation utilities