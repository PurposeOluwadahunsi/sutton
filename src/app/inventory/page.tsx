const DEMO_INVENTORY = [
  { item: "Rice", quantity: 42, unit: "bags", status: "ok", lastActivity: "Added 20 bags — 2 days ago" },
  { item: "Cooking oil", quantity: 15, unit: "5L cans", status: "ok", lastActivity: "Sold 3 cans — 5 hours ago" },
  { item: "Beans", quantity: 3, unit: "bags", status: "low", lastActivity: "Sold 1 bag — yesterday" },
  { item: "Garri", quantity: 27, unit: "bags", status: "ok", lastActivity: "Restocked — 1 week ago" },
  { item: "Sugar", quantity: 2, unit: "cartons", status: "low", lastActivity: "Sold 4 cartons — 3 days ago" },
];

function StockPill({ status }: { status: string }) {
  const styles: Record<string, string> = {
    ok: "bg-emerald-50 text-emerald-600",
    low: "bg-red-50 text-red-500",
  };
  const label: Record<string, string> = { ok: "In stock", low: "Low stock" };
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

export default function InventoryPage() {
  const lowStock = DEMO_INVENTORY.filter((r) => r.status === "low").length;

  return (
    <div className="h-full overflow-y-auto">
      <header className="flex items-center px-4 md:px-6 h-14 border-b border-line">
        <div className="text-[14px] font-medium">Inventory</div>
      </header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 space-y-6">
        <p className="text-[12px] text-muted -mt-2">Demo data shown below — not yet connected to live records.</p>

        <div className="grid grid-cols-3 gap-3">
          <SummaryCard label="Total products" value={String(DEMO_INVENTORY.length)} />
          <SummaryCard label="Low stock" value={String(lowStock)} sub="needs restock" />
          <SummaryCard label="Recent changes" value="3" sub="last 24 hours" />
        </div>

        <div className="border border-line rounded-xl overflow-hidden bg-white">
          {/* Mobile cards */}
          <div className="sm:hidden">
            {DEMO_INVENTORY.map((row, i) => (
              <div key={i} className="border-b border-line last:border-0 px-4 py-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-medium text-[13.5px]">{row.item}</span>
                  <StockPill status={row.status} />
                </div>
                <div className="flex items-center justify-between text-[12.5px] text-muted">
                  <span>{row.quantity} {row.unit}</span>
                </div>
                <div className="text-[11.5px] text-muted mt-0.5">{row.lastActivity}</div>
              </div>
            ))}
          </div>

          {/* Table */}
          <table className="w-full text-[13.5px] hidden sm:table">
            <thead>
              <tr className="border-b border-line text-left text-muted text-[12px]">
                <th className="px-4 py-2.5 font-medium">Item</th>
                <th className="px-4 py-2.5 font-medium">Quantity</th>
                <th className="px-4 py-2.5 font-medium">Unit</th>
                <th className="px-4 py-2.5 font-medium">Stock status</th>
                <th className="px-4 py-2.5 font-medium">Last activity</th>
              </tr>
            </thead>
            <tbody>
              {DEMO_INVENTORY.map((row, i) => (
                <tr key={i} className="border-b border-line last:border-0">
                  <td className="px-4 py-3 font-medium">{row.item}</td>
                  <td className="px-4 py-3">{row.quantity}</td>
                  <td className="px-4 py-3 text-muted">{row.unit}</td>
                  <td className="px-4 py-3"><StockPill status={row.status} /></td>
                  <td className="px-4 py-3 text-muted">{row.lastActivity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}