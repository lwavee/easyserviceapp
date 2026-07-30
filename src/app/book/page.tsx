"use client";

import { useState, Suspense, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { 
  CheckCircle2, Calendar, Clock, MapPin, User, Phone, 
  ShieldCheck, CreditCard, Edit3, X, ArrowRight, Star,
  Minus, Plus, Sparkles, Check, ChevronRight, QrCode
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Booking, Client } from "@/types";
import { getStoredBookings, saveBookings, getStoredClients, saveClients, getStoredEmployees } from "@/lib/store";
import { useAuth } from "@/context/AuthContext";
import { getServiceDataBySlug } from "@/data/servicesData";
import { useIsApp } from "@/lib/useIsApp";

const TIME_SLOTS = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM",
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM",
  "04:00 PM", "05:00 PM", "06:00 PM"
];

function BookingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { profile, isLoggedIn } = useAuth();

  const rawServiceSlug = searchParams.get("service") || "carpentry";
  const serviceData = getServiceDataBySlug(rawServiceSlug, "Bangalore");

  // User contact details
  const [clientPhone, setClientPhone] = useState(profile?.phone || "9876543210");
  const [clientName, setClientName] = useState(profile?.name || "Customer");
  const [clientEmail, setClientEmail] = useState(profile?.email || "customer@example.com");

  // Address State & Modal
  const [address, setAddress] = useState("Udayapura, Lakshmipura - 560082");
  const [pincode, setPincode] = useState("560082");
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [tempAddress, setTempAddress] = useState(address);
  const [tempPincode, setTempPincode] = useState(pincode);

  // Date & Slot State & Modal
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedSlot, setSelectedSlot] = useState<string>("");
  const [slotModalOpen, setSlotModalOpen] = useState(false);

  // Temporary Slot Selection in Modal
  const [modalSelectedDate, setModalSelectedDate] = useState<string>("");
  const [modalSelectedSlot, setModalSelectedSlot] = useState<string>("");

  // Package Quantity Stepper
  const [itemQuantity, setItemQuantity] = useState(1);

  // Payment Method: "cod" (Cash on Delivery) vs "advance" (Online Pay ₹49 Advance)
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "advance">("cod");
  const [razorpayModalOpen, setRazorpayModalOpen] = useState(false);

  // Order Complete State
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (profile) {
      if (profile.phone) setClientPhone(profile.phone);
      if (profile.name) setClientName(profile.name);
      if (profile.email) setClientEmail(profile.email);
    }
  }, [profile]);

  // Generate Date Pills (Today + next 4 days)
  const datesList = Array.from({ length: 5 }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dayName = d.toLocaleDateString("en-US", { weekday: "short" });
    const dayNum = d.getDate();
    const isoDate = d.toISOString().split("T")[0];
    const fullDisplay = d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    return { dayName, dayNum, isoDate, fullDisplay, label: `${dayName} ${dayNum}` };
  });

  const basePrice = serviceData.packages[0]?.price || 199;
  const itemTotal = basePrice * itemQuantity;
  const advanceAmount = 49;
  const balanceAmount = itemTotal - advanceAmount;

  const handleOpenSlotModal = () => {
    setModalSelectedDate(selectedDate || datesList[0].isoDate);
    setModalSelectedSlot(selectedSlot || TIME_SLOTS[1]);
    setSlotModalOpen(true);
  };

  const handleSaveSlotModal = () => {
    setSelectedDate(modalSelectedDate);
    setSelectedSlot(modalSelectedSlot);
    setSlotModalOpen(false);
  };

  const handleSaveAddressModal = () => {
    setAddress(tempAddress);
    setPincode(tempPincode);
    setAddressModalOpen(false);
  };

  const executeOrderCreation = (isPaidOnline = false) => {
    const randomId = `HT-${Math.floor(90000 + Math.random() * 9999)}`;
    const randomOtp = Math.floor(1000 + Math.random() * 9000).toString();

    // Auto-match verified expert
    const employees = getStoredEmployees();
    const matchedEmp = employees.find((e) => e.status === "active") || employees[0];

    const formattedDateDisplay = datesList.find(d => d.isoDate === selectedDate)?.fullDisplay || selectedDate;

    const newBooking: Booking = {
      id: randomId,
      clientName: clientName,
      clientPhone: clientPhone,
      clientEmail: clientEmail,
      location: address,
      pincode: pincode,
      serviceId: serviceData.slug,
      serviceName: `${serviceData.title} (${serviceData.packages[0]?.title || "Consultation"})`,
      date: formattedDateDisplay || "Today",
      timeSlot: selectedSlot || "11:00 AM",
      notes: "Standard doorstep service request.",
      totalAmount: itemTotal,
      status: "assigned",
      assignedEmployeeId: matchedEmp ? matchedEmp.id : "EMP-101",
      assignedEmployeeName: matchedEmp ? matchedEmp.name : "Rajesh Kumar",
      assignedEmployeePhone: matchedEmp ? matchedEmp.phone : "+91 91234 56789",
      assignedEmployeeRating: matchedEmp ? matchedEmp.rating : 4.9,
      assignedEmployeeAvatar: matchedEmp ? matchedEmp.avatar : "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80",
      startOtp: randomOtp,
      createdAt: new Date().toISOString(),
      paymentStatus: isPaidOnline ? "paid" : "cod",
    };

    // Persist to Store
    const existingBookings = getStoredBookings();
    saveBookings([newBooking, ...existingBookings]);

    // Persist client
    const existingClients = getStoredClients();
    const clientExists = existingClients.find((c) => c.phone === clientPhone);
    if (!clientExists) {
      saveClients([
        {
          id: `CL-${Math.floor(500 + Math.random() * 400)}`,
          name: clientName,
          phone: clientPhone,
          email: clientEmail,
          address: address,
          pincode: pincode,
          totalBookings: 1,
          totalSpent: itemTotal,
          rating: 5.0,
          tier: "New",
          joinedDate: new Date().toISOString().split("T")[0],
        },
        ...existingClients,
      ]);
    }

    setCreatedBooking(newBooking);
  };

  // SUCCESS CONFIRMATION SCREEN
  if (createdBooking) {
    return (
      <div className="max-w-xl mx-auto py-8 px-4 space-y-6 text-center">
        <div className="bg-card border border-border rounded-3xl p-8 shadow-2xl space-y-6">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto ring-8 ring-emerald-500/10">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Order Confirmed & Placed!
            </h2>
            <p className="text-xs text-muted-foreground mt-1">
              Thank you <span className="font-bold text-slate-900 dark:text-white">{createdBooking.clientName}</span>! Your doorstep expert is dispatched.
            </p>
          </div>

          {/* Technician Arrival OTP Badge */}
          <div className="bg-gradient-to-r from-blue-600/10 to-emerald-500/10 border border-blue-500/30 p-5 rounded-2xl text-center">
            <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
              Give this OTP to Technician when they arrive:
            </span>
            <span className="text-4xl font-mono font-black text-blue-600 dark:text-blue-400 tracking-widest block mt-1">
              {createdBooking.startOtp}
            </span>
          </div>

          {/* Assigned Technician Profile */}
          {createdBooking.assignedEmployeeName && (
            <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-border flex items-center gap-4 text-left">
              <img
                src={createdBooking.assignedEmployeeAvatar}
                alt={createdBooking.assignedEmployeeName}
                className="w-14 h-14 rounded-2xl object-cover border-2 border-blue-600/30 shrink-0"
              />
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-600 dark:text-blue-400 block">
                  Assigned Verified Technician
                </span>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                  {createdBooking.assignedEmployeeName}
                </h4>
                <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                  <Star size={12} className="fill-amber-400 text-amber-400" />{" "}
                  {createdBooking.assignedEmployeeRating} Rating
                  <span>•</span>
                  <a
                    href={`tel:${createdBooking.assignedEmployeePhone}`}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    {createdBooking.assignedEmployeePhone}
                  </a>
                </p>
              </div>
            </div>
          )}

          {/* Order Summary Details */}
          <div className="bg-slate-50 dark:bg-slate-800/40 p-5 rounded-2xl text-left space-y-2 text-xs text-slate-800 dark:text-slate-200 border border-border">
            <div className="flex justify-between">
              <span className="text-muted-foreground font-semibold">Booking ID:</span>
              <span className="font-mono font-bold text-blue-600">{createdBooking.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground font-semibold">Service:</span>
              <span className="font-bold text-right">{createdBooking.serviceName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground font-semibold">Address:</span>
              <span className="font-bold text-right">{createdBooking.location}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground font-semibold">Scheduled Slot:</span>
              <span className="font-bold text-right">{createdBooking.date} at {createdBooking.timeSlot}</span>
            </div>
            <div className="flex justify-between border-t border-border pt-2 text-sm">
              <span className="text-muted-foreground font-bold">Payment Method:</span>
              <span className="font-black text-emerald-600 dark:text-emerald-400">
                {createdBooking.paymentStatus === "cod" ? `Cash on Delivery (₹${createdBooking.totalAmount})` : `Paid Online (₹${createdBooking.totalAmount})`}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <Link
              href="/orders"
              className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md transition-colors flex items-center justify-center gap-2"
            >
              View My Orders <ArrowRight size={16} />
            </Link>

            <Link
              href="/services"
              className="w-full py-3 rounded-2xl border border-border bg-card hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white font-bold text-sm transition-colors"
            >
              Book Another Service
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const selectedFormattedSlot = selectedDate && selectedSlot
    ? `${datesList.find(d => d.isoDate === selectedDate)?.fullDisplay || selectedDate} at ${selectedSlot}`
    : null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      
      {/* 2-Column HomeTriangle Checkout Layout matching screenshots */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COLUMN: Order Steps */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Step 1: Send details to */}
          <div className="bg-white dark:bg-card border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Send details to</p>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">{clientPhone}</p>
            </div>
          </div>

          {/* Step 2: Address */}
          <div className="bg-white dark:bg-card border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Address</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">{address}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setTempAddress(address);
                setTempPincode(pincode);
                setAddressModalOpen(true);
              }}
              className="p-2 text-slate-500 hover:text-blue-600 transition-colors"
              title="Edit Address"
            >
              <Edit3 className="w-5 h-5" />
            </button>
          </div>

          {/* Step 3: Slots */}
          <div className="bg-white dark:bg-card border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Slots</p>
                  {selectedFormattedSlot ? (
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {selectedFormattedSlot}
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 font-medium mt-0.5">Choose arrival date and time</p>
                  )}
                </div>
              </div>
              {selectedFormattedSlot && (
                <button
                  onClick={handleOpenSlotModal}
                  className="p-2 text-slate-500 hover:text-blue-600 transition-colors"
                  title="Change Slot"
                >
                  <Edit3 className="w-5 h-5" />
                </button>
              )}
            </div>

            {!selectedFormattedSlot && (
              <button
                onClick={handleOpenSlotModal}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md transition-colors cursor-pointer"
              >
                Select Date & Time
              </button>
            )}
          </div>

          {/* Step 4: Confirm & Book Now / Payment Selection matching screenshot */}
          <div className="bg-white dark:bg-card border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">Payment Option</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-0.5">Confirm & Book Now</p>
              </div>
            </div>

            {/* Payment Method Selector Pills */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => setPaymentMethod("cod")}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  paymentMethod === "cod"
                    ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 font-extrabold ring-2 ring-blue-600/30"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-400 text-slate-700 dark:text-slate-300 font-bold"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span>Cash on Delivery</span>
                  {paymentMethod === "cod" && <Check className="w-4 h-4 text-blue-600" />}
                </div>
                <span className="text-[11px] text-muted-foreground block mt-1 font-medium">
                  Pay full ₹{itemTotal} after service
                </span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("advance")}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  paymentMethod === "advance"
                    ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 font-extrabold ring-2 ring-blue-600/30"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-400 text-slate-700 dark:text-slate-300 font-bold"
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span>Pay Advance (₹49)</span>
                  {paymentMethod === "advance" && <Check className="w-4 h-4 text-blue-600" />}
                </div>
                <span className="text-[11px] text-muted-foreground block mt-1 font-medium">
                  Online Razorpay / UPI / Card
                </span>
              </button>
            </div>

            {/* Action Submit Button */}
            {paymentMethod === "cod" ? (
              <button
                onClick={() => executeOrderCreation(false)}
                disabled={!selectedFormattedSlot}
                className={`w-full py-4 rounded-xl font-extrabold text-sm shadow-md transition-all ${
                  selectedFormattedSlot
                    ? "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                    : "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                }`}
              >
                Confirm & Book with Cash on Delivery (₹{itemTotal})
              </button>
            ) : (
              <button
                onClick={() => setRazorpayModalOpen(true)}
                disabled={!selectedFormattedSlot}
                className={`w-full py-4 rounded-xl font-extrabold text-sm shadow-md transition-all ${
                  selectedFormattedSlot
                    ? "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                    : "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                }`}
              >
                Pay ₹49 Now
              </button>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: Summary Box matching screenshots */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Service Package Quantity Card */}
          <div className="bg-white dark:bg-card border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-slate-800 dark:text-slate-200">
                {serviceData.packages[0]?.title || serviceData.title}
              </span>
              <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => setItemQuantity(Math.max(1, itemQuantity - 1))}
                  className="px-2.5 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold"
                >
                  -
                </button>
                <span className="px-3 text-xs font-bold">{itemQuantity}</span>
                <button
                  onClick={() => setItemQuantity(itemQuantity + 1)}
                  className="px-2.5 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold"
                >
                  +
                </button>
              </div>
              <span className="font-extrabold text-slate-900 dark:text-white">
                ₹{itemTotal}
              </span>
            </div>
          </div>

          {/* Payment Summary Box */}
          <div className="bg-white dark:bg-card border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs space-y-3">
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white border-b border-border pb-3">
              Payment summary
            </h4>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground font-semibold">Item total</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{itemTotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground font-semibold">Training Fee</span>
                <span className="font-bold text-slate-900 dark:text-white">₹0</span>
              </div>
              <div className="border-t border-border pt-2 flex justify-between text-sm font-extrabold text-slate-900 dark:text-white">
                <span>Total</span>
                <span>₹{itemTotal}</span>
              </div>
              {paymentMethod === "advance" ? (
                <div className="border-t border-border pt-2 flex justify-between text-xs text-blue-600 dark:text-blue-400 font-bold">
                  <span>Advance Payment</span>
                  <span>₹{advanceAmount}</span>
                </div>
              ) : (
                <div className="border-t border-border pt-2 flex justify-between text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                  <span>Payable Mode</span>
                  <span>Cash on Delivery (₹{itemTotal})</span>
                </div>
              )}
            </div>
          </div>

          {/* Notes Box matching screenshots */}
          <div className="bg-white dark:bg-card border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-2xs space-y-2 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <Sparkles className="w-4 h-4 text-amber-500" /> Notes:
            </div>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground text-[11px] leading-relaxed">
              <li>The provided cost is an approximate estimate.</li>
              <li>Final estimation will be provided after inspection.</li>
            </ul>
          </div>

        </div>

      </div>

      {/* ========================================== */}
      {/* MODAL 1: Date & Time Slot Selector Modal   */}
      {/* ========================================== */}
      {slotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setSlotModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-md bg-white dark:bg-card rounded-3xl p-6 shadow-2xl z-10 border border-border space-y-5">
            <button
              onClick={() => setSlotModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                When should the professional arrive?
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                Professional arrives at your selected time.
              </p>
            </div>

            {/* Advance Refundable Banner */}
            <div className="bg-slate-50 dark:bg-slate-800/80 p-3 rounded-2xl border border-border flex items-center gap-3 text-xs">
              <CreditCard className="w-5 h-5 text-blue-600 shrink-0" />
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Pay ₹49 (Refundable)</p>
                <p className="text-[11px] text-muted-foreground">Balance to be paid – ₹{balanceAmount}</p>
              </div>
            </div>

            {/* Date Pills Selector */}
            <div className="flex gap-2 overflow-x-auto pb-1">
              {datesList.map((d) => (
                <button
                  key={d.isoDate}
                  onClick={() => setModalSelectedDate(d.isoDate)}
                  className={`flex-1 min-w-[64px] py-3 px-2 rounded-2xl border text-center transition-all ${
                    modalSelectedDate === d.isoDate
                      ? "border-blue-600 bg-blue-50/50 dark:bg-blue-950/40 text-blue-600 font-extrabold shadow-xs"
                      : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-bold"
                  }`}
                >
                  <span className="text-[11px] block">{d.dayName}</span>
                  <span className="text-sm font-black block mt-0.5">{d.dayNum}</span>
                </button>
              ))}
            </div>

            {/* Time Slot Grid */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Select time</p>
              <div className="grid grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setModalSelectedSlot(slot)}
                    className={`py-2.5 rounded-xl border text-xs font-bold transition-all ${
                      modalSelectedSlot === slot
                        ? "border-blue-600 bg-blue-600 text-white shadow-xs"
                        : "border-slate-200 dark:border-slate-700 hover:border-blue-400 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Proceed Button */}
            <button
              onClick={handleSaveSlotModal}
              className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md transition-colors cursor-pointer"
            >
              Proceed
            </button>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* MODAL 2: Address Edit Modal                */}
      {/* ========================================== */}
      {addressModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setAddressModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-md bg-white dark:bg-card rounded-3xl p-6 shadow-2xl z-10 border border-border space-y-4">
            <button
              onClick={() => setAddressModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Edit Service Address
            </h3>

            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Full Address
                </label>
                <textarea
                  rows={3}
                  value={tempAddress}
                  onChange={(e) => setTempAddress(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Pincode
                </label>
                <input
                  type="text"
                  value={tempPincode}
                  onChange={(e) => setTempPincode(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium"
                />
              </div>
            </div>

            <button
              onClick={handleSaveAddressModal}
              className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md transition-colors cursor-pointer"
            >
              Save Address
            </button>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* MODAL 3: Online Razorpay Payment Modal     */}
      {/* ========================================== */}
      {razorpayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setRazorpayModalOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />
          <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl z-10 border border-border flex flex-col md:flex-row">
            
            {/* Left Blue Banner matching screenshot 4 */}
            <div className="w-full md:w-5/12 bg-blue-600 text-white p-6 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center font-black">
                    H
                  </div>
                  <span className="font-extrabold text-sm tracking-tight">HOMETRIANGLE ONLINE</span>
                </div>

                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-xs">
                  <span className="text-xs text-blue-100 block">Price Summary</span>
                  <span className="text-3xl font-black block mt-0.5">₹49</span>
                </div>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-white/10 flex items-center justify-between">
                  <span>Using as {clientPhone}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
                <div className="p-3 rounded-xl bg-white/10 flex items-center justify-between">
                  <span>Offers on UPI & Cards</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              <span className="text-[10px] text-blue-200">Secured by Razorpay</span>
            </div>

            {/* Right Options matching screenshot 4 */}
            <div className="w-full md:w-7/12 p-6 bg-white dark:bg-slate-900 space-y-6">
              <div className="flex justify-between items-center border-b border-border pb-3">
                <h4 className="font-extrabold text-slate-900 dark:text-white text-base">Payment Options</h4>
                <button
                  onClick={() => setRazorpayModalOpen(false)}
                  className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* UPI QR Code View */}
              <div className="space-y-4 text-center">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-border inline-block mx-auto">
                  <div className="w-40 h-40 bg-white p-2 rounded-xl border border-slate-200 mx-auto flex items-center justify-center">
                    <QrCode className="w-32 h-32 text-slate-900" />
                  </div>
                  <p className="text-[11px] font-bold text-slate-600 dark:text-slate-400 mt-2">
                    Scan QR using any UPI App (GPay, PhonePe, Paytm)
                  </p>
                </div>

                <button
                  onClick={() => {
                    setRazorpayModalOpen(false);
                    executeOrderCreation(true);
                  }}
                  className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md transition-colors cursor-pointer"
                >
                  Simulate Payment Complete (Pay ₹49)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function BookPage() {
  const isApp = useIsApp();
  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-background pb-20 ${isApp ? 'pt-4' : 'pt-20'}`}>
      <Suspense fallback={<div className="text-center py-20">Loading Checkout Portal...</div>}>
        <BookingForm />
      </Suspense>
    </div>
  );
}
