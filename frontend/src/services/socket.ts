import { io, Socket } from 'socket.io-client';
import { useAuthStore } from '../store/useAuthStore';

class SocketService {
  private socket: Socket | null = null;

  connect() {
    const { accessToken } = useAuthStore.getState();
    if (!accessToken || this.socket?.connected) return;

    this.socket = io('http://localhost:3000', {
      auth: {
        token: accessToken,
      },
    });

    this.socket.on('connect', () => {
      console.log('Connected to WebSocket');
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from WebSocket');
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  getSocket() {
    return this.socket;
  }

  emit(event: string, data: any) {
    this.socket?.emit(event, data);
  }

  on(event: string, callback: (...args: any[]) => void) {
    this.socket?.on(event, callback);
  }

  off(event: string) {
    this.socket?.off(event);
  }
}

export const socketService = new SocketService();
