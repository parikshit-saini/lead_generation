"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Honour the user's reduced-motion setting for all Framer Motion animations. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
