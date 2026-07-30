"use client";

import { useState, useEffect } from "react";
import { Capacitor } from "@capacitor/core";

export function useIsApp() {
  const [isApp, setIsApp] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isNative = Capacitor.isNativePlatform();
      const isUrlApp = new URLSearchParams(window.location.search).get("app") === "true";
      setIsApp(isNative || isUrlApp);
    }
  }, []);

  return isApp;
}
