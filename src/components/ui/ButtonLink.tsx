import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "dark" | "secondary" | "light" | "ghost-light";
  size?: "md" | "sm";
  arrow?: boolean;
  className?: string;
};

export default function ButtonLink({ href, children, variant = "primary", size = "md", arrow = true, className = "" }: Props) {
  return (
    <Link href={href} className={`q-btn q-btn--${variant} ${size === "sm" ? "q-btn--sm" : ""} ${className}`}>
      {children}
      {arrow && <ArrowRight size={17} aria-hidden="true" />}
    </Link>
  );
}
