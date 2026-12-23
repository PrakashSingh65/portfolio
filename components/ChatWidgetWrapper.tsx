"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { MessageCircle } from "lucide-react";

const GlobalChatWidget = dynamic(
  () => import("./GlobalChatWidget").then((mod) => mod.GlobalChatWidget),
  { ssr: false }
);

export default function ChatWidgetWrapper() {
  const [opened, setOpened] = useState(false);

  if (!opened) {
    return (
      <button
        type="button"
        onClick={() => setOpened(true)}
        aria-label="Open AI portfolio assistant"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 h-12 px-4 rounded-full border border-[#292929] bg-[#141414]/95 backdrop-blur-md text-[#F2F0EB] hover:border-[#818CF8]/60 hover:bg-[#1a1a1a] shadow-2xl transition-all duration-200 z-40 inline-flex items-center gap-2.5 cursor-pointer"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#818CF8]" aria-hidden="true" />
        <MessageCircle className="h-4 w-4 text-[#F2F0EB]" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] hidden sm:inline">
          Ask AI
        </span>
      </button>
    );
  }

  return <GlobalChatWidget initialOpen={true} onClose={() => setOpened(false)} />;
}
