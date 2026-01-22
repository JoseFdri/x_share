# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

X Share is a local network file and text sharing application built with Next.js 16 and React 19. It enables real-time sharing between devices on the same network via WebSocket communication.

## Tech Stack

- **Framework**: Next.js 16+ with App Router (SSR)
- **UI**: Radix UI Themes + Tailwind CSS 4
- **Real-time**: WebSocket via custom server (planned)
- **File uploads**: multer (planned)
- **Language**: TypeScript 5 (strict mode)
- **Package Manager**: pnpm

## Development Commands

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm start      # Run production server
pnpm lint       # Run ESLint
```

## Architecture

The project follows Next.js App Router conventions:

- `src/app/` - App Router pages and layouts
- `src/app/api/` - API routes (planned: shared, upload, download, files)
- `components/` - React components (planned: ClientApp, TextArea, DropZone, FileList, ConnectionInfo)
- `hooks/` - Custom React hooks (planned: useWebSocket, useSharedContent)
- `lib/` - Utilities (planned: store, network)

Path alias: `@/*` maps to `./src/*`

## Development Phases (from PLAN.md)

The project is in early scaffolding phase. Planned phases:
1. Project scaffolding (current)
2. API routes & WebSocket server
3. Layout & pages with SSR
4. UI components for file/text sharing
5. Integration & cross-device testing

## React/Next.js Best Practices

Follow the Vercel React Best Practices in `.claude/skills/vercel-react-best-practices/AGENTS.md`. Key priorities:

### Critical
- Eliminate request waterfalls - use `Promise.all()` for independent operations
- Avoid barrel file imports - import directly from source files
- Use `next/dynamic` for heavy components

### High Priority
- Authenticate Server Actions like API routes
- Use `React.cache()` for per-request deduplication
- Minimize serialization at RSC boundaries - only pass needed fields

### Medium Priority
- Use SWR for client-side data fetching with automatic deduplication
- Use functional `setState` updates to prevent stale closures
- Use lazy state initialization for expensive computations

## Skills Available

- **web-design-guidelines**: Review UI code against Web Interface Guidelines. Trigger with "review my UI", "check accessibility", or "audit design"
- **vercel-react-best-practices**: React/Next.js performance optimization rules with 45+ specific patterns
