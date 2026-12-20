"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { scroll } from "framer-motion";

export function ParallaxPhoto({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = ref.current;
    const image = layer.current;
    if (!target || !image) return;

    const desktop = window.matchMedia("(min-width: 64rem) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let stop: (() => void) | undefined;

    const syncParallax = () => {
      stop?.();
      stop = undefined;
      if (!desktop.matches) {
        image.style.removeProperty("transform");
        return;
      }
      stop = scroll((progress: number) => {
        image.style.transform = `translate3d(0, ${progress * 36 - 18}%, 0)`;
      }, { target, offset: ["start end", "end start"] });
    };

    syncParallax();
    desktop.addEventListener("change", syncParallax);
    return () => {
      desktop.removeEventListener("change", syncParallax);
      stop?.();
    };
  }, []);

  return (
    <div ref={ref} className="relative h-[clamp(280px,40vw,560px)] overflow-hidden bg-surface-1">
      <div ref={layer} className="absolute inset-x-0 inset-y-0 lg:-inset-y-[30%]">
        <Image src={src} alt={alt} fill priority unoptimized sizes="100vw" className="object-cover" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-(--scrim) via-transparent to-transparent" />
    </div>
  );
}
