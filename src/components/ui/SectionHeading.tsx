import type { ReactNode } from "react";
import Reveal from "./Reveal";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
};

export default function SectionHeading({ eyebrow, title, intro, align = "left", as = "h2", className = "" }: Props) {
  const H = as;
  const center = align === "center";
  return (
    <Reveal className={`${center ? "text-center mx-auto" : ""} ${className}`}>
      <div style={{ maxWidth: center ? 760 : 680, marginInline: center ? "auto" : undefined }}>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <H className="display-2 mb-3">{title}</H>
        {intro && <p className="lead-text mb-0">{intro}</p>}
      </div>
    </Reveal>
  );
}
