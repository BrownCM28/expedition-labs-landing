"use client";

import { useEffect, useRef } from "react";
import { drawArt, type ArtVariant } from "@/lib/terrain";

type Props = { variant: ArtVariant; className?: string };

// Decorative canvas art. Redraws when its size changes and once fonts load.
export function TerrainArt({ variant, className }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = JSON.stringify(variant);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const v = JSON.parse(key) as ArtVariant;
    let active = true;
    const draw = () => {
      if (active) drawArt(canvas, v);
    };
    // ResizeObserver fires after layout, including once on observe.
    const ro = new ResizeObserver(draw);
    ro.observe(canvas);
    document.fonts?.ready.then(draw);
    return () => {
      active = false;
      ro.disconnect();
    };
  }, [key]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
