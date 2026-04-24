import { getPumpTaf, getReadingValues, toMoney } from "../../../features/dsr/calculations";
import { inputClass, panelClass, readonlyInputClass } from "./blueTheme";

/* ChatGPT note: This file belongs to the pump readings section in the real app.
   Locked formula fields for liters sold and cash sales are shown here.
*/

export default function PumpReadingsTable({ draft, stationTemplate, onReadingChange }) {
  return (
    <section className={panelClass}>
      <div className="border-b border-[#d4e0f8] px-5 py-4">
        <h3 className="text-2xl font-bold text-[#02114b]">Pump Readings</h3>
      </div>
      <div className="overflow-x-auto p-5">
        <table className="min-w-[1100px] w-full text-left">
          <thead>
            <tr className="text-xs uppercase tracking-[0.18em] text-[#0a2a92]">
              <th className="px-2 py-2">Product</th>
              <th className="px-2 py-2">Ending Totalizer</th>
              <th className="px-2 py-2">Beginning Totalizer</th>
              <th className="px-2 py-2">Calibration</th>
              <th className="px-2 py-2">Totalizer Liters Sold</th>
              <th className="px-2 py-2">Cash Sales</th>
              <th className="px-2 py-2">Ending Mechanical</th>
              <th className="px-2 py-2">Beginning Mechanical</th>
              <th className="px-2 py-2">Mechanical Liters Sold</th>
            </tr>
          </thead>
          <tbody>
            {stationTemplate.pumps.map((pump) => {
              const taf = getPumpTaf(draft, pump);
              return (
                <ReactFragment key={pump.pumpNumber}>
                  <tr className="bg-[#dfe9ff] font-bold text-[#02114b]">
                    <td className="px-2 py-3" colSpan={9}>
                      Pump {pump.pumpNumber}
                    </td>
                  </tr>
                  {pump.products.map((product) => {
                    const readingKey = `${pump.pumpNumber}-${product}`;
                    const reading = draft.pumpReadings[readingKey];
                    const values = getReadingValues(reading);
                    return (
                      <tr className="border-b border-[#edf3ff]" key={readingKey}>
                        <td className="px-2 py-2 font-semibold text-[#02114b]">{product}</td>
                        <td className="px-2 py-2"><input className={inputClass} value={reading.endingTotalizer} onChange={(e) => onReadingChange(readingKey, "endingTotalizer", e.target.value)} /></td>
                        <td className="px-2 py-2"><input className={inputClass} value={reading.beginningTotalizer} onChange={(e) => onReadingChange(readingKey, "beginningTotalizer", e.target.value)} /></td>
                        <td className="px-2 py-2"><input className={inputClass} value={reading.calibration} onChange={(e) => onReadingChange(readingKey, "calibration", e.target.value)} /></td>
                        <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(values.totalizerLiters)} /></td>
                        <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(values.totalizerLiters * Number.parseFloat(draft.prices[product] || 0))} /></td>
                        <td className="px-2 py-2"><input className={inputClass} value={reading.endingMechanical} onChange={(e) => onReadingChange(readingKey, "endingMechanical", e.target.value)} /></td>
                        <td className="px-2 py-2"><input className={inputClass} value={reading.beginningMechanical} onChange={(e) => onReadingChange(readingKey, "beginningMechanical", e.target.value)} /></td>
                        <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(values.mechanicalLiters)} /></td>
                      </tr>
                    );
                  })}
                  <tr className="bg-[#eef4ff] font-semibold text-[#0a2a92]">
                    <td className="px-2 py-2">TAF</td>
                    <td className="px-2 py-2" colSpan={3}></td>
                    <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(taf.totalizerLiters)} /></td>
                    <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(taf.cashSales)} /></td>
                    <td className="px-2 py-2" colSpan={2}></td>
                    <td className="px-2 py-2"><input className={readonlyInputClass} readOnly value={toMoney(taf.mechanicalLiters)} /></td>
                  </tr>
                </ReactFragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function ReactFragment({ children }) {
  return children;
}
