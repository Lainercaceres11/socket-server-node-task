import { Server } from "http";
import { WebSocket, WebSocketServer } from "ws";
type Option = {
  server: Server;
  path?: string;
};

export class WssService {
  private static _instance: WssService;
  private wss: WebSocketServer;
  private constructor(options: Option) {
    const { server, path = "/ws" } = options;
    this.wss = new WebSocket.Server({ server, path });
    this.start();
  }

  static getInstance(): WssService {
    if (!WssService._instance) {
      throw new Error("WssService is not initialized");
    }
    return WssService._instance;
  }

  static initWebServer(options: Option) {
    WssService._instance = new WssService(options);
  }

  public sendMessage(type: string, payload: Object) {
    this.wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({ type, payload }));
      }
    });
  }

  public start() {
    this.wss.on("connection", (ws: WebSocket) => {
      console.log("Client connected");

      ws.on("close", () => console.log("client disconnected"));
    });
  }
}
