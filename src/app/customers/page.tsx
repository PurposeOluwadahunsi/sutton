const DEMO_CUSTOMERS = [
  { name: "Chika Okafor", balance: "₦45,000", activity: "Bought rice — 2 days ago", status: "owing" },
  { name: "Tunde Bello", balance: "₦12,500", activity: "Payment overdue since Aug 10", status: "overdue" },
  { name: "Amaka Nwosu", balance: "₦0", activity: "Paid in full — 3 weeks ago", status: "clear" },
  { name: "Ibrahim Musa", balance: "₦21,000", activity: "Bought rice + garri — yesterday", status: "owing" },
];

function StatusPill({ status }: { status: string }) {
  const styles: Record<string, string> = {
    owing: "bg-accentSoft text-accent",
    overdue: "bg-red-50 text-red-500",
    clear: "bg-emerald-50 text-emerald-600",
  };
  const label: Record<string, string> = { owing: "Owing", overdue: "Overdue", clear: "Clear" };
  return (
    <span className={`text-[11.5px] px-2 py-0.5 rounded-full font-medium ${styles[status]}`}>
      {label[status]}
    </span>
  );
}

function SummaryCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="border border-line rounded-xl bg-white px-4 py-3.5">
      <div className="text-[12px] text-muted mb-1">{label}</div>
      <div className="text-[19px] font-semibold tracking-tight">{value}</div>
      {sub && <div className="text-[11.5px] text-muted mt-0.5">{sub}</div>}
    </div>
  );
}

export default function CustomersPage() {
  const owingCount = DEMO_CUSTOMERS.filter((c) => c.status !== "clear").length;

  return (
    <div className="h-full overflow-y-auto">
      <header className="flex items-center px-4 md:px-6 h-14 border-b border-line">
        <div className="text-[14px] font-medium">Customers</div>
      </header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6">
        <p className="text-[12px] text-muted -mt-2">Demo data shown below — not yet connected to live records.</p>

        <div className="grid grid-cols-3 gap-3">
          <SummaryCard label="Total customers" value={String(DEMO_CUSTOMERS.length)} />
          <SummaryCard label="Owing" value={String(owingCount)} />
          <SummaryCard label="Cleared" value={String(DEMO_CUSTOMERS.length - owingCount)} />
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          {DEMO_CUSTOMERS.map((c, i) => (
            <div key={i} className="border border-line rounded-xl bg-white px-4 py-3.5">
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-medium text-[14px]">{c.name}</span>
                <StatusPill status={c.status} />
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[12.5px] text-muted">Balance</span>
                <span className={`text-[13px] font-medium ${c.balance === "₦0" ? "text-emerald-600" : "text-accent"}`}>
                  {c.balance}
                </span>
              </div>
              <p className="text-[12.5px] text-muted">{c.activity}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}