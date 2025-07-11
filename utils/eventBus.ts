import { EventMap } from '@/type/event-bus.d';

type EventKey = keyof EventMap;
type EventHandler<K extends EventKey> = EventMap[K];

class TypedEventBus {
  private handlers: Map<string, Set<Function>> = new Map();

  on<K extends EventKey>(event: K, handler: EventHandler<K>) {
    if (!this.handlers.has(event)) {
      this.handlers.set(event, new Set());
    }
    this.handlers.get(event)!.add(handler);
    uni.$on(event, handler as (...args: any[]) => void);
  }

  off<K extends EventKey>(event: K, handler?: EventHandler<K>) {
    if (!handler) {
      const set = this.handlers.get(event);
      set?.forEach((h) => uni.$off(event, h as (...args: any[]) => void));
      this.handlers.delete(event);
    } else {
      this.handlers.get(event)?.delete(handler);
      uni.$off(event, handler as (...args: any[]) => void);
    }
  }

  emit<K extends EventKey>(event: K, ...args: Parameters<EventHandler<K>>) {
    uni.$emit(event, ...args);
  }

  clear() {
    this.handlers.forEach((set, event) => {
      set.forEach((fn) => uni.$off(event, fn as (...args: any[]) => void));
    });
    this.handlers.clear();
  }
}

const eventBus = new TypedEventBus();
export default eventBus;
