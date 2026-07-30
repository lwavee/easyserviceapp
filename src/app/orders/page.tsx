"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  FileText, ArrowLeft, Clock, MapPin, Phone, 
  CheckCircle2, AlertCircle, Calendar, Star, ShieldCheck, User
} from "lucide-react";
import ServiceCarousel, { ServiceItem } from "@/components/home/ServiceCarousel";
import { getStoredBookings, saveBookings } from "@/lib/store";
import { Booking } from "@/types";
import { useIsApp } from "@/lib/useIsApp";

const mostBookedServices: ServiceItem[] = [
  {
    title: "Plumber",
    image: "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?q=80&w=800&auto=format&fit=crop",
    href: "/services/plumbing",
    tag: "Popular",
  },
  {
    title: "AC Repair Service",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
    href: "/services/ac-repair",
    tag: "Best Seller",
  },
  {
    title: "Bathroom Deep Cleaning",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop",
    href: "/services/cleaning",
  },
  {
    title: "Electrician Doorstep Fix",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
    href: "/services/electrician",
  },
];

export default function OrdersPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const isApp = useIsApp();

  useEffect(() => {
    const list = getStoredBookings();
    setBookings(list);
  }, []);

  const filteredBookings = bookings.filter((b) => {
    if (filter === "active") return b.status !== "completed" && b.status !== "cancelled";
    if (filter === "completed") return b.status === "completed";
    return true;
  });

  const handleCancelBooking = (bookingId: string) => {
    const updated = bookings.map((b) =>
      b.id === bookingId ? { ...b, status: "cancelled" as const } : b
    );
    setBookings(updated);
    saveBookings(updated);
  };

  return (
    <div className={`min-h-screen bg-slate-50 dark:bg-background pb-20 ${isApp ? 'pt-0' : 'pt-16'}`}>
      {/* Page Header */}
      <header className={`bg-background border-b border-border/40 py-4 px-6 sticky z-20 ${isApp ? 'top-0' : 'top-16'}`}>
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-foreground p-1.5 hover:bg-muted rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-xl md:text-2xl font-extrabold text-foreground text-center flex-1">
            My Orders
          </h1>
          <div className="w-8" />
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-6">
        
        {/* Filter Tabs */}
        <div className="flex gap-2 bg-card border border-border p-1.5 rounded-2xl max-w-md mx-auto shadow-2xs">
          <button
            onClick={() => setFilter("all")}
            className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-all ${
              filter === "all"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Orders ({bookings.length})
          </button>
          <button
            onClick={() => setFilter("active")}
            className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-all ${
              filter === "active"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Active ({bookings.filter(b => b.status !== "completed" && b.status !== "cancelled").length})
          </button>
          <button
            onClick={() => setFilter("completed")}
            className={`flex-1 py-2 text-xs font-extrabold rounded-xl transition-all ${
              filter === "completed"
                ? "bg-blue-600 text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Completed ({bookings.filter(b => b.status === "completed").length})
          </button>
        </div>

        {/* Orders List */}
        {filteredBookings.length === 0 ? (
          <div className="bg-card border border-border/70 rounded-3xl p-8 text-center shadow-2xs space-y-4 max-w-xl mx-auto">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-muted/60 flex items-center justify-center text-muted-foreground/60">
              <FileText className="w-10 h-10 stroke-[1.5]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xl font-bold text-foreground">
                No orders found
              </h2>
              <p className="text-sm text-muted-foreground">
                You haven't placed any doorstep service requests yet.
              </p>
            </div>

            <div className="pt-2">
              <Link href="/services">
                <button className="w-full max-w-sm py-3.5 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-2xl shadow-md transition-all">
                  Book a Service Now
                </button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <div
                key={booking.id}
                className="bg-card border border-border rounded-3xl p-6 shadow-2xs space-y-4 transition-all hover:shadow-md"
              >
                {/* Top Bar: Booking ID & Status Pill */}
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <div>
                    <span className="text-[11px] font-bold text-muted-foreground uppercase tracking-wider block">
                      Booking ID
                    </span>
                    <span className="text-base font-mono font-extrabold text-blue-600">
                      {booking.id}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-extrabold capitalize ${
                        booking.status === "completed"
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                          : booking.status === "cancelled"
                          ? "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/30"
                          : "bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/30"
                      }`}
                    >
                      {booking.status === "assigned"
                        ? "Confirmed & Assigned"
                        : booking.status.replace("_", " ")}
                    </span>
                  </div>
                </div>

                {/* Service Details & Schedule */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h3 className="text-base font-extrabold text-foreground">
                      {booking.serviceName}
                    </h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                      {booking.date} at {booking.timeSlot}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                      {booking.location}
                    </p>
                  </div>

                  {/* Technician & OTP Section */}
                  <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-border/70 space-y-3">
                    {booking.startOtp && booking.status !== "completed" && (
                      <div className="flex items-center justify-between bg-blue-600/10 border border-blue-500/30 px-3 py-2 rounded-xl">
                        <span className="text-[11px] font-bold text-muted-foreground">
                          Technician Arrival OTP:
                        </span>
                        <span className="font-mono font-black text-blue-600 dark:text-blue-400 text-lg tracking-widest">
                          {booking.startOtp}
                        </span>
                      </div>
                    )}

                    {booking.assignedEmployeeName ? (
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2.5">
                          {booking.assignedEmployeeAvatar && (
                            <img
                              src={booking.assignedEmployeeAvatar}
                              alt={booking.assignedEmployeeName}
                              className="w-9 h-9 rounded-xl object-cover border border-border shrink-0"
                            />
                          )}
                          <div>
                            <p className="font-bold text-foreground">{booking.assignedEmployeeName}</p>
                            <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                              <Star size={11} className="fill-amber-400 text-amber-400" /> {booking.assignedEmployeeRating || 4.9} Verified Pro
                            </p>
                          </div>
                        </div>
                        {booking.assignedEmployeePhone && (
                          <a
                            href={`tel:${booking.assignedEmployeePhone}`}
                            className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-colors"
                            title="Call Technician"
                          >
                            <Phone size={14} />
                          </a>
                        )}
                      </div>
                    ) : (
                      <p className="text-xs text-muted-foreground italic">
                        Technician assignment in progress...
                      </p>
                    )}
                  </div>
                </div>

                {/* Footer Payment Status & Action Button */}
                <div className="border-t border-border pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-muted-foreground font-semibold">Payment Mode: </span>
                    <span className="font-extrabold text-slate-900 dark:text-white">
                      {booking.paymentStatus === "cod" ? `Cash on Delivery (₹${booking.totalAmount})` : `Paid Online (₹${booking.totalAmount})`}
                    </span>
                  </div>

                  {booking.status !== "completed" && booking.status !== "cancelled" && (
                    <button
                      onClick={() => handleCancelBooking(booking.id)}
                      className="text-xs font-bold text-red-600 hover:underline text-left sm:text-right"
                    >
                      Cancel Order
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Most Booked Services Carousel */}
        <div className="pt-6">
          <ServiceCarousel
            title="Most Booked Services"
            items={mostBookedServices}
            viewAllHref="/services"
          />
        </div>
      </main>
    </div>
  );
}
