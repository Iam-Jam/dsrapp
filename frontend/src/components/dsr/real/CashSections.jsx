import { getInitialFundRunningRows, getSalesSummary, toMoney } from "../../../features/dsr/calculations";
import { inputClass, panelClass, readonlyInputClass } from "./blueTheme";

/* ChatGPT note: This file belongs to:
   - cash sales withdrawals and cash discounts
   - cash drops
   - initial fund
   - cashier x-reading
   - sales summary
*/

export default function CashSections({ draft, onWithdrawalChange, onDropChange, onAddDrop, onLedgerChange, onFieldChange, onCashierReadingChange }) {
  const runningRows = getInitialFundRunningRows(draft);
  const summary = getSalesSummary(draft);
  const xReadingShort = Number.parseFloat(draft.cashierReading.cashPullOut || 0) - Number.parseFloat(draft.cashierReading.cashCollected || 0);

  return (
    <>
      <div className="grid gap-4 xl:grid-cols-2">
        <section className={panelClass}>
          <div className="border-b border-[#d4e0f8] px-5 py-4">
            <h3 className="text-2xl font-bold text-[#02114b]">Cash Sales Withdrawals and Cash Discounts</h3>
          </div>
          <div className="overflow-x-auto p-5">
            <table className="min-w-[620px] w-full text-left">
              <thead>
                <tr className="text-xs uppercase tracking-[0.18em] text-[#0a2a92]">
                  <th className="px-2 py-2">Name</th>
                  <th className="px-2 py-2">Particulars</th>
                  <th className="px-2 py-2">Amount</th>
                </tr>
              </thead>
              <tbody>
                {draft.cashWithdrawals.map((row, index) => (
                  <tr className="border-b border-[#edf3ff]" key={index}>
                    <td className="px-2 py-2"><input className={inputClass} data-nav-group="withdrawals" data-nav-row={index} data-nav-field="name" value={row.name} onChange={(e) => onWithdrawalChange(index, "name", e.target.value)} /></td>
                    <td className="px-2 py-2"><input className={inputClass} data-nav-group="withdrawals" data-nav-row={index} data-nav-field="particulars" value={row.particulars} onChange={(e) => onWithdrawalChange(index, "particulars", e.target.value)} /></td>
                    <td className="px-2 py-2"><input className={inputClass} data-nav-group="withdrawals" data-nav-row={index} data-nav-field="amount" value={row.amount} onChange={(e) => onWithdrawalChange(index, "amount", e.target.value)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className={panelClass}>
          <div className="flex items-center justify-between gap-4 border-b border-[#d4e0f8] px-5 py-4">
            <h3 className="text-2xl font-bold text-[#02114b]">Cash Drops</h3>
            <button
              className="rounded-full border border-[#1e4cd2] bg-[#e8eefA] px-4 py-2 font-semibold text-[#0a2a92]"
              onClick={onAddDrop}
              type="button"
            >
              + Add Row
            </button>
          </div>
          <div className="overflow-x-auto p-5">
            <table className="min-w-[620px] w-full text-left">
              <thead>
                <tr className="text-xs uppercase tracking-[0.18em] text-[#0a2a92]">
                  <th className="px-2 py-2">Label</th>
                  <th className="px-2 py-2">Amount</th>
                  <th className="px-2 py-2">Time</th>
                </tr>
              </thead>
              <tbody>
                {draft.cashPullOuts.map((row, index) => (
                  <tr className="border-b border-[#edf3ff]" key={row.label}>
                    <td className="px-2 py-2 font-semibold text-[#02114b]">{row.label}</td>
                    <td className="px-2 py-2"><input className={inputClass} data-nav-group="drops" data-nav-row={index} data-nav-field="amount" value={row.amount} onChange={(e) => onDropChange(index, "amount", e.target.value)} /></td>
                    <td className="px-2 py-2"><input className={inputClass} data-nav-group="drops" data-nav-row={index} data-nav-field="time" value={row.time} onChange={(e) => onDropChange(index, "time", e.target.value)} /></td>
                  </tr>
                ))}
                <tr className="bg-[#eef4ff] font-semibold text-[#0a2a92]">
                  <td className="px-2 py-2">Cash PullOuts</td>
                  <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(summary.cashPullOuts)} /></td>
                  <td className="px-2 py-2"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className={`${panelClass} p-5`}>
        <h3 className="text-2xl font-bold text-[#02114b]">Initial Fund Received</h3>
        <div className="mt-4 max-w-sm">
          <label className="block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#0a2a92]">Initial Fund Field</span>
            <input className={inputClass} value={draft.initialFundReceived} onChange={(e) => onFieldChange("initialFundReceived", e.target.value)} />
          </label>
        </div>
        <div className="mt-5 overflow-x-auto">
          <table className="min-w-[760px] w-full text-left">
            <thead>
              <tr className="text-xs uppercase tracking-[0.18em] text-[#0a2a92]">
                <th className="px-2 py-2">Particulars</th>
                <th className="px-2 py-2">Credit</th>
                <th className="px-2 py-2">Debit</th>
                <th className="px-2 py-2">Balance</th>
              </tr>
            </thead>
            <tbody>
              {runningRows.map((row, index) => (
                <tr className="border-b border-[#edf3ff]" key={index}>
                  <td className="px-2 py-2"><input className={inputClass} data-nav-group="ledger" data-nav-row={index} data-nav-field="particulars" value={row.particulars} onChange={(e) => onLedgerChange(index, "particulars", e.target.value)} /></td>
                  <td className="px-2 py-2"><input className={inputClass} data-nav-group="ledger" data-nav-row={index} data-nav-field="credit" value={row.credit} onChange={(e) => onLedgerChange(index, "credit", e.target.value)} /></td>
                  <td className="px-2 py-2"><input className={inputClass} data-nav-group="ledger" data-nav-row={index} data-nav-field="debit" value={row.debit} onChange={(e) => onLedgerChange(index, "debit", e.target.value)} /></td>
                  <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(row.balance)} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className={`${panelClass} p-5`}>
        <h3 className="text-2xl font-bold text-[#02114b]">Cashier&apos;s Reading (X-Reading)</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <label className="rounded-[1.25rem] border border-[#b3c7f0] bg-[#f8fbff] p-4">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#0a2a92]">Cash PullOut</span>
            <input className={inputClass} value={draft.cashierReading.cashPullOut} onChange={(e) => onCashierReadingChange("cashPullOut", e.target.value)} />
          </label>
          <label className="rounded-[1.25rem] border border-[#b3c7f0] bg-[#f8fbff] p-4">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#0a2a92]">Cash Collected</span>
            <input className={inputClass} value={draft.cashierReading.cashCollected} onChange={(e) => onCashierReadingChange("cashCollected", e.target.value)} />
          </label>
          <label className={`rounded-[1.25rem] border p-4 ${xReadingShort < 0 ? "border-red-300 bg-red-100" : "border-[#b3c7f0] bg-[#f8fbff]"}`}>
            <span className={`mb-2 block text-xs font-bold uppercase tracking-[0.18em] ${xReadingShort < 0 ? "text-red-700" : "text-[#0a2a92]"}`}>Shortage / Overage</span>
            <input className={`${readonlyInputClass} ${xReadingShort < 0 ? "border-red-300 bg-red-50 text-red-700" : ""}`} readOnly value={toMoney(xReadingShort)} />
          </label>
          <label className="rounded-[1.25rem] border border-[#b3c7f0] bg-[#f8fbff] p-4 md:col-span-2 xl:col-span-1">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#0a2a92]">Remarks</span>
            <textarea className={`${inputClass} min-h-[120px]`} value={draft.cashierReading.remarks} onChange={(e) => onCashierReadingChange("remarks", e.target.value)} />
          </label>
        </div>
      </section>

      <section className={`${panelClass} p-5`}>
        <h3 className="text-2xl font-bold text-[#02114b]">Sales Summary</h3>
        <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          <Summary label="Fuel Sales" value={summary.fuelSales} />
          <Summary label="Charge Sales" value={summary.chargeSales} />
          <Summary label="Terminal Sales" value={summary.terminalSales} />
          <Summary label="E-wallet Sales" value={summary.ewalletSales} />
          <Summary label="Cash Sales" value={summary.cashSales} />
          <Summary label="Cash Withdrawals" value={summary.cashWithdrawals} />
          <Summary label="Cash PullOuts" value={summary.cashPullOuts} />
          <Summary label="Cash Tendered" value={summary.cashTendered} />
          <Summary label="(Short) / Over" value={summary.shortOver} alert={summary.shortOver < 0} />
        </div>
      </section>
    </>
  );
}

function Summary({ label, value, alert = false }) {
  return (
    <div className={`rounded-[1.25rem] border p-4 ${alert ? "border-red-300 bg-red-100" : "border-[#b3c7f0] bg-[#f8fbff]"}`}>
      <div className={`text-xs font-bold uppercase tracking-[0.18em] ${alert ? "text-red-700" : "text-[#0a2a92]"}`}>{label}</div>
      <div className={`mt-2 text-xl font-bold ${alert ? "text-red-700" : "text-[#02114b]"}`}>{toMoney(value)}</div>
    </div>
  );
}
