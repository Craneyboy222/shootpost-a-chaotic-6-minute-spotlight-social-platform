type EventCallback = (...args: any[]) => void;

interface EventListeners {
  [event: string]: EventCallback[];
}

class EventEmitter {
  private listeners: EventListeners = {};

  on(event: string, callback: EventCallback) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event].push(callback);
  }

  emit(event: string, ...args: any[]) {
    if (this.listeners[event]) {
      this.listeners[event].forEach(callback => callback(...args));
    }
  }
}

export default EventEmitter;