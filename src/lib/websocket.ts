import { WebSocket, WebSocketServer } from "ws";
import type { IncomingMessage } from "http";
import type { SharedState } from "./store";

export type WSMessageType = "state" | "text" | "files" | "connected" | "file-added" | "file-deleted" | "client-count";

export interface WSMessage {
  type: WSMessageType;
  data: SharedState | string | unknown[];
}

type MessageHandler = (message: WSMessage) => void;

class WebSocketManager {
  private wss: WebSocketServer | null = null;
  private clients: Set<WebSocket> = new Set();
  private messageHandler: MessageHandler | null = null;

  initialize(server: WebSocketServer): void {
    this.wss = server;

    this.wss.on("connection", (ws: WebSocket, _req: IncomingMessage) => {
      this.clients.add(ws);
      console.log(
        `[WebSocket] Client connected. Total clients: ${this.clients.size}`
      );
      this.broadcastClientCount();

      ws.on("message", (data) => {
        try {
          const message = JSON.parse(data.toString()) as WSMessage;
          this.messageHandler?.(message);
        } catch (error) {
          console.error("[WebSocket] Failed to parse message:", error);
        }
      });

      ws.on("close", () => {
        this.clients.delete(ws);
        console.log(
          `[WebSocket] Client disconnected. Total clients: ${this.clients.size}`
        );
        this.broadcastClientCount();
      });

      ws.on("error", (error) => {
        console.error("[WebSocket] Error:", error);
        this.clients.delete(ws);
        this.broadcastClientCount();
      });
    });
  }

  onMessage(handler: MessageHandler): void {
    this.messageHandler = handler;
  }

  broadcast(message: WSMessage): void {
    const payload = JSON.stringify(message);

    for (const client of this.clients) {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    }
  }

  broadcastState(state: SharedState): void {
    this.broadcast({ type: "state", data: state });
  }

  broadcastClientCount(): void {
    this.broadcast({ type: "client-count", data: this.clients.size });
  }

  getClientCount(): number {
    return this.clients.size;
  }
}

// Use globalThis to ensure the same wsManager instance across all module contexts
const globalWs = globalThis as typeof globalThis & {
  __xshare_wsManager?: WebSocketManager;
};

if (!globalWs.__xshare_wsManager) {
  globalWs.__xshare_wsManager = new WebSocketManager();
}

export const wsManager = globalWs.__xshare_wsManager;
