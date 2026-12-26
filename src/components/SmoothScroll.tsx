"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useDevice } from "@/components/DeviceProvider";

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const { device, input, ready } = useDevice();

  useEffect(() => {
    if (!ready) return;

    // Respect prefers-reduced-motion globally
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    // Disable Lenis smooth-wheel hijacking on mobile, tablet, and touch devices
    // so touch momentum stays strictly native.
    if (device === "mobile" || device === "tablet" || input === "touch") {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      syncTouch: false,
    });

    let frameId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };
    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [device, input, ready]);

  return <>{children}</>;
}
