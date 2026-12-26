"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type DeviceClass = "mobile" | "tablet" | "laptop" | "desktop";
export type InputType = "touch" | "mouse";
export type Orientation = "portrait" | "landscape";

export interface DeviceInfo {
  device: DeviceClass;
  input: InputType;
  orientation: Orientation;
  isTouch: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isLaptop: boolean;
  ready: boolean;
}

const DEFAULT_DEVICE_INFO: DeviceInfo = {
  device: "desktop",
  input: "mouse",
  orientation: "landscape",
  isTouch: false,
  isMobile: false,
  isTablet: false,
  isLaptop: false,
  ready: false,
};

const DeviceContext = createContext<DeviceInfo>(DEFAULT_DEVICE_INFO);

function detectDevice(): DeviceInfo {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const isCoarse = window.matchMedia("(pointer: coarse)").matches;
  const orientation: Orientation = height >= width ? "portrait" : "landscape";
  const input: InputType = isCoarse ? "touch" : "mouse";

  let device: DeviceClass;
  if (width <= 767) {
    device = "mobile";
  } else if (
    (width >= 768 && width <= 1023) ||
    (isCoarse && width <= 1180 && orientation === "portrait")
  ) {
    device = "tablet";
  } else if (width >= 1024 && height <= 780) {
    device = "laptop";
  } else {
    device = "desktop";
  }

  return {
    device,
    input,
    orientation,
    isTouch: isCoarse,
    isMobile: device === "mobile",
    isTablet: device === "tablet",
    isLaptop: device === "laptop",
    ready: true,
  };
}

export function DeviceProvider({ children }: { children: React.ReactNode }) {
  const [info, setInfo] = useState<DeviceInfo>(DEFAULT_DEVICE_INFO);

  useEffect(() => {
    let resizeTimer = 0;

    const apply = () => {
      const next = detectDevice();
      const root = document.documentElement;
      root.setAttribute("data-device", next.device);
      root.setAttribute("data-input", next.input);
      root.setAttribute("data-orientation", next.orientation);
      setInfo(next);
    };

    const debouncedApply = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(apply, 100);
    };

    apply();

    const pointerMq = window.matchMedia("(pointer: coarse)");
    window.addEventListener("resize", debouncedApply, { passive: true });
    window.addEventListener("orientationchange", apply, { passive: true });
    pointerMq.addEventListener("change", apply);

    return () => {
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", debouncedApply);
      window.removeEventListener("orientationchange", apply);
      pointerMq.removeEventListener("change", apply);
    };
  }, []);

  return (
    <DeviceContext.Provider value={info}>{children}</DeviceContext.Provider>
  );
}

export function useDevice(): DeviceInfo {
  return useContext(DeviceContext);
}
