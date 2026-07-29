"use client";

import { useState, useEffect, Fragment } from "react";
import {
  Shield, Users, Briefcase, FileText, LayoutDashboard,
  Plus, Phone, Star, Lock, Mail, User, MapPin,
  Calendar, CheckCircle2, AlertCircle, Clock, X, Hash,
  TrendingUp, IndianRupee, ChevronDown, ChevronUp,
  Award, Zap, Activity, Eye, EyeOff, LogOut,
  UserCheck, Package, BarChart3, RefreshCw, Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Booking, Client, Employee } from "@/types";
import { useAuth } from "@/context/AuthContext";
import {
  getStoredBookings, saveBookings,
  getStoredEmployees, saveEmployees,
  getStoredClients
} from "@/lib/store";

/* ─── Constants ─────────────────────────────────────────────── */
const ADMIN_CREDENTIALS = [
  { email: "mahendra@easyservice.com", pass: "AveeMahi@70144", name: "Mahendra" },
  { email: "avee@easyservice.com", pass: "AveeMahi@70144", name: "Avee" },
];

const SERVICE_CATEGORIES = [
  "Handyman Services",
  "Appliance Repair",
  "Cleaning & Pest Control",
  "Painting & Waterproofing",
  "Movers & Storage",
  "Renovation",
  "Makeup & Styling",
  "Mosquito & Safety Net",
];

type AdminTab = "dashboard" | "employees" | "customers" | "orders";

const STATUS_STYLE: Record<string, string> = {
  completed: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
  in_progress: "bg-indigo-500/15 text-indigo-400 border border-indigo-500/30",
  assigned: "bg-blue-500/15 text-blue-400 border border-blue-500/30",
  pending: "bg-amber-500/15 text-amber-400 border border-amber-500/30",
  cancelled: "bg-red-500/15 text-red-400 border border-red-500/30",
  en_route: "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30",
};

const TIER_STYLE: Record<string, string> = {
  VIP: "bg-amber-500/20 text-amber-400 border border-amber-500/30",
  Regular: "bg-blue-500/15 text-blue-400 border border-blue-500/25",
  New: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/25",
};

/* ─── Helper: Star Rating ────────────────────────────────────── */
function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          size={11}
          className={s <= Math.round(rating) ? "fill-amber-400 text-amber-400" : "text-slate-600"}
        />
      ))}
      <span className="ml-1 text-amber-400 font-bold text-xs">{rating.toFixed(1)}</span>
    </span>
  );
}

