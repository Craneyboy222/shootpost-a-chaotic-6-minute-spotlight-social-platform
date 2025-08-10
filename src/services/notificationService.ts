import { logger } from '../logger';
import WebSocket from 'ws';

export class NotificationService {
  private clients = new Map<number, WebSocket>();

  public addClient(userId: number, ws: WebSocket) {
    this.clients.set(userId, ws);
  }

  public removeClient(userId: number) {
    this.clients.delete(userId);
  }

  public notifyUser(userId: number, message: string) {
    const client = this.clients.get(userId);
    if (client && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({ message }));
    } else {
      logger.warn(`User ${userId} is not connected`);
    }
  }
}