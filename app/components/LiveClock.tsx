'use client';

import { useEffect, useState } from 'react';

function detectTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  } catch {
    return 'UTC';
  }
}

let cachedTz: string | null = null;

function getTimezone(): string {
  if (cachedTz === null) cachedTz = detectTimezone();
  return cachedTz;
}

function formatTime(date: Date, tz: string): string {
  try {
    return date.toLocaleString('en-US', {
      timeZone: tz,
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZoneName: 'short',
    });
  } catch {
    return date.toUTCString();
  }
}

export default function LiveClock() {
  // Rendered only after mount, so the server HTML and the first client
  // render match (the server cannot know the visitor's time or timezone).
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    const timeout = setTimeout(tick, 0);
    const interval = setInterval(tick, 1000);
    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  if (!now) {
    return (
      <span className="text-[10px] text-[var(--ds-gray-500)] font-mono tabular-nums" aria-hidden="true">
        &nbsp;
      </span>
    );
  }

  return (
    <span className="text-[10px] text-[var(--ds-gray-500)] font-mono tabular-nums">
      <time dateTime={now.toISOString()}>{formatTime(now, getTimezone())}</time>
    </span>
  );
}
