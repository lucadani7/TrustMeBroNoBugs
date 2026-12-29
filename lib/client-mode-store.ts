/**
 * Remembers whether the client is watching, so a refresh in the middle of a
 * call does not reveal everything. Lasts until the tab is closed.
 */

const STORAGE_KEY = "client-is-watching";

const listeners = new Set<() => void>();
/** Undefined until storage has been read. Also the fallback when it is blocked. */
let isWatching: boolean | undefined;

function readStorage(): boolean {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function getClientMode(): boolean {
  isWatching ??= readStorage();
  return isWatching;
}

/** The server always sends the innocent version, so nothing leaks before hydration. */
export function getServerClientMode(): boolean {
  return true;
}

export function setClientMode(next: boolean): void {
  isWatching = next;
  try {
    sessionStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // Storage is blocked. The mode still works until the next refresh.
  }
  listeners.forEach((listener) => listener());
}

export function subscribeToClientMode(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
