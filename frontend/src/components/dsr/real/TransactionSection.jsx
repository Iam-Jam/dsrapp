import { customers, staffDirectory } from "../../../data/masterData";
import { FUEL_PRODUCTS } from "../../../features/dsr/stationConfig";
import { getTransactionTotal, toMoney } from "../../../features/dsr/calculations";
import { inputClass, panelClass, readonlyInputClass } from "./blueTheme";

/* ChatGPT note: This file belongs to the transaction sections.
   Charge sales, terminal sales, and e-wallet sales all use this shared table.
*/

export default function TransactionSection({
  title,
  draft,
  rows,
  sectionKey,
  includeCustomer,
  includeVehicle,
  includeEmployee,
  includeReference,
  editableTotal = false,
  transactionTypes,
  onAddRow,
  onRowChange,
}) {
  return (
    <section className={panelClass}>
      <div className="flex items-center justify-between gap-4 border-b border-[#d4e0f8] px-5 py-4">
        <h3 className="text-2xl font-bold text-[#02114b]">{title}</h3>
        <button
          className="rounded-full border border-[#1e4cd2] bg-[#e8eefA] px-4 py-2 font-semibold text-[#0a2a92]"
          onClick={onAddRow}
          type="button"
        >
          + Add Row
        </button>
      </div>
      <div className="overflow-x-auto p-5">
        <table className="min-w-[1500px] w-full text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.18em] text-[#0a2a92]">
              {includeCustomer && <th className="px-2 py-2">Customer</th>}
              <th className="px-2 py-2">Invoice #</th>
              <th className="px-2 py-2">Pump #</th>
              {transactionTypes && <th className="px-2 py-2">Transaction Type</th>}
              {includeReference && <th className="px-2 py-2">Reference #</th>}
              {includeVehicle && <th className="px-2 py-2">Vehicle Type</th>}
              {includeVehicle && <th className="px-2 py-2">Plate #</th>}
              <th className="px-2 py-2">Product</th>
              <th className="px-2 py-2">Unit Price</th>
              <th className="px-2 py-2">Discount</th>
              <th className="px-2 py-2">Discounted Price</th>
              <th className="px-2 py-2">Volume</th>
              <th className="px-2 py-2">Total</th>
              {includeEmployee && <th className="px-2 py-2">Employee Name</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => {
              const totals = getTransactionTotal(draft, row);
              return (
                <tr className="border-b border-[#edf3ff]" key={`${sectionKey}-${index}`}>
                  {includeCustomer && (
                    <td className="px-2 py-2">
                      <select className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="customer" value={row.customer} onChange={(e) => onRowChange(index, "customer", e.target.value)}>
                        <option value="">Select customer</option>
                        {customers.map((customer) => (
                          <option key={customer}>{customer}</option>
                        ))}
                      </select>
                    </td>
                  )}
                  <td className="px-2 py-2"><input className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="invoice" value={row.invoice} onChange={(e) => onRowChange(index, "invoice", e.target.value)} /></td>
                  <td className="px-2 py-2"><input className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="pump" value={row.pump} onChange={(e) => onRowChange(index, "pump", e.target.value)} /></td>
                  {transactionTypes && (
                    <td className="px-2 py-2">
                      <select className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="transactionType" value={row.transactionType} onChange={(e) => onRowChange(index, "transactionType", e.target.value)}>
                        <option value="">Select type</option>
                        {transactionTypes.map((type) => (
                          <option key={type}>{type}</option>
                        ))}
                      </select>
                    </td>
                  )}
                  {includeReference && <td className="px-2 py-2"><input className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="reference" value={row.reference} onChange={(e) => onRowChange(index, "reference", e.target.value)} /></td>}
                  {includeVehicle && <td className="px-2 py-2"><input className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="vehicleType" value={row.vehicleType} onChange={(e) => onRowChange(index, "vehicleType", e.target.value)} /></td>}
                  {includeVehicle && <td className="px-2 py-2"><input className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="plate" value={row.plate} onChange={(e) => onRowChange(index, "plate", e.target.value)} /></td>}
                  <td className="px-2 py-2">
                    <select className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="product" value={row.product} onChange={(e) => onRowChange(index, "product", e.target.value)}>
                      <option value="">Select product</option>
                      {FUEL_PRODUCTS.map((product) => (
                        <option key={product}>{product}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.unitPrice)} /></td>
                  <td className="px-2 py-2"><input className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="discount" value={row.discount} onChange={(e) => onRowChange(index, "discount", e.target.value)} /></td>
                  <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.discountedPrice)} /></td>
                  <td className="px-2 py-2"><input className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="volume" value={row.volume} onChange={(e) => onRowChange(index, "volume", e.target.value)} /></td>
                  <td className="px-2 py-2">
                    <input
                      className={editableTotal ? inputClass : readonlyInputClass}
                      data-nav-group={editableTotal ? sectionKey : undefined}
                      data-nav-row={editableTotal ? index : undefined}
                      data-nav-field={editableTotal ? "total" : undefined}
                      readOnly={!editableTotal}
                      value={editableTotal ? row.total : toMoney(totals.total)}
                      onChange={editableTotal ? (e) => onRowChange(index, "total", e.target.value) : undefined}
                    />
                  </td>
                  {includeEmployee && (
                    <td className="px-2 py-2">
                      <select className={inputClass} data-nav-group={sectionKey} data-nav-row={index} data-nav-field="employeeName" value={row.employeeName || ""} onChange={(e) => onRowChange(index, "employeeName", e.target.value)}>
                        <option value="">Select employee</option>
                        {staffDirectory.map((person) => (
                          <option key={person.name}>{person.name}</option>
                        ))}
                      </select>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
