/* ChatGPT note: This file belongs to the cash summary section.
   Edit here when you want to add:
   - cash drops
   - withdrawals
   - initial fund
   - shortage or overage logic
*/

export default function CashSummarySection() {
  return (
    <section className="panel-card rounded-[2rem] p-6">
      <h3 className="text-2xl font-bold">Cash Summary</h3>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <Field label="Initial Fund Received" />
        <Field label="Total No. of Drops" />
        <Field label="Amount per Drop" />
        <Field label="Last Drop" />
        <Field label="Cash Withdrawals" />
      </div>

      <div className="mt-4">
        <label className="block rounded-3xl border border-orange-200 bg-orange-50/70 p-4">
          <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-brand-ember">
            Remarks
          </span>
          <textarea
            className="min-h-28 w-full rounded-2xl border border-orange-200 bg-white px-4 py-3"
            placeholder="Optional cashier remarks"
          />
        </label>
      </div>
    </section>
  );
}

function Field({ label }) {
  return (
    <label className="rounded-3xl border border-orange-200 bg-orange-50/70 p-4">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-brand-ember">
        {label}
      </span>
      <input className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3" placeholder="0.00" />
    </label>
  );
}
