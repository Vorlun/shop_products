import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthSessionProvider } from "@/components/providers/session-provider";
import { AnnouncementBar } from "@/components/shared/announcement-bar";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { AuthModal } from "@/components/auth/auth-modal";
import { ToastContainer } from "@/components/shared/toast-container";
import { FloatingCartBar } from "@/components/shared/floating-cart-bar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PepMarket — Research-Grade Peptides",
  description: "Advanced peptide compounds for laboratory research and analytical evaluation.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AuthSessionProvider>
          <AnnouncementBar />
          <Header />
          {children}
          <Footer />
          <AuthModal />
          <ToastContainer />
          <FloatingCartBar />
        </AuthSessionProvider>
      </body>
    </html>
  );
}
