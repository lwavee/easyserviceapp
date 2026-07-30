"use client";

import { WifiOff, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OfflineScreenProps {
  onRetry?: () => void;
}

export default function OfflineScreen({ onRetry }: OfflineScreenProps) {
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 px-6 text-center">
      <div className="max-w-md w-full space-y-8 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Connection-lost Icon */}
        <div className="relative mx-auto w-24 h-24 rounded-3xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-md">
          <WifiOff className="w-12 h-12 stroke-[1.5] animate-pulse" />
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
          </span>
        </div>

        {/* Content text */}
        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Connection Lost
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            It looks like you're offline. Please check your internet connection and try again to access Easy Service.
          </p>
        </div>

        {/* Retry Button */}
        <div className="pt-4">
          <Button
            onClick={handleRetry}
            size="lg"
            className="w-full sm:w-auto px-8 py-6 rounded-2xl font-extrabold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </Button>
        </div>

      </div>
    </div>
  );
}
