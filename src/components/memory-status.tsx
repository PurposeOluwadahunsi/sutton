"use client";

type MemoryState = "idle" | "saving" | "saved" | "pending";

export function MemoryStatus({ state }: { state: MemoryState }) {
  const config: Record<MemoryState, { label: string; dot: string }> = {
    idle: { label: "Memory active", dot: "bg-emerald-500" },
    saving: { label: "Saving to memory...", dot: "bg-accent animate-pulse-dot" },
    saved: { label: "Business memory saved", dot: "bg-emerald-500" },
    pending: { label: "Memory sync pending", dot: "bg-muted animate-pulse-dot" },
  };

  const { label, dot } = config[state];

  return (
    <div className="flex items-center gap-1.5 text-[12px] text-muted transition-opacity duration-300">
      <span className={`w-1.5 h-1.5 rounded-full ${dot}`} />
      {label}
    </div>
  );
}