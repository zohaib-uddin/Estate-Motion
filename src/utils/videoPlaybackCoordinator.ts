type PauseListener = (activePlayerId: string) => void;

const listeners = new Set<PauseListener>();

export function subscribeVideoPlay(listener: PauseListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function announceVideoPlay(activePlayerId: string): void {
  listeners.forEach((listener) => {
    try {
      listener(activePlayerId);
    } catch {
      // Ignore individual listener errors
    }
  });
}
