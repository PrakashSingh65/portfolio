import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidgetWrapper from "@/components/ChatWidgetWrapper";
import { ScrollProgressBar } from "@/components/motion/EditorialMotion";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[100] px-4 py-2 bg-[#F2F0EB] text-[#090909] rounded-full text-sm font-semibold shadow-lg"
      >
        Skip to main content
      </a>
      <ScrollProgressBar />
      <Header />
      <main id="main-content" className="min-h-screen">
        {children}
      </main>
      <ChatWidgetWrapper />
      <Footer />
    </>
  );
}
