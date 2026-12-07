import Link from "next/link";
import { site } from "@/content/site";

export function LogoMark({ size = 30, light = false }: { size?: number; light?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="qmark" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2450E6" />
          <stop offset="1" stopColor="#16A5C9" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={light ? "#1C3157" : "#0B1B33"} />
      <circle cx="15" cy="15" r="7.2" stroke="url(#qmark)" strokeWidth="3.2" />
      <path d="M19.6 19.6 25 25" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label={`${site.name} home`} className="d-inline-flex align-items-center gap-2" style={{ color: light ? "#fff" : "var(--q-ink)" }}>
      <LogoMark light={light} />
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.28rem", letterSpacing: "-0.04em" }}>
        {site.name.toLowerCase()}
      </span>
    </Link>
  );
}
