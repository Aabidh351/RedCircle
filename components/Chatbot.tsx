"use client";

import { useState } from "react";

type Message = {
  role: "user" | "bot";
  text: string;
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hello! I'm RedCircle's Blood Donation Assistant. How can I help you today?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();

    const userMessage = message.trim();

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
      {isOpen && (
        <div className="mb-4 flex h-112.5 w-85 flex-col overflow-hidden rounded-2xl border border-[#EDE4DF] bg-white shadow-2xl sm:w-95">
          <div className="flex items-center justify-between bg-[#8E2337] px-5 py-4 text-white">
            <div>
              <h3 className="font-bold">RedCircle Assistant</h3>
              <p className="text-xs text-white/80">
                Your blood donation guide
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-xl hover:text-white/70"
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto bg-[#F7F3EF] p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm ${
                    item.role === "user"
                      ? "rounded-br-sm bg-[#8E2337] text-white"
                      : "rounded-bl-sm border border-[#EDE4DF] bg-white text-[#35272A]"
                  }`}
                >
                  {item.text}
                </div>
              </div>
            ))}

            {loading && (
              <p className="text-sm text-[#8C7E79]">
                Assistant is typing...
              </p>
            )}
          </div>

          <form
            onSubmit={sendMessage}
            className="flex gap-2 border-t border-[#EDE4DF] bg-white p-3"
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about blood donation..."
              maxLength={2000}
              className="min-w-0 flex-1 rounded-xl border border-[#EDE4DF] px-3 py-2 text-sm outline-none focus:border-[#8E2337]"
            />

            <button
              type="submit"
              disabled={!message.trim() || loading}
              className="rounded-xl bg-[#8E2337] px-4 py-2 text-sm font-semibold text-white hover:bg-[#701B2B] disabled:opacity-50"
            >
              Send
            </button>
          </form>

          <p className="bg-white px-3 pb-3 text-center text-[10px] text-[#A99D98]">
            AI-generated information. Consult a healthcare professional for medical advice.
          </p>
        </div>
      )}

      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#8E2337] text-2xl text-white shadow-lg transition hover:scale-105"
        aria-label="Open blood donation assistant"
      >
        {isOpen ? "×" : "💬"}
      </button>
    </div>
  );
}
