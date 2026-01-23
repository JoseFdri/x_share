# X Share

A local network file and text sharing application that enables real-time sharing between devices on the same network.

## Features

- Share files and text between devices on the same local network
- Real-time synchronization via WebSocket
- Drag-and-drop file uploads
- No cloud storage required - everything stays on your network

## Tech Stack

- **Framework**: Next.js 16+ with App Router
- **UI**: Radix UI Themes + Tailwind CSS 4
- **Real-time**: WebSocket
- **Language**: TypeScript 5 (strict mode)
- **Package Manager**: pnpm

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Usage

### Host and Client Architecture

X Share uses a host-client model:

- **Host**: The device running the X Share server. All uploaded files are stored on the host machine in the `uploads/` directory.
- **Clients**: Any device on the same local network that connects to the host via browser.

### Setting Up the Host

1. Run X Share on your host device:
   ```bash
   pnpm dev
   ```
2. Note the local IP address displayed (e.g., `http://192.168.1.100:3000`)
3. All files shared by clients will be stored in `./uploads/` on the host

### Connecting Clients

1. Ensure the client device is on the same local network as the host
2. Open a browser and navigate to the host's IP address (e.g., `http://192.168.1.100:3000`)
3. The client is now connected and can share/receive files and text

### Sharing Files

1. Drag and drop files into the drop zone, or click to browse
2. Files are uploaded to the host's `uploads/` directory
3. All connected clients can download the shared files

### Sharing Text

1. Type or paste text into the text area
2. Content syncs in real-time to all connected devices
3. Copy shared text from any device on the network

### File Storage

- All files are stored locally on the host machine in `./uploads/`
- Files persist until manually deleted from the host
- No data is sent to external servers

## Development Commands

```bash
pnpm dev        # Start development server
pnpm build      # Build for production
pnpm start      # Run production server
pnpm lint       # Run ESLint
```

## Project Structure

```
src/
├── app/           # App Router pages and layouts
│   └── api/       # API routes (shared, upload, download, files)
├── components/    # React components
├── hooks/         # Custom React hooks
└── lib/           # Utilities and helpers
```
