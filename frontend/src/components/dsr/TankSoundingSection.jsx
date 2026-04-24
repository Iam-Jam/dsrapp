/* ChatGPT note: This file belongs to the tank sounding section.
   Edit this file when you want to add:
   - more tank fields
   - delivery fields
   - dipstick remarks
   - alert labels
*/

export default function TankSoundingSection() {
  const tankRows = [
    { product: "Diesel Master", opening: "3200" },
    { product: "JXPremium", opening: "4680" },
    { product: "AccelRate", opening: "2740" },
  ];

  return (
    <section className="panel-card overflow-hidden rounded-[2rem]">
      <div className="border-b border-orange-200 bg-orange-50/80 px-6 py-5">
        <h3 className="text-2xl font-bold">Tank Sounding Entry</h3>
        <p className="mt-2 text-sm text-slate-600">
          Opening dipstick is carried over from the previous shift and can still be edited.
        </p>
      </div>

      <div className="overflow-x-auto p-6">
        <table className="min-w-full text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.22em] text-brand-ember">
              <th className="px-3 py-2">Product</th>
              <th className="px-3 py-2">Opening Dipstick</th>
              <th className="px-3 py-2">Closing Dipstick</th>
              <th className="px-3 py-2">Deliveries</th>
              <th className="px-3 py-2">Remarks</th>
            </tr>
          </thead>
          <tbody>
            {tankRows.map((row) => (
              <tr key={row.product} className="border-t border-orange-100">
                <td className="px-3 py-3">{row.product}</td>
                <td className="px-3 py-3">
                  <input className="w-40 rounded-xl border border-orange-200 px-3 py-2" defaultValue={row.opening} />
                </td>
                <td className="px-3 py-3">
                  <input className="w-40 rounded-xl border border-orange-200 px-3 py-2" placeholder="Enter value" />
                </td>
                <td className="px-3 py-3">
                  <input className="w-32 rounded-xl border border-orange-200 px-3 py-2" placeholder="0.00" />
                </td>
                <td className="px-3 py-3">
                  <input className="w-56 rounded-xl border border-orange-200 px-3 py-2" placeholder="Optional remarks" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
