"use client";

import { useRef, KeyboardEvent } from "react";

export function ChatInput({
  value,
  onChange,
  onSend,
  loading,
}: {
  value: string;
  onChange: (v: string) => void;
  onSend: () => void;
  loading: boolean;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !loading) onSend();
    }
  }

  return (
    <div className="border-t border-line bg-paper px-4 md:px-6 py-3 md:py-4">
      <div className="max-w-3xl mx-auto flex items-end gap-2 bg-white border border-line rounded-2xl px-3 py-2 focus-within:border-ink/30 transition-colors">
        <textarea
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Tell Sutton what happened..."
          rows={1}
          disabled={loading}
          className="flex-1 resize-none max-h-40 bg-transparent outline-none text-[14.5px] py-1.5 px-1 placeholder:text-muted disabled:opacity-60"
          style={{ minHeight: "24px" }}
          onInput={(e) => {
            const t = e.currentTarget;
            t.style.height = "auto";
            t.style.height = Math.min(t.scrollHeight, 160) + "px";
          }}
        />
        <button
          onClick={onSend}
          disabled={loading || !value.trim()}
          aria-label="Send message"
          className="shrink-0 w-8 h-8 rounded-full bg-ink text-paper flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-85 transition-opacity"
        >
          {loading ? (
            <span className="w-2.5 h-2.5 rounded-full bg-paper animate-pulse-dot" />
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}