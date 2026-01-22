import { createServer } from "http";
import { parse } from "url";
import next from "next";
import { WebSocketServer } from "ws";
import { mkdirSync, existsSync } from "fs";
import { join } from "path";

import { getLocalIPAddresses, getPrimaryLocalIP } from "./src/lib/network";
import { wsManager } from "./src/lib/websocket";
import { store } from "./src/lib/store";

const dev = process.env.NODE_ENV !== "production";
const hostname = "0.0.0.0";
const port = parseInt(process.env.PORT || "3000", 10);

// Create uploads directory
const uploadsDir = join(process.cwd(), "uploads");
if (!existsSync(uploadsDir)) {
  mkdirSync(uploadsDir, { recursive: true });
  console.log("[Server] Created uploads directory");
}

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => {
    const parsedUrl = parse(req.url!, true);
    handle(req, res, parsedUrl);
  });

  // Set up WebSocket server (noServer mode for manual upgrade handling)
  const wss = new WebSocketServer({ noServer: true });
  wsManager.initialize(wss);

  // Get Next.js upgrade handler for HMR
  const nextUpgradeHandler = app.getUpgradeHandler();
  console.log("[Server] Next.js upgrade handler available:", !!nextUpgradeHandler);

  // Handle WebSocket upgrades
  server.on("upgrade", (req, socket, head) => {
    const { pathname } = parse(req.url!, true);

    if (pathname === "/ws") {
      // Handle app WebSocket
      wss.handleUpgrade(req, socket, head, (ws) => {
        wss.emit("connection", ws, req);
      });
    } else if (nextUpgradeHandler) {
      // Let Next.js handle HMR and other upgrades
      nextUpgradeHandler(req, socket, head);
    }
  });

  // Handle incoming WebSocket messages from clients
  wsManager.onMessage((message) => {
    if (message.type === "text" && typeof message.data === "string") {
      store.setText(message.data);
    } else if (message.type === "file-added" && message.data) {
      const fileData = message.data as unknown as { id: string; name: string; size: number; mimeType: string; uploadedAt: string };
      store.addFileFromMetadata({
        id: fileData.id,
        name: fileData.name,
        size: fileData.size,
        mimeType: fileData.mimeType,
        uploadedAt: new Date(fileData.uploadedAt),
      });
    } else if (message.type === "file-deleted" && typeof message.data === "string") {
      store.removeFile(message.data);
    }
  });

  // Subscribe to store changes and broadcast
  store.subscribe(() => {
    wsManager.broadcastState(store.getState());
  });

  server.listen(port, hostname, () => {
    console.log("\n----------------------------------------");
    console.log("  X Share - Local Network File Sharing");
    console.log("----------------------------------------\n");

    console.log(`  Mode: ${dev ? "Development" : "Production"}`);
    console.log(`  Local: http://localhost:${port}\n`);

    const primaryIP = getPrimaryLocalIP();
    if (primaryIP) {
      console.log(`  Network: http://${primaryIP}:${port}`);
    }

    const addresses = getLocalIPAddresses();
    if (addresses.length > 1) {
      console.log("\n  All network interfaces:");
      addresses.forEach(({ name, address }) => {
        console.log(`    ${name}: http://${address}:${port}`);
      });
    }

    console.log("\n----------------------------------------\n");
  });
});
