import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import ScrollToTopButton from "@/app/ui/ScrollToTopButton";
import { CartProvider } from "@/app/context/CartContext";
import { AuthProvider } from "@/app/context/AuthContext";
import WhatsAppButton from "@/app/components/whatsapp/WhatsAppButton";
import "./globals.css";

// --- FONT DEFINITIONS ---
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
// ------------------------

export const metadata: Metadata = {
  title: "Handcrafted Haven",
  description: "Curated handcrafted products",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen`}
      >
        <AuthProvider>
          <CartProvider>

            {/* MAIN CONTENT */}
            <main className="flex-1">{children}</main>

            {/* GLOBAL UI */}
            <ScrollToTopButton />
            <WhatsAppButton />

          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
