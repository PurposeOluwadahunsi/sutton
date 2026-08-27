"use client";

import { useState, useRef, useEffect } from "react";
import { ChatMessage, ChatRole } from "@/components/chat-message";
import { ChatInput } from "@/components/chat-input";
import { ChatEmptyState } from "@/components/chat-empty-state";
import { MemoryStatus } from "@/components/memory-status";

type Message = {
  id: string;
  role: ChatRole;
  content: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [memoryState, setMemoryState] = useState<"idle" | "saving" | "saved" | "pending">("idle");
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;

    setError(null);
    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text };
    const assistantId = crypto.randomUUID();

    setMessages((prev) => [...prev, userMsg, { id: assistantId, role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);
    setMemoryState("saving");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Something went wrong reaching Sutton.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let full = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
        setMessages((prev) =>
          prev.map((m) => (m.id === assistantId ? { ...m, content: full } : m))
        );
      }

      setMemoryState("saved");
      setTimeout(() => setMemoryState("idle"), 2500);
    } catch (err) {
      setError("Sutton couldn't respond just now. Please try again.");
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId ? { ...m, content: "Sorry, I couldn't process that. Try again." } : m
        )
      );
      setMemoryState("pending");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between px-4 md:px-6 h-14 border-b border-line shrink-0">
        <div className="text-[14px] font-medium hidden md:block">Chat</div>
        <div className="ml-auto">
          <MemoryStatus state={memoryState} />
        </div>
      </header>

      {messages.length === 0 ? (
        <ChatEmptyState onPick={sendMessage} />
      ) : (
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-4">
          <div className="max-w-3xl mx-auto space-y-4">
            {messages.map((m) => (
              <ChatMessage
                key={m.id}
                role={m.role}
                content={m.content}
                streaming={loading && m.id === messages[messages.length - 1].id && m.role === "assistant"}
              />
            ))}
            {error && (
              <p className="text-[12.5px] text-red-500/80 text-center">{error}</p>
            )}
          </div>
        </div>
      )}

      <ChatInput value={input} onChange={setInput} onSend={() => sendMessage(input)} loading={loading} />
    </div>
  );
}