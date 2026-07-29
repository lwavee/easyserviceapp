"use client";

import Link from "next/link";
import { FileText, ArrowLeft } from "lucide-react";
import ServiceCarousel, { ServiceItem } from "@/components/home/ServiceCarousel";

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
    href: "/services/bathroom-cleaning",
  },
  {
    title: "Electrician Doorstep Fix",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
    href: "/services/electrician",
  },
];

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background pb-20">
      {/* Header */}
      <header className="bg-background border-b border-border/40 py-4 px-6 sticky top-[76px] md:top-0 z-20">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <Link href="/" className="md:hidden text-foreground p-1 hover:bg-muted rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-xl md:text-2xl font-bold text-foreground text-center flex-1">
            My Orders
          </h1>
          <div className="w-6 md:hidden" />
        </div>
      </header>

      <main className="max-w-xl md:max-w-4xl mx-auto px-4 py-6 space-y-8">
        {/* Empty Orders Card matching Screenshot 2 */}
        <div className="bg-card border border-border/70 rounded-3xl p-8 text-center shadow-xs space-y-4">
          <div className="w-20 h-20 mx-auto rounded-3xl bg-muted/60 flex items-center justify-center text-muted-foreground/60">
            <FileText className="w-10 h-10 stroke-[1.5]" />
          </div>

          <div className="space-y-1">
            <h2 className="text-xl font-bold text-foreground">
              No requests yet!
            </h2>
            <p className="text-sm text-muted-foreground">
              Start by placing a request now
            </p>
          </div>

          <div className="pt-2">
            <Link href="/services">
              <button className="w-full max-w-sm py-3.5 px-6 bg-blue-600 hover:bg-blue-700 text-white font-bold text-base rounded-2xl shadow-md transition-all">
                Start a project
              </button>
            </Link>
          </div>
        </div>

        {/* Most Booked Services Carousel matching Screenshot 2 */}
        <div className="pt-2">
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
