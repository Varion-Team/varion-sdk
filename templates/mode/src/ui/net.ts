// The game supplies emit. The page supplies trigger for incoming events.
import type { ClientToUi, UiToClient } from '../shared/events';

type Listener = (...args: unknown[]) => void;

interface PageBridge {
  emit?: (name: string, ...args: unknown[]) => void;
  trigger?: (name: string, ...args: unknown[]) => void;
}

declare global {
  interface Window {
    varion?: PageBridge;
  }
}

const bridge: PageBridge = (window.varion ??= {});
const nativeEmit = typeof bridge.emit === 'function' ? bridge.emit.bind(bridge) : null;
const listeners = new Map<string, Set<Listener>>();

bridge.trigger = (name, ...args) => {
  for (const listener of listeners.get(name) ?? []) {
    try {
      listener(...args);
    } catch (error) {
      console.error(error);
    }
  }
};

export const inGame = nativeEmit !== null;

export function emitClient<K extends keyof UiToClient>(name: K, ...args: UiToClient[K]): void {
  if (nativeEmit) nativeEmit(name, ...args);
  else console.info('[page ->]', name, ...args);
}

export function onClient<K extends keyof ClientToUi>(
  name: K,
  handler: (...args: ClientToUi[K]) => void,
): () => void {
  const handlers = listeners.get(name) ?? new Set<Listener>();
  const listener = handler as Listener;
  handlers.add(listener);
  listeners.set(name, handlers);
  return () => {
    handlers.delete(listener);
    if (!handlers.size && listeners.get(name) === handlers) listeners.delete(name);
  };
}

export function simulate<K extends keyof ClientToUi>(name: K, ...args: ClientToUi[K]): void {
  bridge.trigger?.(name, ...args);
}