/* ─── Stat Card Component ────────────────────────────────────── */
function StatCard({
  label, value, sub, icon: Icon, color,
}: {
  label: string; value: string | number; sub?: string;
  icon: React.ElementType; color: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl p-5 border ${color} bg-slate-900/80 backdrop-blur-sm`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
          <p className="text-3xl font-black text-white">{value}</p>
          {sub && <p className="text-xs text-slate-500 mt-1 font-medium">{sub}</p>}
        </div>
        <div className={`p-3 rounded-xl bg-white/5 border border-white/10`}>
          <Icon size={22} className="text-slate-300" />
        </div>
      </div>
    </div>
  );
}

/* ─── Main Admin Page ────────────────────────────────────────── */
export default function AdminPage() {
  const { logout: authLogout } = useAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminName, setAdminName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [clients, setClients] = useState<Client[]>([]);

  // Expanded rows
  const [expandedCustomer, setExpandedCustomer] = useState<string | null>(null);
  const [expandedEmployee, setExpandedEmployee] = useState<string | null>(null);

  // Assign modal
  const [assignTarget, setAssignTarget] = useState<Booking | null>(null);
  const [assignEmpId, setAssignEmpId] = useState("");

  // Add employee modal
  const [showAddEmp, setShowAddEmp] = useState(false);
  const [empForm, setEmpForm] = useState({
    name: "", phone: "", email: "", password: "",
    category: "Handyman Services",
    joiningDate: new Date().toISOString().split("T")[0],
    age: "26", aadhaarNumber: "", dob: "1998-05-15",
  });

  useEffect(() => {
    const saved = localStorage.getItem("easy_admin_session");
    if (saved) {
      const parsed = JSON.parse(saved);
      setIsLoggedIn(true);
      setAdminName(parsed.name);
    }
    setBookings(getStoredBookings());
    const storedEmps = getStoredEmployees();
    const filteredEmps = storedEmps.filter(
      (e) => e.id !== "EMP-101" && e.id !== "EMP-102" && e.id !== "EMP-103"
    );
    if (storedEmps.length !== filteredEmps.length) {
      saveEmployees(filteredEmps);
    }
    setEmployees(filteredEmps);
    setClients(getStoredClients());
  }, []);

  /* ── Auth ── */
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const cred = ADMIN_CREDENTIALS.find(
      (c) => c.email.toLowerCase() === email.toLowerCase().trim() && c.pass === pass
    );
    if (cred) {
      setIsLoggedIn(true);
      setAdminName(cred.name);
      localStorage.setItem("easy_admin_session", JSON.stringify({ name: cred.name }));
    } else {
      setAuthError("Invalid admin credentials. Please check your email and password.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAdminName("");
    localStorage.removeItem("easy_admin_session");
    authLogout();
  };

  const handleDeleteEmployee = (empId: string) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      const updated = employees.filter((e) => e.id !== empId);
      setEmployees(updated);
      saveEmployees(updated);
    }
  };

  /* ── Add Employee ── */
  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empForm.name || !empForm.phone || !empForm.email || !empForm.password) {
      alert("Please fill all required fields."); return;
    }
    const newEmp: Employee = {
      id: `EMP-${Math.floor(100 + Math.random() * 900)}`,
      name: empForm.name, phone: empForm.phone, email: empForm.email,
      password: empForm.password, category: empForm.category,
      joiningDate: empForm.joiningDate, age: parseInt(empForm.age) || 25,
      aadhaarNumber: empForm.aadhaarNumber || "0000-0000-0000",
      dob: empForm.dob,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
      primarySkill: empForm.category, skills: [empForm.category],
      city: "Ahmedabad", status: "active", rating: 5.0,
      acceptedJobsCount: 0, totalJobsCompleted: 0,
      earningsToday: 0, earningsThisMonth: 0, verified: true,
    };
    const updated = [newEmp, ...employees];
    setEmployees(updated);
    saveEmployees(updated);
    setShowAddEmp(false);
    setEmpForm({
      name: "", phone: "", email: "", password: "",
      category: "Handyman Services",
      joiningDate: new Date().toISOString().split("T")[0],
      age: "26", aadhaarNumber: "", dob: "1998-05-15",
    });
  };

  /* ── Assign Booking ── */
  const handleAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignTarget || !assignEmpId) return;
    const emp = employees.find((e) => e.id === assignEmpId);
    if (!emp) return;

    const updEmp = employees.map((e) =>
      e.id === emp.id ? { ...e, acceptedJobsCount: e.acceptedJobsCount + 1, status: "busy" as const } : e
    );
    const updBook = bookings.map((b) =>
      b.id === assignTarget.id
        ? {
            ...b, status: "assigned" as const,
            assignedEmployeeId: emp.id, assignedEmployeeName: emp.name,
            assignedEmployeePhone: emp.phone, assignedEmployeeRating: emp.rating,
            assignedEmployeeAvatar: emp.avatar,
          }
        : b
    );
    setBookings(updBook); saveBookings(updBook);
    setEmployees(updEmp); saveEmployees(updEmp);
    setAssignTarget(null); setAssignEmpId("");
  };

  /* ── Dashboard Stats ── */
  const totalRevenue = bookings.filter(b => b.status === "completed").reduce((s, b) => s + b.totalAmount, 0);
  const pendingOrders = bookings.filter(b => b.status === "pending").length;
  const completedOrders = bookings.filter(b => b.status === "completed").length;
  const activeEmployees = employees.filter(e => e.status !== "offline").length;

  /* ────────────────────────────────────────────────────────────
     LOGIN SCREEN
  ─────────────────────────────────────────────────────────── */
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/5 rounded-full" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-white/5 rounded-full" />
        </div>

        <div className="relative w-full max-w-md">
          {/* Logo & Title */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-2xl shadow-purple-500/30">
              <Shield size={36} className="text-white" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">Admin Portal</h1>
            <p className="text-slate-400 text-sm mt-1 font-medium">Easy Service · Authorized Access Only</p>
          </div>

          {/* Card */}
          <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl space-y-5">
            {authError && (
              <div className="flex items-start gap-3 p-3.5 bg-red-500/10 border border-red-500/25 rounded-2xl text-red-400 text-sm font-medium">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                {authError}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Admin Email</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email" required
                    placeholder="mahendra@easyservice.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full h-12 pl-10 pr-4 bg-slate-800/60 border border-slate-700 rounded-xl text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40 transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPass ? "text" : "password"} required
                    placeholder="••••••••••••"
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    className="w-full h-12 pl-10 pr-12 bg-slate-800/60 border border-slate-700 rounded-xl text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/40 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl shadow-lg shadow-purple-500/25 transition-all active:scale-[0.98] mt-2"
              >
                Sign In to Admin Panel
              </button>
            </form>

            <p className="text-center text-xs text-slate-600 font-medium">
              🔒 Restricted access — Easy Service Internal Use Only
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ────────────────────────────────────────────────────────────
     ADMIN PANEL
  ─────────────────────────────────────────────────────────── */
  const tabs: { id: AdminTab; label: string; icon: React.ElementType; count?: number }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "employees", label: "Employees", icon: Briefcase, count: employees.length },
    { id: "customers", label: "Customers", icon: Users, count: clients.length },
    { id: "orders", label: "Orders", icon: Package, count: bookings.length },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">

      {/* ── Top Bar ── */}
      <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-xl border-b border-slate-800 px-6 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-purple-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-md shadow-purple-500/20">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-black text-white leading-none">Easy Service</h1>
              <p className="text-[11px] text-purple-400 font-semibold">Admin Control Panel</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-2 bg-slate-800/60 border border-slate-700/50 rounded-xl px-3 py-2 text-xs font-bold text-slate-300">
              <UserCheck size={13} className="text-emerald-400" />
              {adminName}
            </span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 bg-slate-800/60 border border-slate-700/50 hover:border-red-500/40 hover:text-red-400 rounded-xl px-3 py-2 text-xs font-bold text-slate-400 transition"
            >
              <LogOut size={13} /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* ── Tab Navigation ── */}
      <nav className="bg-slate-900/60 border-b border-slate-800 sticky top-[61px] z-30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto py-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? "bg-purple-600 text-white shadow-md shadow-purple-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
                {tab.count !== undefined && (
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-full ${
                    activeTab === tab.id ? "bg-white/20 text-white" : "bg-slate-700 text-slate-300"
                  }`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}

            <button
              onClick={() => setShowAddEmp(true)}
              className="ml-auto flex items-center gap-1.5 px-4 py-2.5 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-400 rounded-xl text-xs font-bold whitespace-nowrap transition"
            >
              <Plus size={14} /> Add Employee
            </button>
          </div>
        </div>
      </nav>

      {/* ── Content ── */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* ════════════════════════ DASHBOARD ════════════════════════ */}
        {activeTab === "dashboard" && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-black text-white mb-1">Good to see you, {adminName} 👋</h2>
              <p className="text-slate-400 text-sm">Here's what's happening across Easy Service today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard label="Total Orders" value={bookings.length} sub={`${completedOrders} completed`} icon={Package} color="border-purple-500/20" />
              <StatCard label="Active Employees" value={activeEmployees} sub={`of ${employees.length} total`} icon={Briefcase} color="border-blue-500/20" />
              <StatCard label="Revenue Earned" value={`₹${totalRevenue.toLocaleString()}`} sub="from completed orders" icon={IndianRupee} color="border-emerald-500/20" />
              <StatCard label="Pending Orders" value={pendingOrders} sub="awaiting assignment" icon={Clock} color="border-amber-500/20" />
            </div>

            {/* Recent Orders */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <Activity size={15} className="text-purple-400" /> Recent Orders
                </h3>
                <button onClick={() => setActiveTab("orders")} className="text-xs text-purple-400 hover:text-purple-300 font-semibold">
                  View all →
                </button>
              </div>
              <div className="divide-y divide-slate-800">
                {bookings.slice(0, 5).map((b) => (
                  <div key={b.id} className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-800/40 transition">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-purple-500/15 border border-purple-500/25 flex items-center justify-center shrink-0">
                        <Package size={13} className="text-purple-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white truncate">{b.serviceName}</p>
                        <p className="text-xs text-slate-500 truncate">{b.clientName} · {b.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="text-emerald-400 font-bold text-sm">₹{b.totalAmount}</span>
                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full capitalize ${STATUS_STYLE[b.status] || ""}`}>
                        {b.status.replace("_", " ")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Employee Performance */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between">
                <h3 className="font-bold text-white text-sm flex items-center gap-2">
                  <BarChart3 size={15} className="text-blue-400" /> Employee Performance
                </h3>
                <button onClick={() => setActiveTab("employees")} className="text-xs text-blue-400 hover:text-blue-300 font-semibold">
                  View all →
                </button>
              </div>
              <div className="divide-y divide-slate-800">
                {employees.slice(0, 4).map((emp) => (
                  <div key={emp.id} className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-800/40 transition">
                    <div className="flex items-center gap-3">
                      <img src={emp.avatar} alt={emp.name} className="w-9 h-9 rounded-xl object-cover border border-slate-700" />
                      <div>
                        <p className="text-sm font-bold text-white">{emp.name}</p>
                        <p className="text-xs text-slate-500">{emp.category || emp.primarySkill}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-slate-400"><span className="text-white font-bold">{emp.totalJobsCompleted}</span> completed</span>
                      <span className="text-emerald-400 font-bold">₹{emp.earningsThisMonth.toLocaleString()}/mo</span>
                      <StarRating rating={emp.rating} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════════ EMPLOYEES ════════════════════════ */}
        {activeTab === "employees" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-white">Employees & Profiles</h2>
                <p className="text-slate-400 text-sm mt-0.5">{employees.length} registered technicians</p>
              </div>
              <button
                onClick={() => setShowAddEmp(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition shadow-lg shadow-blue-500/20"
              >
                <Plus size={16} /> Add Employee
              </button>
            </div>

            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
              {employees.map((emp) => {
                const isExpanded = expandedEmployee === emp.id;
                return (
                  <div key={emp.id} className="bg-slate-900/70 border border-slate-800 hover:border-purple-500/30 rounded-2xl overflow-hidden transition-all">
                    {/* Header */}
                    <div className="p-5 flex items-start gap-4">
                      <div className="relative">
                        <img src={emp.avatar} alt={emp.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-slate-700" />
                        <span className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-slate-900 ${
                          emp.status === "active" ? "bg-emerald-500" : emp.status === "busy" ? "bg-amber-500" : "bg-slate-600"
                        }`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-black text-white text-base">{emp.name}</h3>
                        <p className="text-purple-400 text-xs font-bold">{emp.category || emp.primarySkill}</p>
                        <p className="text-slate-500 text-[11px] font-mono mt-0.5">ID: {emp.id}</p>
                        <div className="mt-1.5"><StarRating rating={emp.rating} /></div>
                      </div>
                      <div className="flex flex-col items-end gap-2 shrink-0">
                        <span className={`text-[10px] font-black px-2 py-1 rounded-lg capitalize border ${
                          emp.status === "active" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/25"
                          : emp.status === "busy" ? "bg-amber-500/10 text-amber-400 border-amber-500/25"
                          : "bg-slate-700 text-slate-400 border-slate-600"
                        }`}>
                          {emp.status}
                        </span>
                        <button
                          onClick={() => handleDeleteEmployee(emp.id)}
                          className="text-slate-500 hover:text-red-400 p-1 rounded-lg hover:bg-slate-800 transition"
                          title="Delete Employee"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Basic Details */}
                    <div className="px-5 pb-4 space-y-1.5 text-xs">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Phone size={11} className="text-slate-600 shrink-0" />
                        <span className="font-bold text-white">{emp.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Mail size={11} className="text-slate-600 shrink-0" />
                        <span className="font-bold text-white truncate">{emp.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Calendar size={11} className="text-slate-600 shrink-0" />
                        <span className="text-slate-400">Joined:</span>
                        <span className="font-bold text-white">{emp.joiningDate}</span>
                      </div>
                    </div>

                    {/* Work Summary */}
                    <div className="mx-4 mb-4 bg-slate-800/60 border border-slate-700/50 rounded-xl p-3.5 grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-[10px] text-slate-500 font-semibold uppercase">Accepted</p>
                        <p className="text-lg font-black text-blue-400">{emp.acceptedJobsCount} <span className="text-xs text-slate-500 font-semibold">jobs</span></p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 font-semibold uppercase">Completed</p>
                        <p className="text-lg font-black text-emerald-400">{emp.totalJobsCompleted} <span className="text-xs text-slate-500 font-semibold">jobs</span></p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 font-semibold uppercase">Today</p>
                        <p className="text-sm font-black text-amber-400">₹{emp.earningsToday.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 font-semibold uppercase">This Month</p>
                        <p className="text-sm font-black text-purple-400">₹{emp.earningsThisMonth.toLocaleString()}</p>
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <button
                      onClick={() => setExpandedEmployee(isExpanded ? null : emp.id)}
                      className="w-full flex items-center justify-center gap-1.5 py-2.5 border-t border-slate-800 text-xs font-bold text-slate-500 hover:text-slate-300 hover:bg-slate-800/40 transition"
                    >
                      {isExpanded ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                      {isExpanded ? "Show Less" : "More Details"}
                    </button>

                    {isExpanded && (
                      <div className="px-5 py-4 border-t border-slate-800 space-y-2 bg-slate-800/30">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-2">Personal Information</p>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-slate-500 block">Age</span>
                            <span className="font-bold text-white">{emp.age} yrs</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Date of Birth</span>
                            <span className="font-bold text-white">{emp.dob}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-slate-500 block">Aadhaar Number</span>
                            <span className="font-mono font-bold text-white tracking-wider">{emp.aadhaarNumber}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-slate-500 block">City / Zone</span>
                            <span className="font-bold text-white">{emp.city}</span>
                          </div>
                          <div className="col-span-2">
                            <span className="text-slate-500 block">Skills</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {emp.skills.map((s) => (
                                <span key={s} className="bg-purple-500/15 border border-purple-500/25 text-purple-400 text-[10px] px-2 py-0.5 rounded-full font-semibold">{s}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {employees.length === 0 && (
                <div className="col-span-full text-center py-20 text-slate-500">
                  <Briefcase size={40} className="mx-auto mb-3 opacity-30" />
                  <p className="font-bold">No employees yet</p>
                  <p className="text-xs mt-1">Click "Add Employee" to get started</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ════════════════════════ CUSTOMERS ════════════════════════ */}
        {activeTab === "customers" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-black text-white">Customer Details</h2>
              <p className="text-slate-400 text-sm mt-0.5">{clients.length} registered customers · click a row to view their orders</p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-800/60 text-[11px] text-slate-400 uppercase font-bold tracking-wider border-b border-slate-800">
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-4 py-4">Contact</th>
                      <th className="px-4 py-4">Tier</th>
                      <th className="px-4 py-4">Total Bookings</th>
                      <th className="px-4 py-4">Total Spent</th>
                      <th className="px-4 py-4">Joined</th>
                      <th className="px-4 py-4 text-center">Orders</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {clients.map((client) => {
                      const clientOrders = bookings.filter(
                        (b) => b.clientPhone === client.phone || b.clientName === client.name
                      );
                      const isExpanded = expandedCustomer === client.id;

                      return (
                        <Fragment key={client.id}>
                          <tr
                            onClick={() => setExpandedCustomer(isExpanded ? null : client.id)}
                            className="hover:bg-slate-800/40 cursor-pointer transition-colors"
                          >
                            <td className="px-5 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-black text-sm shrink-0">
                                  {client.name.charAt(0)}
                                </div>
                                <div>
                                  <p className="font-bold text-white text-sm">{client.name}</p>
                                  <p className="text-xs text-slate-500 font-mono">{client.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-4">
                              <p className="text-sm text-white font-semibold">{client.phone}</p>
                              <p className="text-xs text-slate-500">{client.email}</p>
                            </td>
                            <td className="px-4 py-4">
                              <span className={`text-[11px] font-black px-2.5 py-1 rounded-full ${TIER_STYLE[client.tier] || ""}`}>
                                {client.tier}
                              </span>
                            </td>
                            <td className="px-4 py-4 font-bold text-white">{client.totalBookings}</td>
                            <td className="px-4 py-4 font-bold text-emerald-400">₹{client.totalSpent.toLocaleString()}</td>
                            <td className="px-4 py-4 text-slate-400 text-sm">{client.joinedDate}</td>
                            <td className="px-4 py-4 text-center">
                              <span className={`inline-flex items-center gap-1 text-xs font-bold transition-all ${isExpanded ? "text-purple-400" : "text-slate-500"}`}>
                                {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                {clientOrders.length}
                              </span>
                            </td>
                          </tr>

                          {/* Expanded Order Details */}
                          {isExpanded && (
                            <tr key={`${client.id}-orders`}>
                              <td colSpan={7} className="bg-slate-800/30 border-t border-slate-700/50 px-5 py-4">
                                <p className="text-[11px] font-black text-slate-400 uppercase tracking-wider mb-3">
                                  Order History — {client.name}
                                </p>
                                {clientOrders.length === 0 ? (
                                  <p className="text-slate-500 text-xs">No orders found for this customer.</p>
                                ) : (
                                  <div className="space-y-2">
                                    {clientOrders.map((order) => (
                                      <div key={order.id} className="flex items-start justify-between gap-4 bg-slate-900/70 border border-slate-700/50 rounded-xl px-4 py-3">
                                        <div className="flex-1 min-w-0">
                                          <div className="flex items-center gap-2 flex-wrap">
                                            <span className="font-mono font-bold text-purple-400 text-xs">{order.id}</span>
                                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full capitalize ${STATUS_STYLE[order.status] || ""}`}>
                                              {order.status.replace("_", " ")}
                                            </span>
                                          </div>
                                          <p className="font-bold text-white text-sm mt-1">{order.serviceName}</p>
                                          {order.notes && (
                                            <p className="text-xs text-slate-400 mt-0.5 italic">&ldquo;{order.notes}&rdquo;</p>
                                          )}
                                          <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500">
                                            <span className="flex items-center gap-1"><Calendar size={11} />{order.date}</span>
                                            <span className="flex items-center gap-1"><Clock size={11} />{order.timeSlot}</span>
                                            <span className="flex items-center gap-1"><MapPin size={11} />{order.location}</span>
                                          </div>
                                          {order.assignedEmployeeName && (
                                            <p className="text-xs text-slate-400 mt-1">
                                              Assigned to: <span className="text-white font-semibold">{order.assignedEmployeeName}</span>
                                            </p>
                                          )}
                                        </div>
                                        <div className="text-right shrink-0">
                                          <p className="text-lg font-black text-emerald-400">₹{order.totalAmount}</p>
                                          <p className="text-[10px] text-slate-500 capitalize font-semibold">{order.paymentStatus}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </td>
                            </tr>
                          )}
                        </Fragment>
                      );
                    })}

                    {clients.length === 0 && (
                      <tr>
                        <td colSpan={7} className="text-center py-20 text-slate-500">
                          <Users size={40} className="mx-auto mb-3 opacity-30" />
                          <p className="font-bold">No customers yet</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ════════════════════════ ORDERS ════════════════════════ */}
        {activeTab === "orders" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-black text-white">All Customer Orders</h2>
                <p className="text-slate-400 text-sm mt-0.5">{bookings.length} total orders · assign or reassign technicians</p>
              </div>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-800/60 text-[11px] text-slate-400 uppercase font-bold tracking-wider border-b border-slate-800">
                      <th className="px-5 py-4">Order ID & Date</th>
                      <th className="px-4 py-4">Customer</th>
                      <th className="px-4 py-4">Service & Description</th>
                      <th className="px-4 py-4">Slot & Location</th>
                      <th className="px-4 py-4">Assigned To</th>
                      <th className="px-4 py-4">Status</th>
                      <th className="px-4 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-sm">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="px-5 py-4">
                          <p className="font-mono font-black text-purple-400">{b.id}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{b.date}</p>
                          <p className="text-[10px] text-slate-600 mt-0.5">
                            {new Date(b.createdAt).toLocaleString("en-IN", { dateStyle: "short", timeStyle: "short" })}
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          <p className="font-bold text-white">{b.clientName}</p>
                          <a href={`tel:${b.clientPhone}`} className="text-xs text-slate-400 hover:text-purple-400 flex items-center gap-1 mt-0.5">
                            <Phone size={10} />{b.clientPhone}
                          </a>
                          {b.clientEmail && <p className="text-[11px] text-slate-600 mt-0.5">{b.clientEmail}</p>}
                        </td>

                        <td className="px-4 py-4 max-w-xs">
                          <p className="font-bold text-white">{b.serviceName}</p>
                          {b.notes && <p className="text-xs text-slate-400 mt-0.5 italic line-clamp-2">&ldquo;{b.notes}&rdquo;</p>}
                          <p className="text-emerald-400 font-black text-sm mt-1">₹{b.totalAmount}</p>
                        </td>

                        <td className="px-4 py-4 max-w-[180px]">
                          <p className="font-semibold text-white">{b.timeSlot}</p>
                          <p className="text-xs text-slate-400 mt-0.5 flex items-start gap-1">
                            <MapPin size={11} className="text-rose-500 shrink-0 mt-0.5" />
                            <span className="line-clamp-2">{b.location}</span>
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          {b.assignedEmployeeName ? (
                            <div className="flex items-center gap-2">
                              <img src={b.assignedEmployeeAvatar} alt={b.assignedEmployeeName} className="w-8 h-8 rounded-lg object-cover border border-slate-700" />
                              <div>
                                <p className="font-bold text-white text-xs">{b.assignedEmployeeName}</p>
                                <span className="text-[11px] text-amber-400 font-bold flex items-center gap-0.5">
                                  <Star size={10} className="fill-amber-400" />{b.assignedEmployeeRating}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <span className="text-[11px] font-black bg-amber-500/10 border border-amber-500/25 text-amber-400 px-2.5 py-1 rounded-full">
                              Unassigned
                            </span>
                          )}
                        </td>

                        <td className="px-4 py-4">
                          <span className={`text-[11px] font-black px-2.5 py-1 rounded-full capitalize ${STATUS_STYLE[b.status] || ""}`}>
                            {b.status.replace("_", " ")}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-right">
                          <button
                            onClick={() => { setAssignTarget(b); setAssignEmpId(""); }}
                            className={`text-xs font-bold px-3 py-2 rounded-xl transition ${
                              b.assignedEmployeeName
                                ? "bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300"
                                : "bg-purple-600/20 border border-purple-500/30 hover:bg-purple-600/30 text-purple-400"
                            }`}
                          >
                            {b.assignedEmployeeName ? "Reassign" : "Assign Pro"}
                          </button>
                        </td>
                      </tr>
                    ))}

                    {bookings.length === 0 && (
                      <tr>
                        <td colSpan={7} className="text-center py-20 text-slate-500">
                          <Package size={40} className="mx-auto mb-3 opacity-30" />
                          <p className="font-bold">No orders yet</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* ════════════════════════ ADD EMPLOYEE MODAL ════════════════════════ */}
      {showAddEmp && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white flex items-center gap-2">
                <User size={18} className="text-blue-400" /> Create Employee Account
              </h3>
              <button onClick={() => setShowAddEmp(false)} className="text-slate-500 hover:text-white transition">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddEmployee} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Full Name *</label>
                <input
                  required placeholder="e.g. Ramesh Verma"
                  value={empForm.name}
                  onChange={(e) => setEmpForm({ ...empForm, name: e.target.value })}
                  className="w-full h-11 px-4 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500 transition"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Phone *</label>
                  <input
                    required type="tel" placeholder="9876543210"
                    value={empForm.phone}
                    onChange={(e) => setEmpForm({ ...empForm, phone: e.target.value })}
                    className="w-full h-11 px-4 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Email *</label>
                  <input
                    required type="email" placeholder="name@easyservice.com"
                    value={empForm.email}
                    onChange={(e) => setEmpForm({ ...empForm, email: e.target.value })}
                    className="w-full h-11 px-4 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Password *</label>
                  <input
                    required type="password" placeholder="••••••••"
                    value={empForm.password}
                    onChange={(e) => setEmpForm({ ...empForm, password: e.target.value })}
                    className="w-full h-11 px-4 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Category *</label>
                  <select
                    value={empForm.category}
                    onChange={(e) => setEmpForm({ ...empForm, category: e.target.value })}
                    className="w-full h-11 px-4 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition"
                  >
                    {SERVICE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Joining Date</label>
                  <input
                    type="date" value={empForm.joiningDate}
                    onChange={(e) => setEmpForm({ ...empForm, joiningDate: e.target.value })}
                    className="w-full h-11 px-3 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Age</label>
                  <input
                    type="number" placeholder="26" value={empForm.age}
                    onChange={(e) => setEmpForm({ ...empForm, age: e.target.value })}
                    className="w-full h-11 px-3 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm placeholder:text-slate-600 focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Date of Birth</label>
                  <input
                    type="date" value={empForm.dob}
                    onChange={(e) => setEmpForm({ ...empForm, dob: e.target.value })}
                    className="w-full h-11 px-3 bg-slate-800 border border-slate-700 rounded-xl text-white text-xs focus:outline-none focus:border-purple-500 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Aadhaar Number</label>
                <input
                  placeholder="1234-5678-9012"
                  value={empForm.aadhaarNumber}
                  onChange={(e) => setEmpForm({ ...empForm, aadhaarNumber: e.target.value })}
                  className="w-full h-11 px-4 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm font-mono placeholder:text-slate-600 focus:outline-none focus:border-purple-500 transition"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddEmp(false)}
                  className="flex-1 h-11 bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300 font-bold rounded-xl text-sm transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-11 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm transition shadow-lg shadow-blue-500/20"
                >
                  Create Employee
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ════════════════════════ ASSIGN MODAL ════════════════════════ */}
      {assignTarget && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-black text-white">Assign Order</h3>
              <button onClick={() => setAssignTarget(null)} className="text-slate-500 hover:text-white transition">
                <X size={20} />
              </button>
            </div>

            <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4 space-y-1">
              <p className="font-mono font-bold text-purple-400 text-sm">{assignTarget.id}</p>
              <p className="font-bold text-white">{assignTarget.serviceName}</p>
              <p className="text-xs text-slate-400">{assignTarget.clientName} · {assignTarget.date} · {assignTarget.timeSlot}</p>
            </div>

            <form onSubmit={handleAssign} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Select Technician</label>
                <select
                  required value={assignEmpId}
                  onChange={(e) => setAssignEmpId(e.target.value)}
                  className="w-full h-12 px-4 bg-slate-800 border border-slate-700 rounded-xl text-white text-sm focus:outline-none focus:border-purple-500 transition"
                >
                  <option value="">— Choose Employee —</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} · {emp.category || emp.primarySkill} · ⭐{emp.rating}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setAssignTarget(null)}
                  className="flex-1 h-11 bg-slate-800 border border-slate-700 hover:border-slate-600 text-slate-300 font-bold rounded-xl text-sm transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 h-11 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl text-sm transition shadow-lg shadow-purple-500/20"
                >
                  Confirm Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
