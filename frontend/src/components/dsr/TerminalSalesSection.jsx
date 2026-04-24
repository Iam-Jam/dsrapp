/* ChatGPT note: This file belongs to the terminal sales section.
   Allowed transaction types are:
   - Debit Card
   - Credit Card
   - QRPH
*/

const terminalTypes = ["Debit Card", "Credit Card", "QRPH"];

export default function TerminalSalesSection() {
  return (
    <section className="panel-card overflow-hidden rounded-[2rem]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-200 bg-orange-50/80 px-6 py-5">
        <div>
          <h3 className="text-2xl font-bold">Terminal Sales</h3>
        </div>
        <button className="rounded-full border border-orange-300 px-4 py-2 font-semibold text-brand-ember">
          + Add Row
        </button>
      </div>

      <div className="overflow-x-auto p-6">
        <table className="min-w-full text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.22em] text-brand-ember">
              <th className="px-3 py-2">Invoice #</th>
              <th className="px-3 py-2">Pump #</th>
              <th className="px-3 py-2">Transaction Type</th>
              <th className="px-3 py-2">Reference #</th>
              <th className="px-3 py-2">Volume</th>
              <th className="px-3 py-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 2 }).map((_, index) => (
              <tr key={index} className="border-t border-orange-100">
                <td className="px-3 py-3"><input className="w-32 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-24 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3">
                  <select className="w-40 rounded-xl border border-orange-200 px-3 py-2">
                    {terminalTypes.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </td>
                <td className="px-3 py-3"><input className="w-36 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-28 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-28 rounded-xl border border-orange-200 px-3 py-2" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
