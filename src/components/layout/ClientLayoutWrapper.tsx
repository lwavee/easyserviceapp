"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useIsApp } from "@/lib/useIsApp";
import OfflineScreen from "@/components/ui/OfflineScreen";

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const isApp = useIsApp();

  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsOnline(navigator.onLine);

      const handleOnline = () => setIsOnline(true);
      const handleOffline = () => setIsOnline(false);

      window.addEventListener("online", handleOnline);
      window.addEventListener("offline", handleOffline);

      return () => {
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
      };
    }
  }, []);

  if (isApp && !isOnline) {
    return <OfflineScreen onRetry={() => setIsOnline(navigator.onLine)} />;
  }

  return (
    <main
      className={
        isAdmin
          ? "flex-1"
          : isApp
          ? "flex-1 pt-0 pb-16 md:pb-0"
          : "flex-1 pt-[76px] pb-16 md:pb-0"
      }
    >
      {children}
    </main>
  );
}
