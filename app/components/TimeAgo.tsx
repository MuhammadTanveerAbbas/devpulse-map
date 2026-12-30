'use client';

import { useState, useEffect } from 'react';

function calcTimeAgo(unixTs: number, nowSec: number): string {
  const diff = nowSec - unixTs;
  if (diff < 0) return 'just now';
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function TimeAgo({ timestamp }: { timestamp: number }) {
  // The label depends on the current time, so it is rendered after mount.
  // This prevents the server and client HTML from disagreeing.
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setLabel(calcTimeAgo(timestamp, Math.floor(Date.now() / 1000)));
    const timeout = setTimeout(update, 0);
    const interval = setInterval(update, 60_000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, [timestamp]);

  return (
    <time dateTime={new Date(timestamp * 1000).toISOString()}>
      {label ?? ''}
    </time>
  );
}
