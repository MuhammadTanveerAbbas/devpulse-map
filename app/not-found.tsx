import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "404: Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-[10px] tracking-[0.3em] uppercase text-[var(--ds-gray-500)] mb-3">
          DevPulse · Signal lost
        </div>
        <h1 className="text-7xl sm:text-8xl font-bold text-[var(--accent-primary)] tabular-nums leading-none m-0">404</h1>
        <p className="mt-4 text-sm text-[var(--ds-gray-700)]">
          This page is not on the map.
        </p>
        <p className="mt-1 text-xs text-[var(--ds-gray-500)]">
          The address may be wrong or the page may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-lg border border-[var(--accent-primary)] text-[var(--accent-primary)] text-xs uppercase tracking-widest hover:bg-[rgba(59,130,246,0.08)] transition-colors"
        >
          <span aria-hidden="true">←</span> Back to the dashboard
        </Link>
      </div>
    </main>
  );
}
