'use client';

import { useEffect } from 'react';

/**
 * Suppresses Firebase SDK internal console errors from triggering
 * the Next.js error overlay in development mode.
 * These errors are already handled gracefully in our code via timeouts.
 */
export default function FirebaseErrorSuppressor() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return;

    const originalError = console.error;
    const originalWarn = console.warn;

    console.error = (...args) => {
      const msg = args[0];
      if (typeof msg === 'string' && (
        msg.includes('@firebase/firestore') ||
        msg.includes('FirebaseError') ||
        msg.includes('Cloud Firestore') ||
        msg.includes('PERMISSION_DENIED') ||
        msg.includes('Could not reach Cloud Firestore') ||
        msg.includes('client is offline') ||
        msg.includes('Failed to get document')
      )) {
        // Downgrade to warn so it doesn't trigger the error overlay
        originalWarn.call(console, '[Firebase - suppressed]', ...args);
        return;
      }
      originalError.apply(console, args);
    };

    return () => {
      console.error = originalError;
      console.warn = originalWarn;
    };
  }, []);

  return null;
}
