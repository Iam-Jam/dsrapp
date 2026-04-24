import { getTankRows, getTankTotals, toMoney } from "../../../features/dsr/calculations";
import { inputClass, panelClass, readonlyInputClass } from "./blueTheme";

/* ChatGPT note: This file belongs to the tank sounding section in the real app.
   All aggregate fields are locked formulas.
*/

export default function TankSoundingTable({ draft, onTankChange }) {
  const rows = getTankRows(draft);
  const totals = getTankTotals(rows);

  return (
    <section className={panelClass}>
      <div className="border-b border-[#d4e0f8] px-5 py-4">
        <h3 className="text-2xl font-bold text-[#02114b]">Tank Sounding</h3>
      </div>
      <div className="overflow-x-auto p-5">
        <table className="min-w-[1100px] w-full text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.18em] text-[#0a2a92]">
              <th className="px-2 py-2">Product</th>
              <th className="px-2 py-2">Totalizer Liters Sold</th>
              <th className="px-2 py-2">Mechanical Liters Sold</th>
              <th className="px-2 py-2">Calibration</th>
              <th className="px-2 py-2">Opening Dipstick</th>
              <th className="px-2 py-2">Closing Dipstick</th>
              <th className="px-2 py-2">Deliveries</th>
              <th className="px-2 py-2">Total Dipstick</th>
              <th className="px-2 py-2">Variance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr className="border-b border-[#edf3ff]" key={row.product}>
                <td className="px-2 py-2 font-semibold text-[#02114b]">{row.product}</td>
                <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(row.totalizerLitersSold)} /></td>
                <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(row.mechanicalLitersSold)} /></td>
                <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(row.calibration)} /></td>
                <td className="px-2 py-2"><input className={inputClass} value={draft.tankSounding[row.product].openingDipstick} onChange={(e) => onTankChange(row.product, "openingDipstick", e.target.value)} /></td>
                <td className="px-2 py-2"><input className={inputClass} value={draft.tankSounding[row.product].closingDipstick} onChange={(e) => onTankChange(row.product, "closingDipstick", e.target.value)} /></td>
                <td className="px-2 py-2"><input className={inputClass} value={draft.tankSounding[row.product].deliveries} onChange={(e) => onTankChange(row.product, "deliveries", e.target.value)} /></td>
                <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(row.totalDipstick)} /></td>
                <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(row.variance)} /></td>
              </tr>
            ))}
            <tr className="bg-[#eef4ff] font-semibold text-[#0a2a92]">
              <td className="px-2 py-2">Total</td>
              <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.totalizerLitersSold)} /></td>
              <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.mechanicalLitersSold)} /></td>
              <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.calibration)} /></td>
              <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.openingDipstick)} /></td>
              <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.closingDipstick)} /></td>
              <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.deliveries)} /></td>
              <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.totalDipstick)} /></td>
              <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(totals.variance)} /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
