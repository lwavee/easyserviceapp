import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import DownloadAppBanner from "@/components/layout/DownloadAppBanner";
import { AuthProvider } from "@/context/AuthContext";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Easy Service | Doorstep Home Services & Appliance Repair",
  description: "Book expert electricians, plumbers, painters, appliance repair, deep cleaning and salon services instantly.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Easy Service",
    statusBarStyle: "black-translucent"
  }
};

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground relative">
        <AuthProvider>
          <Navbar />
          <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
          <Footer />
          <MobileBottomNav />
          <DownloadAppBanner />
        </AuthProvider>

        {/* Service Worker Registration Script */}
        <Script
          id="register-sw"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', function() {
                  navigator.serviceWorker.register('/sw.js').catch(function(err) {
                    console.log('ServiceWorker registration failed: ', err);
                  });
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
