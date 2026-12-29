import { useEffect } from 'react';

/** Keeps the phone screen on: players talk or mime for a whole turn without touching it. */
export function useWakeLock() {
  useEffect(() => {
    let lock: WakeLockSentinel | undefined;
    let done = false;
    const acquire = async () => {
      if (document.visibilityState !== 'visible') return;
      try {
        const l = await navigator.wakeLock?.request('screen');
        if (done) l?.release();
        else lock = l;
      } catch {
        // refused (battery saver, unsupported): the game works without it
      }
    };
    acquire();
    // the browser drops the lock whenever the tab is hidden
    document.addEventListener('visibilitychange', acquire);
    return () => {
      done = true;
      document.removeEventListener('visibilitychange', acquire);
      lock?.release();
    };
  }, []);
}
