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

  // Set up WebSocket server
  const wss = new WebSocketServer({ server, path: "/ws" });
  wsManager.initialize(wss);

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
