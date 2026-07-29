"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { 
  ShieldCheck, MapPin, Mail, Phone, Lock, 
  User, Sparkles, ArrowRight, CheckCircle2, Star, Zap, Briefcase
} from "lucide-react";

export default function LandingHero() {
  const { login, signup } = useAuth();
  const [tab, setTab] = useState<"login" | "signup">("signup");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Signup state
  const [signupForm, setSignupForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    location: "Ahmedabad",
  });

  // Login state
  const [loginForm, setLoginForm] = useState({
    identifier: "",
    password: "",
  });

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!signupForm.name || !signupForm.email || !signupForm.phone || !signupForm.password) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    const res = await signup(signupForm);
    setIsSubmitting(false);

    if (!res.success) {
      setErrorMsg(res.error || "Signup failed. Please try again.");
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!loginForm.identifier || !loginForm.password) {
      setErrorMsg("Please enter your Email/Phone and Password.");
      return;
    }

    setIsSubmitting(true);
    const res = await login(loginForm.identifier, loginForm.password);
    setIsSubmitting(false);

    if (!res.success) {
      setErrorMsg(res.error || "Login failed. Please check your details.");
    }
  };

  // Demo Login action for fast testing
  const handleQuickDemoLogin = async () => {
    setIsSubmitting(true);
    await signup({
      name: "Demo Customer",
      email: "demo@easyservice.com",
      phone: "9876543210",
      password: "password123",
      location: "Ahmedabad",
    });
    setIsSubmitting(false);
  };

  return (
    <div className="relative min-h-[85vh] bg-gradient-to-b from-slate-900 via-slate-950 to-background text-white py-12 md:py-20 overflow-hidden">
      {/* Background glowing blurred radial gradients */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Brand Headline & Value Proposition */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-bold uppercase tracking-wider"
            >
              <Sparkles size={14} /> #1 Doorstep Home Services Platform
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
            >
              Book Trusted Home <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400">
                Experts & Repairs
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium"
            >
              Sign up to access 50+ background-verified services including Electricians, Plumbers, AC Repair, Appliance Servicing, Deep Cleaning & Salon.
            </motion.p>

            {/* Feature Checkmarks */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid sm:grid-cols-2 gap-3 pt-2 text-sm text-slate-200"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>100% Background Verified Pros</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>30-Day Free Service Cover</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Transparent Upfront Pricing</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Supabase Secure Database</span>
              </div>
            </motion.div>

            {/* Quick 3-Role Portal Launch Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="pt-4 flex flex-wrap gap-2.5 justify-center lg:justify-start"
            >
              <a
                href="/"
                className="px-4 py-2.5 rounded-2xl bg-blue-600/90 hover:bg-blue-600 text-white font-extrabold text-xs shadow-lg flex items-center gap-1.5 border border-blue-400/30"
              >
                <User size={15} /> Customer Portal
              </a>
              <a
                href="/employee"
                className="px-4 py-2.5 rounded-2xl bg-purple-600/90 hover:bg-purple-600 text-white font-extrabold text-xs shadow-lg flex items-center gap-1.5 border border-purple-400/30"
              >
                <Briefcase size={15} /> Employee Portal (Skill Filtered)
              </a>
              <a
                href="/admin"
                className="px-4 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs shadow-lg flex items-center gap-1.5 border border-slate-600/50"
              >
                <ShieldCheck size={15} className="text-purple-400" /> System Admin
              </a>
              <a
                href="/download"
                className="px-4 py-2.5 rounded-2xl bg-emerald-600/90 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-lg flex items-center gap-1.5 border border-emerald-400/30"
              >
                <Zap size={15} /> Download App (2.8 MB APK)
              </a>
            </motion.div>
          </div>

          {/* Right Column: Auth Tab Card (Signup / Login) */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="bg-card border border-border/80 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md text-foreground">
              
              {/* Tab Switcher */}
              <div className="flex bg-muted/60 p-1.5 rounded-2xl mb-6 border border-border/60">
                <button
                  type="button"
                  onClick={() => { setTab("signup"); setErrorMsg(""); }}
                  className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                    tab === "signup"
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Create Account
                </button>
                <button
                  type="button"
                  onClick={() => { setTab("login"); setErrorMsg(""); }}
                  className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition-all ${
                    tab === "login"
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Log In
                </button>
              </div>

              {/* Error Message */}
              {errorMsg && (
                <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-semibold">
                  {errorMsg}
                </div>
              )}

              {/* SIGNUP FORM */}
              {tab === "signup" ? (
                <form onSubmit={handleSignupSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Full Name</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={signupForm.name}
                        onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Email Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        required
                        placeholder="name@example.com"
                        value={signupForm.email}
                        onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Phone</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                        <input
                          type="tel"
                          required
                          placeholder="9876543210"
                          value={signupForm.phone}
                          onChange={(e) => setSignupForm({ ...signupForm, phone: e.target.value })}
                          className="w-full h-11 pl-10 pr-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Password</label>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                        <input
                          type="password"
                          required
                          placeholder="••••••••"
                          value={signupForm.password}
                          onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
                          className="w-full h-11 pl-10 pr-3 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Location / City</label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="Ahmedabad, Gujarat"
                        value={signupForm.location}
                        onChange={(e) => setSignupForm({ ...signupForm, location: e.target.value })}
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-2"
                  >
                    {isSubmitting ? "Saving to Database..." : "Sign Up & Explore Services"} <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              ) : (
                /* LOGIN FORM */
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Email or Phone Number</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        required
                        placeholder="Email address or phone"
                        value={loginForm.identifier}
                        onChange={(e) => setLoginForm({ ...loginForm, identifier: e.target.value })}
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Password</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-muted-foreground absolute left-3.5 top-3.5" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={loginForm.password}
                        onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-2"
                  >
                    {isSubmitting ? "Authenticating..." : "Log In to Easy Service"} <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              {/* Instant Quick Demo Entry Button */}
              <div className="pt-4 border-t border-border/50 text-center">
                <button
                  type="button"
                  onClick={handleQuickDemoLogin}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  <Zap className="w-3.5 h-3.5" /> Quick Instant Guest Demo Login
                </button>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
