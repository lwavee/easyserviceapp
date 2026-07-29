"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  User, Sun, Moon, Menu, X, Smartphone,
  Briefcase, Shield, CalendarCheck, Users, Sparkles, LogOut, LogIn
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const pathname = usePathname();
  const { isLoggedIn, profile, logout } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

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

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-colors duration-200 ${
        isScrolled
          ? "bg-background/95 border-b border-border shadow-sm py-2.5"
          : "bg-background/80 py-3.5 border-b border-border/40"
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
              Easy Service <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">Doorstep Pros</span>
            </span>
            <span className="text-[10px] text-muted-foreground font-medium -mt-1">Handyman, Repairs & Cleaning</span>
          </div>
        </Link>

        {/* Center Navigation Links (Desktop) */}
        <div className="hidden lg:flex items-center bg-muted/80 p-1.5 rounded-2xl border border-border/80 shadow-inner">
          <Link
            href="/"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              pathname === "/"
                ? "bg-card text-foreground shadow-sm border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <User size={14} className="text-blue-600 dark:text-blue-400" /> Customer
          </Link>

          <Link
            href="/employee"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              pathname === "/employee"
                ? "bg-purple-600 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Briefcase size={14} className="text-amber-400" /> Employee Portal
          </Link>

          <Link
            href="/admin"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              pathname === "/admin"
                ? "bg-purple-600 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Shield size={14} className="text-purple-400" /> System Admin
          </Link>

          <Link
            href="/download"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              pathname === "/download"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-emerald-600 dark:text-emerald-400 hover:text-foreground"
            }`}
          >
            <Smartphone size={14} /> Download App
          </Link>

          <Link
            href="/orders"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              pathname === "/orders"
                ? "bg-card text-foreground shadow-sm border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <CalendarCheck size={14} className="text-emerald-500" /> My Orders
          </Link>

          <Link
            href="/login"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
              pathname === "/login"
                ? "bg-card text-foreground shadow-sm border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <LogIn size={14} className="text-blue-500" /> Log In / Sign Up
          </Link>
        </div>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <Link
            href="/employee"
            className="hidden sm:inline-flex items-center rounded-full font-bold text-xs text-blue-600 dark:text-blue-400 border border-blue-600/40 dark:border-blue-400/40 hover:bg-blue-50 dark:hover:bg-blue-950/50 px-4 py-2 transition-all shadow-sm"
          >
            Join as a pro
          </Link>

          <button
            onClick={toggleDarkMode}
            aria-label="Toggle Light / Dark Mode"
            className="p-2 rounded-xl border border-border bg-card text-foreground hover:border-primary transition-all shadow-sm"
          >
            {mounted && darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-slate-700" />}
          </button>

          {isLoggedIn ? (
            <div className="flex items-center gap-2">
              <Link href="/account" className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 text-xs font-extrabold text-blue-600 dark:text-blue-400">
                <User size={14} /> {profile?.name || "Customer"}
              </Link>
              <button
                onClick={logout}
                className="p-2 rounded-xl border border-border bg-card text-muted-foreground hover:text-red-600 transition-colors"
                title="Log Out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className={cn(buttonVariants({ variant: "default" }), "rounded-2xl px-5 font-bold shadow-md bg-blue-600 hover:bg-blue-700 text-white h-10 flex items-center gap-1.5")}
            >
              <LogIn size={16} /> Log In / Sign Up
            </Link>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/login"
            className="px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-extrabold flex items-center gap-1"
          >
            <LogIn size={14} /> Login
          </Link>

          <button
            onClick={toggleDarkMode}
            aria-label="Toggle Light / Dark Mode"
            className="p-2 rounded-xl border border-border bg-card text-foreground"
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
        <div className="absolute top-full left-0 w-full bg-background border-b border-border shadow-2xl py-5 px-5 flex flex-col gap-3 lg:hidden">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-3 rounded-2xl bg-muted/50 border border-border text-sm font-bold text-foreground"
          >
            <span className="flex items-center gap-2.5"><User size={18} className="text-blue-600" /> Home Services</span>
          </Link>

          <Link
            href="/login"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-3 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-sm font-bold text-blue-600 dark:text-blue-400"
          >
            <span className="flex items-center gap-2.5"><LogIn size={18} /> Log In / Sign Up Page</span>
          </Link>

          <Link
            href="/orders"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-3 rounded-2xl bg-muted/50 border border-border text-sm font-bold text-foreground"
          >
            <span className="flex items-center gap-2.5"><CalendarCheck size={18} className="text-emerald-500" /> My Orders</span>
          </Link>

          <Link
            href="/categories"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-3 rounded-2xl bg-muted/50 border border-border text-sm font-bold text-foreground"
          >
            <span className="flex items-center gap-2.5"><Users size={18} className="text-amber-500" /> Categories</span>
          </Link>

          <Link
            href="/account"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center justify-between p-3 rounded-2xl bg-muted/50 border border-border text-sm font-bold text-foreground"
          >
            <span className="flex items-center gap-2.5"><Shield size={18} className="text-purple-500" /> My Account ({profile?.name || "Guest"})</span>
          </Link>
        </div>
      )}
    </header>
  );
}
