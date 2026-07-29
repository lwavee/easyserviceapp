"use client";

import { usePathname } from "next/navigation";

export default function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  return (
    <main className={isAdmin ? "flex-1" : "flex-1 pt-[76px] pb-16 md:pb-0"}>
      {children}
    </main>
  );
}
