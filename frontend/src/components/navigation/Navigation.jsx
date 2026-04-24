import { Link, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import {
  getActiveDrafts,
  loadDrafts,
  loadCurrentDraftId,
  saveCurrentDraftId,
  saveDrafts,
  subscribeDraftChanges,
} from "../../features/dsr/storage";
import { createNewDraft } from "../../features/dsr/createDraft";

/* ChatGPT note: This file belongs to the main sidebar navigation.
   It controls:
   - dashboard and new DSR links
   - the hide/show sidebar behavior
   - the live draft list
   - soft delete of drafts
*/

export default function Navigation({ collapsed, onToggleCollapsed }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isDsrPage = location.pathname === "/dsr/new";
  const [drafts, setDrafts] = useState([]);
  const [currentDraftId, setCurrentDraftId] = useState("");

  useEffect(() => {
    function syncDrafts(nextDrafts = loadDrafts()) {
      const activeDrafts = getActiveDrafts(nextDrafts);
      const nextCurrentDraftId = loadCurrentDraftId();
      setDrafts(activeDrafts);
      setCurrentDraftId(nextCurrentDraftId || activeDrafts[0]?.id || "");
    }

    syncDrafts();
    return subscribeDraftChanges(syncDrafts);
  }, [location.pathname]);

  const currentDraft = useMemo(
    () => drafts.find((draft) => draft.id === currentDraftId) || drafts[0],
    [drafts, currentDraftId],
  );

  function handleNewDraft() {
    const draft = createNewDraft();
    const nextDrafts = [draft, ...loadDrafts()];
    saveDrafts(nextDrafts);
    saveCurrentDraftId(draft.id);
    setDrafts(getActiveDrafts(nextDrafts));
    setCurrentDraftId(draft.id);
    navigate(`/dsr/new?draft=${draft.id}`);
  }

  function handleSelectDraft(draftId) {
    saveCurrentDraftId(draftId);
    setCurrentDraftId(draftId);
    navigate(`/dsr/new?draft=${draftId}`);
  }

  function handleSoftDeleteDraft(draftId) {
    let nextDrafts = loadDrafts().map((draft) =>
      draft.id === draftId
        ? {
            ...draft,
            isDeleted: true,
            deletedAt: new Date().toISOString(),
          }
        : draft,
    );

    let nextVisibleDrafts = getActiveDrafts(nextDrafts);
    if (!nextVisibleDrafts.length) {
      const replacementDraft = createNewDraft();
      nextDrafts = [replacementDraft, ...nextDrafts];
      nextVisibleDrafts = [replacementDraft];
    }

    const nextId = nextVisibleDrafts[0]?.id || "";
    saveDrafts(nextDrafts);
    saveCurrentDraftId(nextId);
    setDrafts(nextVisibleDrafts);
    setCurrentDraftId(nextId);
    if (nextId) {
      navigate(`/dsr/new?draft=${nextId}`);
    }
  }

  return (
    <aside
      className={`panel-card sticky top-3 h-fit overflow-hidden rounded-[1.75rem] p-4 transition-all duration-200 ${
        collapsed ? "w-[84px]" : "w-full"
      }`}
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <p className={`text-xs font-bold uppercase tracking-[0.25em] text-[#0a2a92] ${collapsed ? "hidden" : ""}`}>
          JS Fuel
        </p>
        <button
          className="rounded-full border border-[#b3c7f0] bg-[#e8eefA] px-3 py-1 text-xs font-semibold text-[#0a2a92]"
          onClick={onToggleCollapsed}
          type="button"
        >
          {collapsed ? "Show" : "Hide"}
        </button>
      </div>

      <h1 className={`text-2xl font-bold ${collapsed ? "hidden" : ""}`}>DSR Web App</h1>
      <p className={`mt-2 text-sm text-[#4b67a8] ${collapsed ? "hidden" : ""}`}>
        Hi, {currentDraft?.cashier || "Cashier"}! Please make sure all entries are accurate! Thank you!
      </p>

      <nav className="mt-6 space-y-3">
        <Link
          className="block rounded-2xl border border-[#b3c7f0] bg-[#e8eefA] px-4 py-3 text-center font-semibold text-[#0a2a92]"
          to="/"
        >
          {collapsed ? "DB" : "Dashboard"}
        </Link>

        <Link
          className="block rounded-2xl border border-[#b3c7f0] bg-white px-4 py-3 text-center font-semibold text-[#02114b]"
          to="/dsr/new"
        >
          {collapsed ? "DSR" : "New DSR Entry"}
        </Link>

        {isDsrPage && (
          <button
            className="w-full rounded-2xl border border-[#1e4cd2] bg-[#e8eefA] px-4 py-3 text-center font-semibold text-[#0a2a92]"
            onClick={handleNewDraft}
            type="button"
          >
            {collapsed ? "+" : "+ New Draft"}
          </button>
        )}

        {isDsrPage && !collapsed && (
          <div className="space-y-2">
            {drafts.map((draft) => (
              <div
                className={`rounded-2xl border px-4 py-3 ${
                  draft.id === currentDraftId ? "border-[#1e4cd2] bg-[#e8eefA]" : "border-[#b3c7f0] bg-white"
                }`}
                key={draft.id}
              >
                <button className="w-full text-left" onClick={() => handleSelectDraft(draft.id)} type="button">
                  <div className="font-semibold text-[#02114b]">{draft.station}</div>
                  <div className="text-xs text-[#4b67a8]">{draft.businessDate}</div>
                  <div className="text-xs text-[#4b67a8]">
                    {draft.updatedAt
                      ? new Date(draft.updatedAt).toLocaleString([], {
                          month: "short",
                          day: "2-digit",
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "Not yet saved"}
                  </div>
                </button>
                <button
                  className="mt-2 rounded-full border border-red-200 px-2 py-1 text-xs font-semibold text-red-600"
                  onClick={() => handleSoftDeleteDraft(draft.id)}
                  type="button"
                >
                  Soft Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </nav>
    </aside>
  );
}
