"use client";

import * as React from "react";
import { MessageCircle, X, Send, Square } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { v4 as uuidv4 } from "uuid";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MarkdownRender } from "./MarkdownRender";
import { EDITORIAL_EASE } from "@/components/motion/EditorialMotion";
import { SITE } from "@/lib/site";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const emptySubscribe = () => () => {};

function getSessionSnapshot(): string {
  if (typeof window === "undefined") return "";
  let id = localStorage.getItem("portfolio_chat_session");
  if (!id) {
    id = uuidv4();
    localStorage.setItem("portfolio_chat_session", id);
  }
  return id;
}

export function GlobalChatWidget({
  initialOpen = false,
  onClose,
}: {
  initialOpen?: boolean;
  onClose?: () => void;
} = {}) {
  const [isOpen, setIsOpen] = React.useState(initialOpen);
  const [message, setMessage] = React.useState("");
  const [chatHistory, setChatHistory] = React.useState<ChatMessage[]>([]);
  const [isStreaming, setIsStreaming] = React.useState(false);
  const sessionId = React.useSyncExternalStore(
    emptySubscribe,
    getSessionSnapshot,
    () => ""
  );

  const abortControllerRef = React.useRef<AbortController | null>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory, isStreaming]);

  const toggleChat = () => {
    setIsOpen((prev) => {
      const next = !prev;
      if (!next && onClose) onClose();
      return next;
    });
  };

  const cancelStream = React.useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  }, []);

  const handleSendMessage = React.useCallback(
    async (e: React.FormEvent, msgOverride?: string) => {
      e.preventDefault();
      const msgToSend = (msgOverride || message).trim();
      if (!msgToSend || !sessionId) return;

      cancelStream();

      setChatHistory((prev) => [
        ...prev,
        { role: "user", content: msgToSend },
        { role: "assistant", content: "" },
      ]);
      setMessage("");
      setIsStreaming(true);

      const controller = new AbortController();
      abortControllerRef.current = controller;

      try {
        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: msgToSend, sessionId }),
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Server error: ${response.status}`);
        }

        const reader = response.body?.getReader();
        if (!reader) throw new Error("No reader available");

        const decoder = new TextDecoder();

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });

          setChatHistory((prev) => {
            const updated = [...prev];
            const lastIdx = updated.length - 1;
            if (lastIdx >= 0 && updated[lastIdx].role === "assistant") {
              updated[lastIdx] = {
                ...updated[lastIdx],
                content: updated[lastIdx].content + chunk,
              };
            }
            return updated;
          });
        }
      } catch (error: unknown) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        console.error("Chat error:", error);
        setChatHistory((prev) => {
          const updated = [...prev];
          const lastIdx = updated.length - 1;
          if (
            lastIdx >= 0 &&
            updated[lastIdx].role === "assistant" &&
            !updated[lastIdx].content
          ) {
            updated[lastIdx] = {
              ...updated[lastIdx],
              content: "Sorry, something went wrong. Please try again.",
            };
          }
          return updated;
        });
      } finally {
        setIsStreaming(false);
        abortControllerRef.current = null;
      }
    },
    [message, sessionId, cancelStream]
  );

  return (
    <div
      className={`fixed z-50 flex flex-col items-end gap-3 ${
        isOpen
          ? "inset-0 sm:inset-auto sm:bottom-6 sm:right-6"
          : "bottom-5 right-5 sm:bottom-6 sm:right-6"
      }`}
    >
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="w-full h-full sm:w-auto sm:h-auto"
          >
            <div className="w-full h-full sm:w-[420px] sm:h-[580px] sm:max-h-[78vh] shadow-2xl border-0 sm:border border-[#292929] rounded-none sm:rounded-2xl overflow-hidden flex flex-col bg-[#111111]">
              {/* Header */}
              <div className="bg-[#141414] border-b border-[#292929] px-4 py-3.5 flex items-center justify-between select-none">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-9 w-9 border border-[#292929]">
                      <AvatarImage src="/profilePic.png" alt={SITE.name} />
                      <AvatarFallback className="bg-[#171717] text-[#F2F0EB] font-mono text-xs">
                        {SITE.shortName}
                      </AvatarFallback>
                    </Avatar>
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#818CF8] border-2 border-[#141414]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-sm font-semibold text-[#F2F0EB]">
                      {SITE.name.split(" ")[0]}&apos;s Assistant
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#999999]">
                      {isStreaming ? "Responding…" : "Portfolio RAG Assistant"}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={toggleChat}
                  aria-label="Close chat"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#292929] bg-[#171717] text-[#999999] hover:text-[#F2F0EB] hover:border-[#3f3f3f] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Messages */}
              <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide bg-[#090909]"
              >
                <div className="flex gap-2.5">
                  <Avatar className="h-7 w-7 border border-[#292929] mt-0.5 shrink-0">
                    <AvatarImage src="/profilePic.png" alt="AI" />
                    <AvatarFallback className="text-[10px] bg-[#171717] text-[#F2F0EB]">
                      AI
                    </AvatarFallback>
                  </Avatar>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm border border-[#292929] bg-[#141414] p-3.5 text-sm leading-relaxed text-[#D8D5CF]">
                    <p>
                      Hi! Ask me anything about {SITE.name}&apos;s projects, tech
                      stack, background, or how to get in touch.
                    </p>
                  </div>
                </div>

                <AnimatePresence mode="popLayout">
                  {chatHistory.map((chat, index) => {
                    const isActiveStreamBubble =
                      isStreaming &&
                      chat.role === "assistant" &&
                      index === chatHistory.length - 1 &&
                      chat.content === "";

                    if (isActiveStreamBubble) return null;

                    return (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`flex gap-2.5 ${
                          chat.role === "user" ? "justify-end" : ""
                        }`}
                      >
                        {chat.role === "assistant" && (
                          <Avatar className="h-7 w-7 border border-[#292929] mt-0.5 shrink-0">
                            <AvatarImage src="/profilePic.png" alt="AI" />
                            <AvatarFallback className="text-[10px] bg-[#171717] text-[#F2F0EB]">
                              AI
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div
                          className={`max-w-[85%] rounded-2xl p-3.5 text-sm leading-relaxed ${
                            chat.role === "user"
                              ? "rounded-tr-sm bg-[#F2F0EB] text-[#090909]"
                              : "rounded-tl-sm border border-[#292929] bg-[#141414] text-[#D8D5CF] editorial-prose"
                          }`}
                        >
                          {chat.role === "assistant" ? (
                            <MarkdownRender content={chat.content} />
                          ) : (
                            <p className="whitespace-pre-wrap">{chat.content}</p>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {isStreaming &&
                  chatHistory.length > 0 &&
                  chatHistory[chatHistory.length - 1].role === "assistant" &&
                  chatHistory[chatHistory.length - 1].content === "" && (
                    <div className="flex gap-2.5">
                      <Avatar className="h-7 w-7 border border-[#292929] mt-0.5 shrink-0">
                        <AvatarImage src="/profilePic.png" alt="AI" />
                        <AvatarFallback className="text-[10px] bg-[#171717] text-[#F2F0EB]">
                          AI
                        </AvatarFallback>
                      </Avatar>
                      <div className="rounded-2xl rounded-tl-sm border border-[#292929] bg-[#141414] px-4 py-3 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-[#818CF8] rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 bg-[#818CF8] rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 bg-[#818CF8] rounded-full animate-bounce" />
                      </div>
                    </div>
                  )}

                {chatHistory.length === 0 && (
                  <div className="pt-2 space-y-2.5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#878787]">
                      Suggested
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "What is your tech stack?",
                        "Tell me about your projects",
                        "What skills do you have?",
                        "How can I contact you?",
                      ].map((q) => (
                        <button
                          key={q}
                          type="button"
                          onClick={(e) => handleSendMessage(e, q)}
                          className="text-left text-xs rounded-full border border-[#292929] bg-[#141414] text-[#D8D5CF] hover:text-[#F2F0EB] hover:border-[#818CF8]/60 px-3.5 py-2 transition-colors cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Input Footer */}
              <div className="p-3 bg-[#141414] border-t border-[#292929]">
                <form
                  onSubmit={(e) => handleSendMessage(e)}
                  className="flex items-center gap-2"
                >
                  <input
                    type="text"
                    placeholder="Ask about projects or skills…"
                    aria-label="Type your message to AI assistant"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="flex-1 h-11 rounded-full border border-[#292929] bg-[#090909] px-4 text-sm text-[#F2F0EB] placeholder:text-[#666666] focus:outline-none focus:ring-1 focus:ring-[#818CF8] focus:border-[#818CF8]"
                  />
                  {isStreaming && (
                    <button
                      type="button"
                      onClick={cancelStream}
                      aria-label="Stop generating"
                      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20 cursor-pointer"
                    >
                      <Square className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={!message.trim()}
                    aria-label="Send message"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2F0EB] text-[#090909] hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={toggleChat}
        aria-label={isOpen ? "Close AI chat assistant" : "Open AI chat assistant"}
        className={`h-12 px-4 rounded-full border border-[#292929] bg-[#141414]/95 backdrop-blur-md text-[#F2F0EB] hover:border-[#818CF8]/60 hover:bg-[#1a1a1a] shadow-2xl transition-all duration-200 z-50 items-center gap-2.5 cursor-pointer ${
          isOpen ? "hidden sm:inline-flex" : "inline-flex"
        }`}
      >
        {isOpen ? (
          <X className="h-4 w-4" aria-hidden="true" />
        ) : (
          <>
            <span className="h-1.5 w-1.5 rounded-full bg-[#818CF8]" aria-hidden="true" />
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] hidden sm:inline">
              Ask AI
            </span>
          </>
        )}
      </button>
    </div>
  );
}
