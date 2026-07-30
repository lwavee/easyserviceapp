"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Smartphone, X, CheckCircle, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsApp } from "@/lib/useIsApp";

export default function DownloadAppBanner() {
  const pathname = usePathname();
  const isApp = useIsApp();
  const [isVisible, setIsVisible] = useState(true);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(display-mode: standalone)").matches;
  });
  const [showTroubleshootModal, setShowTroubleshootModal] = useState(false);

  useEffect(() => {
    // Listen for PWA install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    // Trigger direct mobile APK download
    const link = document.createElement("a");
    link.href = "/easyservice-mobile.apk";
    link.download = "easyservice-mobile.apk";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
          setDeferredPrompt(null);
          setIsInstalled(true);
        }
      } catch (_err) {
        setShowTroubleshootModal(true);
      }
    } else {
      setShowTroubleshootModal(true);
    }
  };

  if (isApp || pathname?.startsWith("/admin") || !isVisible || isInstalled) return null;

  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900 border-t border-blue-500/30 text-white p-3.5 md:p-4 shadow-2xl">
        <div className="container mx-auto px-4 flex items-center justify-between gap-4 max-w-6xl">
          {/* Left Side: App Icon & Info */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-400 text-white flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
              <Smartphone size={22} className="stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-sm md:text-base text-white tracking-tight flex items-center gap-1.5">
                  Easy Service App{" "}
                  <span className="bg-blue-500/20 text-blue-300 text-[10px] font-bold px-2 py-0.5 rounded-full border border-blue-500/30">
                    Instant App (2.8 MB)
                  </span>
                </span>
              </div>
              <p className="text-xs text-slate-300 hidden sm:block">
                Instant doorstep booking, technician tracking & offline invoices
              </p>
              <p className="text-[11px] text-slate-300 sm:hidden">
                Doorstep Expert Booking • Fast App
              </p>
            </div>
          </div>

          {/* Right Side: Download Action & Close */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/download"
              className="hidden md:block text-xs font-bold text-slate-300 hover:text-white px-2"
            >
              View Guide
            </Link>

            <Button
              onClick={handleInstallClick}
              size="sm"
              className="rounded-2xl font-extrabold text-xs h-10 px-4 md:px-5 bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30 flex items-center gap-1.5"
            >
              <Download size={15} /> Install App
            </Button>

            <button
              onClick={() => setIsVisible(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors ml-1"
              aria-label="Close Banner"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Installation Troubleshoot Modal */}
      {showTroubleshootModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-background border border-border rounded-3xl p-6 space-y-5 shadow-2xl text-foreground">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <h3 className="font-bold text-lg">App Installation Guide</h3>
              </div>
              <button
                onClick={() => setShowTroubleshootModal(false)}
                className="p-1 rounded-full text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="p-3.5 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-2xl space-y-1">
                <h4 className="font-bold text-blue-700 dark:text-blue-300 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4" /> Option 1: Add to Home Screen (Instant)
                </h4>
                <p className="text-xs text-muted-foreground">
                  In Chrome/Edge menu (⋮), tap <strong>&quot;Install App&quot;</strong> or <strong>&quot;Add to Home Screen&quot;</strong> for instant launch without APK blocks.
                </p>
              </div>

              <div className="p-3.5 bg-muted/60 border border-border/70 rounded-2xl space-y-1">
                <h4 className="font-bold text-foreground">
                  Option 2: Android APK Fix
                </h4>
                <p className="text-xs text-muted-foreground">
                  If Android shows &quot;App Not Installed&quot; or &quot;Unknown Source Blocked&quot;, go to <strong>Settings &gt; Security &gt; Install Unknown Apps</strong> and enable Chrome.
                </p>
              </div>
            </div>

            <div className="pt-2 flex gap-2">
              <Link href="/download" className="w-full">
                <button
                  onClick={() => setShowTroubleshootModal(false)}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl transition-colors shadow-xs"
                >
                  Go to Download Page
                </button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
