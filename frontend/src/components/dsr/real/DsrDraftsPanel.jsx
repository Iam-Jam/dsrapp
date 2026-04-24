import { panelClass } from "./blueTheme";

/* ChatGPT note: This file belongs to the DSR drafts area inside the real entry app.
   Edit this file if you want to change the draft list, autosave label, or collapse button.
*/

export default function DsrDraftsPanel({
  drafts,
  currentDraftId,
  lastSavedAt,
  cashierName,
  collapsed,
  onToggleCollapsed,
  onSelectDraft,
  onNewDraft,
}) {
  return (
    <aside className={`${panelClass} ${collapsed ? "w-[88px]" : "w-full"} p-4`}>
      <div className="rounded-[1.5rem] bg-gradient-to-br from-[#0a2a92] to-[#507adc] p-4 text-white">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/75">JS Fuel</p>
          <button
            className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold"
            onClick={onToggleCollapsed}
            type="button"
          >
            {collapsed ? "Show" : "Hide"}
          </button>
        </div>
        {!collapsed && (
          <>
            <h2 className="mt-3 text-xl font-bold">Cashier DSR Entry</h2>
            <p className="mt-2 text-sm text-white/80">
              Hi, {cashierName || "Cashier"}! Please make sure all entries are accurate! Thank you!
            </p>
          </>
        )}
      </div>

      {!collapsed && (
        <>
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0a2a92]">Drafts</p>
            <p className="mt-2 text-sm text-[#4b67a8]">Last autosaved: {lastSavedAt || "Not yet saved"}</p>
            <div className="mt-3 space-y-2">
              {drafts.map((draft) => (
                <button
                  className={`w-full rounded-2xl border px-3 py-3 text-left ${
                    draft.id === currentDraftId
                      ? "border-[#1e4cd2] bg-[#e8eefA]"
                      : "border-[#b3c7f0] bg-white"
                  }`}
                  key={draft.id}
                  onClick={() => onSelectDraft(draft.id)}
                  type="button"
                >
                  <div className="font-semibold text-[#02114b]">{draft.station}</div>
                  <div className="text-xs text-[#4b67a8]">{draft.businessDate}</div>
                </button>
              ))}
            </div>
            <button
              className="mt-3 w-full rounded-2xl border border-[#1e4cd2] bg-[#e8eefA] px-4 py-3 font-semibold text-[#0a2a92]"
              onClick={onNewDraft}
              type="button"
            >
              + New Draft
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
