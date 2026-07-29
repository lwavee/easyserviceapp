"use client";

import Link from "next/link";
import { 
  User, Wallet, Share2, Info, Lock, 
  List, Star, LogOut, ChevronRight, ArrowLeft, LogIn 
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AccountPage() {
  const { isLoggedIn, profile, logout } = useAuth();

  const menuItems = [
    { label: "Share the app", icon: Share2, href: "/share" },
    { label: "About us", icon: Info, href: "/about" },
    { label: "Privacy policy", icon: Lock, href: "/privacy" },
    { label: "Terms & Conditions", icon: List, href: "/terms" },
    { label: "Rate the app", icon: Star, href: "/rate" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background pb-20">
      {/* Header */}
      <header className="bg-background border-b border-border/40 py-4 px-6 sticky top-[76px] md:top-0 z-20">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <Link href="/" className="md:hidden text-foreground p-1 hover:bg-muted rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-xl md:text-2xl font-bold text-foreground text-center flex-1">
            Account
          </h1>
          <div className="w-6 md:hidden" />
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 py-6 space-y-4">
        {/* User Profile Card matching Screenshot 3 */}
        <div className="bg-card border border-border/70 rounded-3xl p-5 shadow-xs flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-muted/80 flex items-center justify-center text-muted-foreground border border-border/60">
              <User className="w-8 h-8 stroke-[1.75]" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-foreground leading-tight">
                {isLoggedIn ? profile?.name : "Guest Customer"}
              </h2>
              <p className="text-sm font-medium text-muted-foreground">
                {isLoggedIn ? profile?.phone || profile?.email : "Log in to save bookings"}
              </p>
            </div>
          </div>

          {/* Wallet / Login Action */}
          {isLoggedIn ? (
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-border/80 bg-muted/30 text-foreground font-bold text-sm">
              <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-xs">
                ₹
              </span>
              <span>200</span>
            </div>
          ) : (
            <Link href="/login">
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1">
                <LogIn className="w-3.5 h-3.5" /> Log In
              </button>
            </Link>
          )}
        </div>

        {/* HTCOIN Rewards Green Banner matching Screenshot 3 */}
        <div className="bg-gradient-to-r from-emerald-100 via-emerald-200 to-green-100 dark:from-emerald-950/60 dark:to-green-900/40 border border-emerald-300/60 dark:border-emerald-800/40 rounded-3xl p-5 flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-cyan-500 text-white flex items-center justify-center font-bold text-lg shadow-sm shrink-0">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-emerald-950 dark:text-emerald-100 leading-tight">
                Use HTCOIN at checkout
              </h3>
              <p className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                1 HTCOIN = ₹1
              </p>
            </div>
          </div>

          <button className="px-4 py-2 bg-white text-slate-900 font-extrabold text-xs rounded-xl shadow-xs hover:bg-slate-50 transition-colors shrink-0">
            Check Wallet
          </button>
        </div>

        {/* Settings / Menu List Options Card matching Screenshot 3 */}
        <div className="bg-card border border-border/70 rounded-3xl overflow-hidden shadow-xs divide-y divide-border/50">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="p-2 rounded-xl bg-muted/60 text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    <Icon className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <span className="text-sm font-semibold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.label}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
              </Link>
            );
          })}
        </div>

        {/* Log In / Log Out Card */}
        <div className="bg-card border border-border/70 rounded-3xl overflow-hidden shadow-xs">
          {isLoggedIn ? (
            <button
              onClick={logout}
              className="w-full flex items-center justify-between p-4 hover:bg-red-500/5 text-left group transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-muted/60 text-foreground group-hover:text-red-600 transition-colors">
                  <LogOut className="w-5 h-5 stroke-[1.8]" />
                </div>
                <span className="text-sm font-semibold text-foreground group-hover:text-red-600 transition-colors">
                  Logout
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-0.5 transition-transform" />
            </button>
          ) : (
            <Link
              href="/login"
              className="w-full flex items-center justify-between p-4 hover:bg-blue-500/5 text-left group transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 transition-colors">
                  <LogIn className="w-5 h-5 stroke-[1.8]" />
                </div>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                  Log In / Create New Account
                </span>
              </div>
              <ChevronRight className="w-4 h-4 text-blue-600 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
