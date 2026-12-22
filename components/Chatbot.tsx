
"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "bot";
  text: string;
};

const suggestions = [
  "Who can donate blood?",
  "How should I prepare for donation?",
  "What happens after donating blood?",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hello! 👋 Welcome to RedCircle. I'm here to help you with blood donation questions. How can I help you today?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const sendMessage = async (
    e?: React.FormEvent,
    suggestedMessage?: string
  ) => {
    e?.preventDefault();

    const userMessage = (suggestedMessage || message).trim();

    if (!userMessage || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/chatbot`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: userMessage,
            history: messages,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "bot", text: data.reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text:
            error instanceof Error
              ? error.message
              : "Sorry, I couldn't connect. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* Chat Window */}
      {isOpen && (
        <div className="fixed inset-3 bottom-3 flex flex-col overflow-hidden rounded-3xl border border-[#EDE4DF] bg-white shadow-2xl sm:absolute sm:inset-auto sm:bottom-20 sm:right-0 sm:h-145 sm:w-100">
          
          {/* Header */}
          <div className="relative overflow-hidden bg-[#8E2337] px-5 py-5 text-white">
            <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-white/5" />
            
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-2xl">
                  🤖
                </div>

                <div>
                  <h3 className="font-bold tracking-wide">
                    RedCircle Assistant
                  </h3>

                  <div className="mt-1 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-400" />
                    <p className="text-xs text-white/80">
                      Your blood donation guide
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close chatbot"
                className="flex h-9 w-9 items-center justify-center rounded-full text-2xl text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                ×
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-5 overflow-y-auto bg-[#FAF8F6] p-4 sm:p-5">
            
            {messages.length === 1 && (
              <div className="py-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A99D98]">
                  Welcome to RedCircle
                </p>

                <h4 className="mt-2 text-xl font-bold text-[#35272A]">
                  How can I help you?
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-[#8C7E79]">
                  Ask me anything about donating blood, eligibility,
                  preparation, and recovery.
                </p>

                <div className="mt-5 space-y-2">
                  <p className="mb-2 text-xs font-semibold text-[#8C7E79]">
                    SUGGESTED QUESTIONS
                  </p>

                  {suggestions.map((item) => (
                    <button
                      key={item}
                      onClick={() => sendMessage(undefined, item)}
                      disabled={loading}
                      className="block w-full rounded-xl border border-[#EDE4DF] bg-white px-4 py-3 text-left text-sm text-[#625B57] transition hover:border-[#8E2337] hover:bg-[#FFF9F8] hover:text-[#8E2337] disabled:opacity-50"
                    >
                      {item}
                      <span className="float-right">→</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex items-end gap-2 ${
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {item.role === "bot" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#8E2337]/10 text-sm">
                    🤖
                  </div>
                )}

                <div
                  className={`max-w-[85%] whitespace-pre-wrap wrap-break-word rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                    item.role === "user"
                      ? "rounded-br-md bg-[#8E2337] text-white"
                      : "rounded-bl-md border border-[#EDE4DF] bg-white text-[#35272A]"
                  }`}
                >
                  {item.text}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex items-end gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#8E2337]/10 text-sm">
                  ❤️
                </div>

                <div className="flex items-center gap-1 rounded-2xl rounded-bl-md border border-[#EDE4DF] bg-white px-4 py-4">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#8E2337]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#8E2337] [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#8E2337] [animation-delay:300ms]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="border-t border-[#EDE4DF] bg-white p-4"
          >
            <div className="flex items-center gap-2 rounded-2xl border border-[#EDE4DF] bg-[#FAF8F6] p-2 transition focus-within:border-[#8E2337]">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={2000}
                placeholder="Ask me anything..."
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-[#35272A] outline-none placeholder:text-[#A99D98]"
              />

              <button
                type="submit"
                disabled={!message.trim() || loading}
                aria-label="Send message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8E2337] text-white transition hover:bg-[#701B2B] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
              </button>
            </div>

            <p className="mt-3 text-center text-[10px] leading-relaxed text-[#A99D98]">
              AI-generated information. Always consult a healthcare
              professional for medical advice.
            </p>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
        className="ml-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-[#8E2337] text-2xl text-white shadow-xl transition duration-300 hover:scale-105 hover:bg-[#701B2B]"
      >
        {isOpen ? (
          <span className="text-3xl">×</span>
        ) : (
          <span>💬</span>
        )}
      </button>
    </div>
  );
}
