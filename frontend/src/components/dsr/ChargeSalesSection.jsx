import { customers, fuelProducts } from "../../data/masterData";

/* ChatGPT note: This file belongs to the charge sales section.
   Edit this file when you want to change:
   - customer fields
   - JS Fuel employee name rule
   - charge invoice fields
   - added charge transaction columns
*/

export default function ChargeSalesSection() {
  return (
    <section className="panel-card overflow-hidden rounded-[2rem]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-orange-200 bg-orange-50/80 px-6 py-5">
        <div>
          <h3 className="text-2xl font-bold">Charge Sales</h3>
          <p className="mt-2 text-sm text-slate-600">
            This section will start with 15 rows by default and allow the cashier to add more rows.
          </p>
        </div>
        <button className="rounded-full border border-orange-300 px-4 py-2 font-semibold text-brand-ember">
          + Add Row
        </button>
      </div>

      <div className="overflow-x-auto p-6">
        <table className="min-w-[1300px] text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.22em] text-brand-ember">
              <th className="px-3 py-2">Customer</th>
              <th className="px-3 py-2">Invoice #</th>
              <th className="px-3 py-2">Pump #</th>
              <th className="px-3 py-2">Vehicle Type</th>
              <th className="px-3 py-2">Plate #</th>
              <th className="px-3 py-2">Product</th>
              <th className="px-3 py-2">Unit Price</th>
              <th className="px-3 py-2">Discount</th>
              <th className="px-3 py-2">Volume</th>
              <th className="px-3 py-2">Total</th>
              <th className="px-3 py-2">Employee Name</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 2 }).map((_, index) => (
              <tr key={index} className="border-t border-orange-100">
                <td className="px-3 py-3">
                  <select className="w-56 rounded-xl border border-orange-200 px-3 py-2">
                    <option>Select customer</option>
                    {customers.map((customer) => (
                      <option key={customer}>{customer}</option>
                    ))}
                  </select>
                </td>
                <td className="px-3 py-3"><input className="w-32 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-24 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-36 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-36 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3">
                  <select className="w-40 rounded-xl border border-orange-200 px-3 py-2">
                    <option>Select product</option>
                    {fuelProducts.map((product) => (
                      <option key={product}>{product}</option>
                    ))}
                  </select>
                </td>
                <td className="px-3 py-3"><input className="w-28 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-28 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-28 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-28 rounded-xl border border-orange-200 px-3 py-2" /></td>
                <td className="px-3 py-3"><input className="w-40 rounded-xl border border-orange-200 px-3 py-2" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
