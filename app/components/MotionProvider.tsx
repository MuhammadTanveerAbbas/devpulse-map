'use client';

import { MotionConfig } from 'framer-motion';

// Framer Motion does not follow prefers-reduced-motion by itself.
// reducedMotion="user" disables transforms and shortens motion when the OS asks for it.
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
