const EXAMPLES = [
  "Chika owes me ₦45,000 for 3 bags of rice",
  "Add 20 bags of rice to inventory",
  "Who owes me money?",
  "How much does Chika owe me?",
];

export function ChatEmptyState({ onPick }: { onPick: (prompt: string) => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center animate-fade-slide-up">
      <div className="text-2xl md:text-[26px] font-semibold tracking-tight mb-2">Sutton</div>
      <p className="text-[15px] text-ink/80 mb-1.5">Your business, remembered.</p>
      <p className="text-[13.5px] text-muted mb-8 max-w-sm">
        Track debts, inventory and customers simply by talking.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-md">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => onPick(ex)}
            className="text-left text-[13px] px-3.5 py-3 rounded-xl border border-line bg-white hover:border-ink/25 hover:bg-black/[0.015] transition-colors"
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}