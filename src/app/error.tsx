'use client';

import { useEffect } from 'react';

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Keep client-side error logging available during development.
    console.error(error);
  }, [error]);

  return (
    <main style={{ padding: 24 }}>
      <h1>Something went wrong</h1>
      <p>Please try again.</p>
      <button type="button" onClick={reset}>
        Retry
      </button>
    </main>
  );
}
