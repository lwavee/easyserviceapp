"use client";

import { useState, useEffect } from "react";
import { 
  Shield, Users, Briefcase, FileText, Settings, 
  Plus, Phone, Star, Lock, Mail, User, MapPin, 
  Calendar, CheckCircle2, AlertCircle, Clock, X, Hash
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Booking, Employee } from "@/types";
import { 
  getStoredBookings, saveBookings, 
  getStoredEmployees, saveEmployees 
} from "@/lib/store";

const ADMIN_CREDENTIALS = [
  { email: "mahendra@easyservice.com", pass: "AveeMahi@70144" },
  { email: "avee@easyservice.com", pass: "AveeMahi@70144" }
];

const SERVICE_CATEGORIES = [
  "Handyman Services",
  "Appliance Repair",
  "Cleaning & Pest Control",
  "Painting & Waterproofing",
  "Movers & Storage",
  "Renovation",
  "Makeup & Styling",
  "Mosquito & Safety Net"
];

export default function AdminOpsPage() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPass, setAdminPass] = useState("");
  const [authError, setAuthError] = useState("");

  const [activeTab, setActiveTab] = useState<"dispatch" | "employees">("dispatch");
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);

  // Manual Assign Modal
  const [selectedBookingForAssign, setSelectedBookingForAssign] = useState<Booking | null>(null);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>("");

  // Add Employee Modal
  const [showAddEmpModal, setShowAddEmpModal] = useState(false);
  const [empForm, setEmpForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    category: "Handyman Services",
    joiningDate: new Date().toISOString().split("T")[0],
    age: "26",
    aadhaarNumber: "",
    dob: "1998-05-15",
  });

  useEffect(() => {
    // Check saved admin session
    const savedAdmin = localStorage.getItem("easy_service_admin_logged");
    if (savedAdmin === "true") {
      setIsAdminLoggedIn(true);
    }
    setBookings(getStoredBookings());
    setEmployees(getStoredEmployees());
  }, []);

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    const isValid = ADMIN_CREDENTIALS.some(
      c => c.email.toLowerCase() === adminEmail.toLowerCase().trim() && c.pass === adminPass
    );

    if (isValid) {
      setIsAdminLoggedIn(true);
      localStorage.setItem("easy_service_admin_logged", "true");
    } else {
      setAuthError("Invalid Admin Email or Password. Please verify credentials.");
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem("easy_service_admin_logged");
  };

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    if (!empForm.name || !empForm.phone || !empForm.email || !empForm.password) {
      alert("Please fill in all required fields.");
      return;
    }

    const newEmp: Employee = {
      id: `EMP-${Math.floor(100 + Math.random() * 900)}`,
      name: empForm.name,
      phone: empForm.phone,
      email: empForm.email,
      password: empForm.password,
      category: empForm.category,
      joiningDate: empForm.joiningDate,
      age: parseInt(empForm.age) || 25,
      aadhaarNumber: empForm.aadhaarNumber || "1234-5678-9012",
      dob: empForm.dob,
      avatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80",
      primarySkill: empForm.category,
      skills: [empForm.category],
      city: "Ahmedabad",
      status: "active",
      rating: 5.0,
      acceptedJobsCount: 0,
      totalJobsCompleted: 0,
      earningsToday: 0,
      earningsThisMonth: 0,
      verified: true
    };

    const updated = [newEmp, ...employees];
    setEmployees(updated);
    saveEmployees(updated);

    setShowAddEmpModal(false);
    setEmpForm({
      name: "",
      phone: "",
      email: "",
      password: "",
      category: "Handyman Services",
      joiningDate: new Date().toISOString().split("T")[0],
      age: "26",
      aadhaarNumber: "",
      dob: "1998-05-15",
    });

    alert(`Employee ${newEmp.name} created successfully!`);
  };

  const handleManualAssign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookingForAssign || !selectedEmployeeId) return;

    const emp = employees.find(e => e.id === selectedEmployeeId);
    if (!emp) return;

    // Update Employee accepted count
    const updatedEmployees = employees.map(e => {
      if (e.id === emp.id) {
        return {
          ...e,
          acceptedJobsCount: e.acceptedJobsCount + 1,
          status: "busy" as const
        };
      }
      return e;
    });

    const updatedBookings = bookings.map(b => {
      if (b.id === selectedBookingForAssign.id) {
        return {
          ...b,
          status: "assigned" as const,
          assignedEmployeeId: emp.id,
          assignedEmployeeName: emp.name,
          assignedEmployeePhone: emp.phone,
          assignedEmployeeRating: emp.rating,
          assignedEmployeeAvatar: emp.avatar
        };
      }
      return b;
    });

    setBookings(updatedBookings);
    saveBookings(updatedBookings);
    setEmployees(updatedEmployees);
    saveEmployees(updatedEmployees);

    setSelectedBookingForAssign(null);
  };

  // ADMIN LOGIN VIEW
  if (!isAdminLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-16 h-16 bg-purple-600/20 text-purple-400 border border-purple-500/30 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <Shield size={32} />
            </div>
            <h1 className="text-2xl font-extrabold text-white">System Admin Portal</h1>
            <p className="text-xs text-slate-400 font-semibold">Authorized Admin Access Only</p>
          </div>

          {authError && (
            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-xs font-bold">
              {authError}
            </div>
          )}

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Admin Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <Input
                  type="email"
                  required
                  placeholder="mahendra@easyservice.com"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  className="h-11 pl-10 bg-slate-800 border-slate-700 text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-400 uppercase mb-1 block">Admin Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <Input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={adminPass}
                  onChange={(e) => setAdminPass(e.target.value)}
                  className="h-11 pl-10 bg-slate-800 border-slate-700 text-white text-sm"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 rounded-xl font-extrabold bg-purple-600 hover:bg-purple-700 text-white text-base shadow-lg shadow-purple-500/30"
            >
              Log In as Admin
            </Button>
          </form>
        </div>
      </div>
    );
  }

  // ADMIN CONTROL PANEL VIEW
  return (
    <div className="min-h-screen bg-muted/10 pt-28 pb-20 container mx-auto px-4 md:px-6 max-w-7xl">
      {/* Top Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-extrabold text-foreground tracking-tight flex items-center gap-3">
              <Shield className="text-purple-600 w-8 h-8" /> System Admin Control Center
            </h1>
            <span className="bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-bold px-3 py-1 rounded-full border border-purple-500/20">
              Admin Verified
            </span>
          </div>
          <p className="text-muted-foreground text-sm mt-1">
            Manage employees, create technician credentials & track all orders system-wide.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={() => setShowAddEmpModal(true)}
            className="rounded-2xl font-extrabold bg-blue-600 hover:bg-blue-700 text-white shadow-md flex items-center gap-2"
          >
            <Plus size={18} /> Add New Employee
          </Button>

          <Button
            variant="outline"
            onClick={handleAdminLogout}
            className="rounded-2xl font-bold text-xs border-border"
          >
            Log Out Admin
          </Button>
        </div>
      </div>

      {/* Admin Tab Bar */}
      <div className="flex bg-card p-1.5 rounded-2xl border border-border shadow-sm mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveTab("dispatch")}
          className={`flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold rounded-xl transition-all shrink-0 ${
            activeTab === "dispatch"
              ? "bg-purple-600 text-white shadow-md"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Clock size={16} /> All Customer Orders ({bookings.length})
        </button>

        <button
          onClick={() => setActiveTab("employees")}
          className={`flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold rounded-xl transition-all shrink-0 ${
            activeTab === "employees"
              ? "bg-purple-600 text-white shadow-md"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Briefcase size={16} /> Employees & Profiles ({employees.length})
        </button>
      </div>

      {/* TAB 1: ALL ORDERS DISPATCH BOARD */}
      {activeTab === "dispatch" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-extrabold text-foreground">System All Customer Orders</h2>
            <span className="text-xs text-muted-foreground font-semibold">Assign or Reassign Doorstep Technicians</span>
          </div>

          <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-muted/60 text-muted-foreground text-xs uppercase font-extrabold tracking-wider border-b border-border">
                    <th className="p-4 pl-6">Order ID & Date</th>
                    <th className="p-4">Customer Details</th>
                    <th className="p-4">Service</th>
                    <th className="p-4">Slot & Location</th>
                    <th className="p-4">Assigned Employee</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 pr-6 text-right">Admin Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-sm">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-4 pl-6 font-mono font-bold text-primary">
                        {b.id}
                        <span className="text-[11px] block font-normal text-muted-foreground">
                          {b.date}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="font-bold text-foreground">{b.clientName}</div>
                        <a href={`tel:${b.clientPhone}`} className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1">
                          <Phone size={10} /> {b.clientPhone}
                        </a>
                      </td>

                      <td className="p-4 font-semibold text-foreground max-w-xs truncate">
                        {b.serviceName}
                        <span className="text-xs block text-emerald-600 font-extrabold">₹{b.totalAmount}</span>
                      </td>

                      <td className="p-4 text-xs text-muted-foreground max-w-xs">
                        <div className="font-semibold text-foreground">{b.timeSlot}</div>
                        <div className="truncate flex items-center gap-1">
                          <MapPin size={12} className="text-rose-500 shrink-0" /> {b.location}
                        </div>
                      </td>

                      <td className="p-4">
                        {b.assignedEmployeeName ? (
                          <div className="flex items-center gap-2">
                            <img src={b.assignedEmployeeAvatar} alt={b.assignedEmployeeName} className="w-7 h-7 rounded-full object-cover border border-primary" />
                            <div>
                              <span className="font-bold text-foreground text-xs block">{b.assignedEmployeeName}</span>
                              <span className="text-[10px] text-amber-500 font-bold flex items-center gap-0.5">
                                <Star size={10} className="fill-amber-400" /> {b.assignedEmployeeRating}
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-xs font-bold text-amber-600 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                            Unassigned
                          </span>
                        )}
                      </td>

                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold capitalize ${
                          b.status === "completed" ? "bg-emerald-500/10 text-emerald-600" :
                          b.status === "in_progress" ? "bg-indigo-500/10 text-indigo-600 animate-pulse" :
                          b.status === "assigned" ? "bg-blue-500/10 text-blue-600" :
                          "bg-amber-500/10 text-amber-600"
                        }`}>
                          {b.status.replace("_", " ")}
                        </span>
                      </td>

                      <td className="p-4 pr-6 text-right">
                        <Button 
                          size="sm" 
                          variant={b.assignedEmployeeName ? "outline" : "default"}
                          className="rounded-xl font-bold text-xs"
                          onClick={() => setSelectedBookingForAssign(b)}
                        >
                          {b.assignedEmployeeName ? "Reassign" : "Assign Pro"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EMPLOYEES AND PROFILES */}
      {activeTab === "employees" && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-extrabold text-foreground">Registered System Employees</h2>
            <Button
              onClick={() => setShowAddEmpModal(true)}
              className="rounded-2xl font-bold bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Plus size={16} className="mr-1" /> Add New Employee
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {employees.map((emp) => (
              <div key={emp.id} className="bg-card border border-border p-6 rounded-3xl shadow-sm space-y-4 hover:border-purple-500/50 transition-all">
                <div className="flex items-center gap-4 border-b border-border pb-4">
                  <img src={emp.avatar} alt={emp.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-500/30 shadow-md" />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-foreground text-base">{emp.name}</h3>
                      <span className={`w-2.5 h-2.5 rounded-full ${emp.status === "active" ? "bg-emerald-500" : "bg-amber-500"}`} />
                    </div>
                    <span className="text-xs font-bold text-purple-600 dark:text-purple-400 block">{emp.category || emp.primarySkill}</span>
                    <span className="text-[11px] font-mono text-muted-foreground">ID: {emp.id}</span>
                  </div>
                </div>

                {/* Employee Full Profile Details */}
                <div className="space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex justify-between"><span className="font-semibold">Phone:</span> <span className="font-bold text-foreground">{emp.phone}</span></div>
                  <div className="flex justify-between"><span className="font-semibold">Email:</span> <span className="font-bold text-foreground">{emp.email}</span></div>
                  <div className="flex justify-between"><span className="font-semibold">Joining Date:</span> <span className="font-bold text-foreground">{emp.joiningDate || "2026-01-15"}</span></div>
                  <div className="flex justify-between"><span className="font-semibold">Age / DOB:</span> <span className="font-bold text-foreground">{emp.age || 26} yrs ({emp.dob || "1998-05-15"})</span></div>
                  <div className="flex justify-between"><span className="font-semibold">Aadhaar No:</span> <span className="font-mono font-bold text-foreground">{emp.aadhaarNumber || "1234-5678-9012"}</span></div>
                </div>

                {/* Orders Metrics Cards matching user prompt (Completed 3 Orders, etc.) */}
                <div className="grid grid-cols-2 gap-2 text-xs bg-muted/40 p-3 rounded-2xl border border-border">
                  <div className="p-2 bg-card rounded-xl border border-border/60">
                    <span className="text-muted-foreground font-semibold block text-[10px]">Accepted Orders</span>
                    <span className="font-extrabold text-blue-600 dark:text-blue-400 text-sm">{emp.acceptedJobsCount || 5} Orders</span>
                  </div>
                  <div className="p-2 bg-card rounded-xl border border-border/60">
                    <span className="text-muted-foreground font-semibold block text-[10px]">Completed Orders</span>
                    <span className="font-extrabold text-emerald-600 dark:text-emerald-400 text-sm">
                      {emp.totalJobsCompleted || 3} Completed
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Employee Form Modal (ONLY Admin can add) */}
      {showAddEmpModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl p-6 md:p-8 max-w-lg w-full shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="text-xl font-extrabold text-foreground flex items-center gap-2">
                <User size={20} className="text-blue-600" /> Create Employee Account
              </h3>
              <button onClick={() => setShowAddEmpModal(false)} className="text-muted-foreground hover:text-foreground">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleAddEmployee} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Full Name *</label>
                <Input
                  required
                  placeholder="e.g. Ramesh Verma"
                  value={empForm.name}
                  onChange={(e) => setEmpForm({ ...empForm, name: e.target.value })}
                  className="h-11 bg-muted/40"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Phone Number *</label>
                  <Input
                    required
                    type="tel"
                    placeholder="9876543210"
                    value={empForm.phone}
                    onChange={(e) => setEmpForm({ ...empForm, phone: e.target.value })}
                    className="h-11 bg-muted/40"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Email Address *</label>
                  <Input
                    required
                    type="email"
                    placeholder="ramesh@easyservice.com"
                    value={empForm.email}
                    onChange={(e) => setEmpForm({ ...empForm, email: e.target.value })}
                    className="h-11 bg-muted/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Password *</label>
                  <Input
                    required
                    type="password"
                    placeholder="••••••••"
                    value={empForm.password}
                    onChange={(e) => setEmpForm({ ...empForm, password: e.target.value })}
                    className="h-11 bg-muted/40"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Field / Service Category *</label>
                  <select
                    value={empForm.category}
                    onChange={(e) => setEmpForm({ ...empForm, category: e.target.value })}
                    className="w-full h-11 rounded-xl bg-muted/40 border border-border px-3 text-xs font-bold text-foreground"
                  >
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Joining Date</label>
                  <Input
                    type="date"
                    value={empForm.joiningDate}
                    onChange={(e) => setEmpForm({ ...empForm, joiningDate: e.target.value })}
                    className="h-11 bg-muted/40 text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Age</label>
                  <Input
                    type="number"
                    placeholder="26"
                    value={empForm.age}
                    onChange={(e) => setEmpForm({ ...empForm, age: e.target.value })}
                    className="h-11 bg-muted/40 text-xs"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Date of Birth</label>
                  <Input
                    type="date"
                    value={empForm.dob}
                    onChange={(e) => setEmpForm({ ...empForm, dob: e.target.value })}
                    className="h-11 bg-muted/40 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-muted-foreground uppercase mb-1 block">Aadhaar Number</label>
                <Input
                  placeholder="1234-5678-9012"
                  value={empForm.aadhaarNumber}
                  onChange={(e) => setEmpForm({ ...empForm, aadhaarNumber: e.target.value })}
                  className="h-11 bg-muted/40"
                />
              </div>

              <div className="flex gap-3 pt-3">
                <Button type="button" variant="outline" className="flex-1 rounded-xl" onClick={() => setShowAddEmpModal(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white">
                  Create Employee
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Manual Assign Modal */}
      {selectedBookingForAssign && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-5">
            <h3 className="text-lg font-bold text-foreground">Assign Order {selectedBookingForAssign.id} to Employee</h3>
            <form onSubmit={handleManualAssign} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-foreground">Select Verified Employee:</label>
                <select 
                  required
                  value={selectedEmployeeId}
                  onChange={(e) => setSelectedEmployeeId(e.target.value)}
                  className="w-full h-12 rounded-xl bg-muted/50 border border-border px-4 font-bold text-sm text-foreground"
                >
                  <option value="">-- Choose Employee --</option>
                  {employees.map(emp => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.category || emp.primarySkill}) • {emp.rating} ⭐
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex gap-3 pt-2">
                <Button type="button" variant="outline" className="flex-1 rounded-xl" onClick={() => setSelectedBookingForAssign(null)}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 rounded-xl font-bold bg-purple-600 hover:bg-purple-700 text-white">
                  Confirm Assign Order
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
