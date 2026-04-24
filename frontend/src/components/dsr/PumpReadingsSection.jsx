/* ChatGPT note: This file belongs to the pump readings section.
   This is where totalizer and mechanical readings will be encoded.
   Carry-over beginning values will come from the previous shift here.
*/

export default function PumpReadingsSection() {
  const rows = [
    { pump: "Pump 5", product: "JXPremium", beginTotalizer: "47844.21", beginMechanical: "47851.00" },
    { pump: "Pump 5", product: "AccelRate", beginTotalizer: "111780.81", beginMechanical: "111787.00" },
    { pump: "Pump 6", product: "AccelRate", beginTotalizer: "182301.62", beginMechanical: "182340.00" },
  ];

  return (
    <section className="panel-card overflow-hidden rounded-[2rem]">
      <div className="border-b border-orange-200 bg-orange-50/80 px-6 py-5">
        <h3 className="text-2xl font-bold">Pump Readings</h3>
        <p className="mt-2 text-sm text-slate-600">
          Beginning readings are carried over from the previous shift but remain editable.
        </p>
      </div>

      <div className="overflow-x-auto p-6">
        <table className="min-w-full text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.22em] text-brand-ember">
              <th className="px-3 py-2">Pump</th>
              <th className="px-3 py-2">Product</th>
              <th className="px-3 py-2">Beginning Totalizer</th>
              <th className="px-3 py-2">Ending Totalizer</th>
              <th className="px-3 py-2">Calibration</th>
              <th className="px-3 py-2">Beginning Mechanical</th>
              <th className="px-3 py-2">Ending Mechanical</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={`${row.pump}-${row.product}`} className="border-t border-orange-100">
                <td className="px-3 py-3">{row.pump}</td>
                <td className="px-3 py-3">{row.product}</td>
                <td className="px-3 py-3">
                  <input className="w-40 rounded-xl border border-orange-200 px-3 py-2" defaultValue={row.beginTotalizer} />
                </td>
                <td className="px-3 py-3">
                  <input className="w-40 rounded-xl border border-orange-200 px-3 py-2" placeholder="Enter value" />
                </td>
                <td className="px-3 py-3">
                  <input className="w-32 rounded-xl border border-orange-200 px-3 py-2" defaultValue="0.00" />
                </td>
                <td className="px-3 py-3">
                  <input className="w-40 rounded-xl border border-orange-200 px-3 py-2" defaultValue={row.beginMechanical} />
                </td>
                <td className="px-3 py-3">
                  <input className="w-40 rounded-xl border border-orange-200 px-3 py-2" placeholder="Enter value" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
