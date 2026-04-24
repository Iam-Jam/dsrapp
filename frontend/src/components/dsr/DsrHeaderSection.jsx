import { cashiers, pumpAttendants, shiftOptions, stations } from "../../data/masterData";

/* ChatGPT note: This file belongs to the DSR header section.
   Edit here if you want to add:
   - more staff fields
   - shift fields
   - station selectors
   - fuel price inputs
*/

export default function DsrHeaderSection() {
  return (
    <section className="panel-card rounded-[2rem] p-6">
      <h3 className="text-2xl font-bold">Header Information</h3>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Field label="Business Date" defaultValue="2026-04-24" />
        <Field label="DSR Number" defaultValue="AUTO-2026-0001" />
        <SelectField label="Station" options={stations} />
        <SelectField label="Shift" options={shiftOptions} />
        <SelectField label="Cashier Name" options={cashiers} />
        <SelectField label="Pump Attendant 1" options={pumpAttendants} />
        <SelectField label="Pump Attendant 2" options={pumpAttendants} />
        <SelectField label="Pump Attendant 3" options={pumpAttendants} />
        <SelectField label="Pump Attendant 4" options={pumpAttendants} />
        <Field label="Diesel Master Price" placeholder="0.00" />
        <Field label="JXPremium Price" placeholder="0.00" />
        <Field label="AccelRate Price" placeholder="0.00" />
      </div>
    </section>
  );
}

function Field({ label, defaultValue = "", placeholder = "" }) {
  return (
    <label className="rounded-3xl border border-orange-200 bg-orange-50/70 p-4">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-brand-ember">
        {label}
      </span>
      <input
        className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3"
        defaultValue={defaultValue}
        placeholder={placeholder}
      />
    </label>
  );
}

function SelectField({ label, options }) {
  return (
    <label className="rounded-3xl border border-orange-200 bg-orange-50/70 p-4">
      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.22em] text-brand-ember">
        {label}
      </span>
      <select className="w-full rounded-2xl border border-orange-200 bg-white px-4 py-3">
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
