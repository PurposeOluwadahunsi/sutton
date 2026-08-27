const DEMO_LEDGER = [
  { customer: "Chika Okafor", amount: "₦45,000", item: "3 bags of rice", status: "pending", due: "2026-09-05" },
  { customer: "Tunde Bello", amount: "₦12,500", item: "Cooking oil (5L)", status: "overdue", due: "2026-08-10" },
  { customer: "Amaka Nwosu", amount: "₦8,000", item: "Beans (1 bag)", status: "paid", due: "2026-08-01" },
  { customer: "Ibrahim Musa", amount: "₦21,000", item: "Rice + Garri", status: "pending", due: "2026-09-12" },
];

function StatusPill({ status }: { status: string }) {
  const styles: Record<string, string> = {
    pending: "bg-accentSoft text-accent",
    overdue: "bg-red-50 text-red-500",
    paid: "bg-emerald-50 text-emerald-600",
  };
  return (
    <span className={`text-[11.5px] px-2 py-0.5 rounded-full font-medium capitalize ${styles[status]}`}>
      {status}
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

function LedgerRow({ row }: { row: (typeof DEMO_LEDGER)[number] }) {
  return (
    <>
      {/* Mobile card */}
      <div className="sm:hidden border-b border-line last:border-0 px-4 py-3">
        <div className="flex items-center justify-between mb-1">
          <span className="font-medium text-[13.5px]">{row.customer}</span>
          <StatusPill status={row.status} />
        </div>
        <div className="flex items-center justify-between text-[12.5px] text-muted">
          <span>{row.item}</span>
          <span>{row.amount}</span>
        </div>
        <div className="text-[11.5px] text-muted mt-0.5">Due {row.due}</div>
      </div>

      {/* Table row */}
      <tr className="hidden sm:table-row border-b border-line last:border-0">
        <td className="px-4 py-3">{row.customer}</td>
        <td className="px-4 py-3">{row.amount}</td>
        <td className="px-4 py-3 text-muted">{row.item}</td>
        <td className="px-4 py-3"><StatusPill status={row.status} /></td>
        <td className="px-4 py-3 text-muted">{row.due}</td>
      </tr>
    </>
  );
}

function LedgerTable({ rows, caption }: { rows: typeof DEMO_LEDGER; caption: string }) {
  return (
    <section>
      <h2 className="text-[13px] font-medium text-ink/70 mb-3">{caption}</h2>
      <div className="border border-line rounded-xl overflow-hidden bg-white">
        <table className="w-full text-[13.5px]">
          <thead className="hidden sm:table-header-group">
            <tr className="border-b border-line text-left text-muted text-[12px]">
              <th className="px-4 py-2.5 font-medium">Customer</th>
              <th className="px-4 py-2.5 font-medium">Amount</th>
              <th className="px-4 py-2.5 font-medium">Item</th>
              <th className="px-4 py-2.5 font-medium">Status</th>
              <th className="px-4 py-2.5 font-medium">Due date</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <LedgerRow key={i} row={row} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function LedgerPage() {
  const outstanding = DEMO_LEDGER.filter((r) => r.status !== "paid");
  const totalOutstanding = outstanding.reduce(
    (sum, r) => sum + Number(r.amount.replace(/[₦,]/g, "")),
    0
  );
  const pendingCount = DEMO_LEDGER.filter((r) => r.status === "pending").length;

  return (
    <div className="h-full overflow-y-auto">
      <header className="flex items-center px-4 md:px-6 h-14 border-b border-line">
        <div className="text-[14px] font-medium">Ledger</div>
      </header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-8">
        <p className="text-[12px] text-muted -mt-2">Demo data shown below, not yet connected to live records.</p>

        <div className="grid grid-cols-3 gap-3">
          <SummaryCard label="Outstanding" value={`₦${totalOutstanding.toLocaleString()}`} sub={`${outstanding.length} open`} />
          <SummaryCard label="Pending payments" value={String(pendingCount)} sub="awaiting due date" />
          <SummaryCard label="Recent transactions" value={String(DEMO_LEDGER.length)} sub="last 30 days" />
        </div>

        <LedgerTable rows={outstanding} caption="Outstanding debts" />
        <LedgerTable rows={DEMO_LEDGER} caption="Recent transactions" />
      </div>
    </div>
  );
}