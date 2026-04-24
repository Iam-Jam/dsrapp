import { cashiers, pumpAttendants } from "../../../data/masterData";
import { SHIFT_OPTIONS } from "../../../features/dsr/stationConfig";
import { inputClass, panelClass } from "./blueTheme";

/* ChatGPT note: This file belongs to the DSR header section in the real app.
   Edit here for cashier, attendants, station, shift, and price fields.
*/

export default function DsrHeaderForm({
  draft,
  stations,
  onFieldChange,
  onAttendantChange,
  onAddAttendant,
  onPriceChange,
}) {
  return (
    <section className={`${panelClass} p-5`}>
      <h3 className="text-2xl font-bold text-[#02114b]">DSR Header</h3>
      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <Field label="Business Date">
          <input className={inputClass} value={draft.businessDate} onChange={(e) => onFieldChange("businessDate", e.target.value)} />
        </Field>
        <Field label="DSR Number">
          <input className={inputClass} value={draft.dsrNumber} onChange={(e) => onFieldChange("dsrNumber", e.target.value)} />
        </Field>
        <Field label="Station">
          <select className={inputClass} value={draft.station} onChange={(e) => onFieldChange("station", e.target.value)}>
            {stations.map((station) => (
              <option key={station}>{station}</option>
            ))}
          </select>
        </Field>
        <Field label="Shift">
          <select className={inputClass} value={draft.shift} onChange={(e) => onFieldChange("shift", e.target.value)}>
            {SHIFT_OPTIONS.map((shift) => (
              <option key={shift}>{shift}</option>
            ))}
          </select>
        </Field>
        <Field label="Cashier Name">
          <select className={inputClass} value={draft.cashier} onChange={(e) => onFieldChange("cashier", e.target.value)}>
            <option value="">Select cashier</option>
            {cashiers.map((cashier) => (
              <option key={cashier}>{cashier}</option>
            ))}
          </select>
        </Field>
        {Array.from({ length: draft.attendantSlots }).map((_, index) => (
          <Field key={index} label={`Pump Attendant ${index + 1}`}>
            <select className={inputClass} value={draft.attendants[index]} onChange={(e) => onAttendantChange(index, e.target.value)}>
              {pumpAttendants.map((name) => (
                <option key={name}>{name}</option>
              ))}
              <option>Not Applicable</option>
            </select>
          </Field>
        ))}
        {draft.attendantSlots < 4 && (
          <Field label="More Attendants">
            <button
              className="w-full rounded-2xl border border-[#1e4cd2] bg-[#e8eefA] px-4 py-2 font-semibold text-[#0a2a92]"
              onClick={onAddAttendant}
              type="button"
            >
              + Add A Pump Attendant
            </button>
          </Field>
        )}
        <Field label="Diesel Master Price">
          <input className={inputClass} value={draft.prices["Diesel Master"]} onChange={(e) => onPriceChange("Diesel Master", e.target.value)} />
        </Field>
        <Field label="AccelRate Price">
          <input className={inputClass} value={draft.prices.AccelRate} onChange={(e) => onPriceChange("AccelRate", e.target.value)} />
        </Field>
        <Field label="JXPremium Price">
          <input className={inputClass} value={draft.prices.JXPremium} onChange={(e) => onPriceChange("JXPremium", e.target.value)} />
        </Field>
      </div>
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="rounded-[1.25rem] border border-[#b3c7f0] bg-[#f8fbff] p-4">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-[#0a2a92]">{label}</span>
      {children}
    </label>
  );
}
