import { WebSocket, WebSocketServer } from "ws";
import type { IncomingMessage } from "http";
import type { SharedState } from "./store";

export type WSMessageType = "state" | "text" | "files" | "connected";

export interface WSMessage {
  type: WSMessageType;
  data: SharedState | string | unknown[];
}

class WebSocketManager {
  private wss: WebSocketServer | null = null;
  private clients: Set<WebSocket> = new Set();

  initialize(server: WebSocketServer): void {
    this.wss = server;

    this.wss.on("connection", (ws: WebSocket, _req: IncomingMessage) => {
      this.clients.add(ws);
      console.log(
        `[WebSocket] Client connected. Total clients: ${this.clients.size}`
      );

      ws.on("close", () => {
        this.clients.delete(ws);
        console.log(
          `[WebSocket] Client disconnected. Total clients: ${this.clients.size}`
        );
      });

      ws.on("error", (error) => {
        console.error("[WebSocket] Error:", error);
        this.clients.delete(ws);
      });
    });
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

  getClientCount(): number {
    return this.clients.size;
  }
}

export const wsManager = new WebSocketManager();
