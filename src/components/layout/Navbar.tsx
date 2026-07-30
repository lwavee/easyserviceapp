"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  User, Sun, Moon, Menu, X,
  ShoppingBag, Sparkles, LogOut, LogIn,
  CreditCard, Wallet, ChevronDown
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import LoginSignupModal from "@/components/auth/LoginSignupModal";
import { useIsApp } from "@/lib/useIsApp";

/* ─── Profile Dropdown Component ─────────────────────────────────────────── */
function ProfileDropdown({
  profile,
  logout,
}: {
  profile: { name?: string; phone?: string; email?: string } | null;
  logout: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const initial = (profile?.name || "U").charAt(0).toUpperCase();
  const displayPhone = profile?.phone || profile?.email || "";

  return (
    <div ref={ref} className="relative">
      {/* Avatar circle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold text-base flex items-center justify-center shadow-md hover:bg-blue-700 transition-colors cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
        aria-label="Profile menu"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {initial}
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-[calc(100%+10px)] w-64 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden z-[200] animate-in fade-in slide-in-from-top-2 duration-150">
          {/* User info */}
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
            <p className="font-bold text-gray-900 dark:text-gray-100 text-base leading-tight">
              {profile?.name || "User"}
            </p>
            {displayPhone && (
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">
                {displayPhone}
              </p>
            )}
          </div>

          {/* Menu items */}
          <nav className="py-2">
            <Link
              href="/orders"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-5 py-3 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <ShoppingBag size={18} className="text-gray-500 dark:text-gray-400" />
              My orders
            </Link>

            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-5 py-3 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <User size={18} className="text-gray-500 dark:text-gray-400" />
              Profile
            </Link>

            <Link
              href="/payment-history"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-5 py-3 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <CreditCard size={18} className="text-gray-500 dark:text-gray-400" />
              Payment History
            </Link>

            <Link
              href="/wallet"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-5 py-3 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <Wallet size={18} className="text-gray-500 dark:text-gray-400" />
              Wallet
            </Link>

            <div className="border-t border-gray-100 dark:border-gray-800 mt-1 pt-1">
              <button
                onClick={() => { setOpen(false); logout(); }}
                className="w-full flex items-center gap-3 px-5 py-3 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"
              >
                <LogOut size={18} className="text-gray-500 dark:text-gray-400" />
                Sign out
              </button>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const isApp = useIsApp();
  const router = useRouter();
  const { isLoggedIn, profile, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (isLoggedIn && profile?.email && pathname && !pathname.startsWith("/admin")) {
      const emailLower = profile.email.toLowerCase();
      if (emailLower === "mahendra@easyservice.com" || emailLower === "avee@easyservice.com") {
        localStorage.setItem("easy_admin_session", JSON.stringify({ name: profile.name || "Admin" }));
        router.push("/admin");
      }
    }
  }, [isLoggedIn, profile, pathname, router]);

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = savedTheme === "dark" || (!savedTheme && prefersDark);
    setDarkMode(isDark);
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleDarkMode = () => {
    if (darkMode) {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDarkMode(false);
    } else {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDarkMode(true);
    }
  };

  if (isApp || pathname?.startsWith("/admin")) return null;

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-200 ${
          isScrolled
            ? "bg-background/95 border-b border-border shadow-sm py-3"
            : "bg-background/80 backdrop-blur-md py-4 border-b border-border/40"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="bg-gradient-to-tr from-blue-600 to-blue-400 text-white p-2 rounded-xl shadow-md group-hover:scale-105 transition-transform">
              <Sparkles size={22} className="stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-foreground flex items-center gap-1">
                Easy Service
              </span>
            </div>
          </Link>

          {/* Right Actions (Desktop) */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/partner"
              className="inline-flex items-center rounded-full font-semibold text-xs text-blue-600 dark:text-blue-400 border border-blue-600/40 dark:border-blue-400/40 hover:bg-blue-50 dark:hover:bg-blue-950/50 px-4.5 py-2 transition-all shadow-sm"
            >
              Join as a pro
            </Link>

            <button
              onClick={toggleDarkMode}
              aria-label="Toggle Light / Dark Mode"
              className="p-2 rounded-full border border-border bg-card text-foreground hover:border-primary transition-all shadow-sm cursor-pointer"
            >
              {mounted && darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-slate-700" />}
            </button>

            {isLoggedIn ? (
              <ProfileDropdown profile={profile} logout={logout} />
            ) : (
              <button
                onClick={() => setLoginModalOpen(true)}
                className={cn(buttonVariants({ variant: "default" }), "rounded-full px-5 font-bold shadow-md bg-blue-600 hover:bg-blue-700 text-white h-10 flex items-center gap-1.5 cursor-pointer")}
              >
                <LogIn size={16} /> Log In / Sign Up
              </button>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            {isLoggedIn ? (
              <ProfileDropdown profile={profile} logout={logout} />
            ) : (
              <button
                onClick={() => setLoginModalOpen(true)}
                className="px-3.5 py-1.5 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center gap-1 shadow-sm cursor-pointer"
              >
                <LogIn size={14} /> Log In
              </button>
            )}

            <button
              onClick={toggleDarkMode}
              aria-label="Toggle Light / Dark Mode"
              className="p-2 rounded-full border border-border bg-card text-foreground"
            >
              {mounted && darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-slate-700" />}
            </button>

            <button
              className="text-foreground p-2 rounded-xl border border-border bg-card"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-background border-b border-border shadow-2xl py-5 px-5 flex flex-col gap-3 md:hidden">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-2xl bg-muted/50 border border-border text-sm font-bold text-foreground"
            >
              <span className="flex items-center gap-2.5"><User size={18} className="text-blue-600" /> Home Services</span>
            </Link>

            {!isLoggedIn ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLoginModalOpen(true);
                }}
                className="flex items-center justify-between p-3 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-sm font-bold text-blue-600 dark:text-blue-400 text-left"
              >
                <span className="flex items-center gap-2.5"><LogIn size={18} /> Log In / Sign Up</span>
              </button>
            ) : (
              <Link
                href="/account"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between p-3 rounded-2xl bg-muted/50 border border-border text-sm font-bold text-foreground"
              >
                <span className="flex items-center gap-2.5"><User size={18} className="text-blue-600" /> My Account ({profile?.name})</span>
              </Link>
            )}

            <Link
              href="/orders"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-2xl bg-muted/50 border border-border text-sm font-bold text-foreground"
            >
              <span className="flex items-center gap-2.5"><ShoppingBag size={18} className="text-emerald-500" /> My Orders</span>
            </Link>

            <Link
              href="/partner"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-2xl bg-muted/50 border border-border text-sm font-bold text-foreground"
            >
              <span className="flex items-center gap-2.5"><User size={18} className="text-amber-500" /> Join as a pro</span>
            </Link>
          </div>
        )}
      </header>

      {/* Phone Login Modal */}
      <LoginSignupModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />
    </>
  );
}


