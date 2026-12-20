import type { ReactNode } from "react";

export function Eyebrow({ children, light }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow${light ? " eyebrow-light" : ""}`}>{children}</p>;
}

export function Cta({
  href,
  color,
  children,
}: {
  href: string;
  color: "navy" | "red" | "light";
  children: ReactNode;
}) {
  return (
    <a className={`cta cta-${color}`} href={href}>
      {children}
    </a>
  );
}

/** Dot-matrix highlighted word, as in "A NEW kind of…" on the reference. */
export function PixelMark({ children }: { children: ReactNode }) {
  return <span className="pixel-mark">{children}</span>;
}
