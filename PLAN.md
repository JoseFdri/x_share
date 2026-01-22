# X Share - Local Network File & Text Sharing App

## Overview
A local network app for sharing files and text between computers. Upload files via drag & drop, share text, and access from any device on the network. Delete files after downloading.

## Tech Stack
- **Framework**: Next.js 16+ with App Router (SSR)
- **UI**: Radix UI Themes + Tailwind CSS 4
- **Real-time**: WebSocket via custom server
- **File uploads**: Native Next.js formData API
- **Package Manager**: pnpm

---

## Phase 1: Project Scaffolding ✅ COMPLETE

**Objective**: Set up the Next.js project with all dependencies and configuration.

**Tasks**:
1. ✅ Initialize Next.js project with TypeScript (`create-next-app`)
2. ✅ Install core dependencies (@radix-ui/themes, tailwindcss)
3. ✅ Configure Tailwind CSS 4
4. ✅ Set up TypeScript with strict mode
5. ✅ Create basic app structure (layout.tsx, page.tsx, globals.css)

**Completed Setup**:
- Next.js 16.1.4 with App Router
- React 19.2.3
- Radix UI Themes 3.2.1
- Tailwind CSS 4
- TypeScript 5 (strict mode)
- Path alias: `@/*` → `./src/*`

**Expected Outcome**: Running `pnpm dev` starts the Next.js app. ✅

---

## Phase 2: API Routes & WebSocket ✅ COMPLETE

**Objective**: Create API routes and WebSocket server for real-time updates.

**Tasks**:
1. ✅ Install remaining dependencies: `pnpm add ws uuid && pnpm add -D @types/ws tsx`
2. ✅ Create custom server (server.ts) that:
   - Runs Next.js request handler
   - Sets up WebSocket server on same port
   - Displays local IP addresses on startup
3. ✅ Update package.json scripts for custom server
4. ✅ Create uploads directory on startup
5. ✅ Implement in-memory store for text and file metadata (lib/store.ts)
6. ✅ Create network utility (lib/network.ts) for local IP detection
7. ✅ Create API routes:
   - GET /api/shared - Return current text and file list
   - POST /api/shared - Update shared text
   - POST /api/upload - Handle file uploads with native formData
   - GET /api/download/[id] - Stream file with proper headers
   - DELETE /api/files/[id] - Remove file from disk and store
8. ✅ Broadcast changes via WebSocket when data updates

**Expected Outcome**: API routes respond correctly. Files can be uploaded and downloaded. WebSocket broadcasts work. ✅

---

## Phase 3: Layout & Pages ✅ COMPLETE

**Objective**: Create the SSR-enabled pages and layout.

**Tasks**:
1. ✅ Create root layout with Radix UI Theme provider
2. ✅ Create global styles with Tailwind
3. ✅ Create main page (app/page.tsx) as server component
4. ✅ Create client wrapper for interactive features
5. ✅ Build WebSocket hook for real-time connection (client-side)
6. ✅ Create shared content hook for state management

**Expected Outcome**: Page renders with SSR. WebSocket connects on client hydration. ✅

---

## Phase 4: UI Components ✅ COMPLETE

**Objective**: Build the interactive UI components for sharing content.

**Tasks**:
1. ✅ **ConnectionInfo**: Display server IP address and port for sharing
2. ✅ **TextArea**: Text input that auto-saves and syncs across devices
3. ✅ **DropZone**: Drag & drop file upload area with progress indicator
4. ✅ **FileList**: List files with download and delete buttons

**Expected Outcome**: Full UI renders with all interactive elements working. ✅

---

## Phase 5: Integration & Polish ✅ COMPLETE

**Objective**: Connect all pieces and ensure seamless cross-device experience.

**Tasks**:
1. ✅ Wire up text area to POST /api/shared on change (debounced)
2. ✅ Connect drop zone to POST /api/upload
3. ✅ Implement file download via GET /api/download/[id]
4. ✅ Add delete functionality
5. ✅ Ensure WebSocket broadcasts trigger UI updates
6. ⬜ Test cross-device: text syncs, files upload/download, deletes propagate

**Expected Outcome**: Two devices on the same network can share text and files in real-time.

---

## Files to Create

| File | Purpose | Status |
|------|---------|--------|
| package.json | Dependencies and scripts | ✅ |
| tsconfig.json | TypeScript configuration | ✅ |
| next.config.ts | Next.js configuration | ✅ |
| server.ts | Custom server with WebSocket | ✅ |
| src/lib/store.ts | In-memory data store | ✅ |
| src/lib/network.ts | Get local IP addresses | ✅ |
| src/lib/websocket.ts | WebSocket manager | ✅ |
| src/app/layout.tsx | Root layout with providers | ✅ |
| src/app/page.tsx | Main page (server component) | ✅ |
| src/app/globals.css | Tailwind base styles | ✅ |
| src/app/api/shared/route.ts | Text sharing API | ✅ |
| src/app/api/upload/route.ts | File upload API | ✅ |
| src/app/api/download/[id]/route.ts | File download API | ✅ |
| src/app/api/files/[id]/route.ts | File delete API | ✅ |
| src/components/ClientApp.tsx | Client wrapper component | ✅ |
| src/components/TextArea.tsx | Text sharing component | ✅ |
| src/components/DropZone.tsx | File upload drop zone | ✅ |
| src/components/FileList.tsx | File list with actions | ✅ |
| src/components/ConnectionInfo.tsx | IP address display | ✅ |
| src/hooks/useWebSocket.ts | WebSocket connection hook | ✅ |
| src/hooks/useSharedContent.ts | Shared state management | ✅ |

---

## Verification

1. Start dev server with `pnpm dev`
2. Open http://localhost:3000 in browser
3. Verify IP address is displayed in the UI
4. Enter text and confirm it persists
5. Drag & drop a file and confirm upload succeeds
6. Open the displayed URL from another device on the network
7. Verify text and files appear on second device
8. Download a file on second device
9. Delete the file and verify it disappears on both devices
10. Update text on one device and verify it syncs to the other
