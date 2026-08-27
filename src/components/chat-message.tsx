export type ChatRole = "user" | "assistant";

export function ChatMessage({
  role,
  content,
  streaming,
}: {
  role: ChatRole;
  content: string;
  streaming?: boolean;
}) {
  const isUser = role === "user";

  return (
    <div className={`flex w-full animate-fade-slide-up ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] md:max-w-[70%] px-4 py-3 text-[14.5px] leading-relaxed whitespace-pre-wrap ${
          isUser
            ? "bg-ink text-paper rounded-2xl rounded-br-sm"
            : "bg-white border border-line rounded-2xl rounded-bl-sm text-ink"
        }`}
      >
        {content}
        {streaming && (
          <span className="inline-block w-1.5 h-3.5 ml-0.5 -mb-0.5 bg-current opacity-60 animate-pulse-dot" />
        )}
      </div>
    </div>
  );
}