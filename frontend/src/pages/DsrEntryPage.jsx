import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import DsrHeaderForm from "../components/dsr/real/DsrHeaderForm";
import PumpReadingsTable from "../components/dsr/real/PumpReadingsTable";
import TankSoundingTable from "../components/dsr/real/TankSoundingTable";
import TransactionSection from "../components/dsr/real/TransactionSection";
import CashSections from "../components/dsr/real/CashSections";
import { createNewDraft, createPumpReadings, createTransactionRows } from "../features/dsr/createDraft";
import { getActiveDrafts, loadCurrentDraftId, loadDrafts, saveCurrentDraftId, saveDrafts } from "../features/dsr/storage";
import { STATION_TEMPLATES } from "../features/dsr/stationConfig";

/* ChatGPT note: This page belongs to the real DSR entry app.
   It controls:
   - current draft selection
   - autosave to local storage
   - station-aware form data
   - keyboard navigation between row fields
   - all DSR section state updates
*/

export default function DsrEntryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDraftsRef = useRef(null);
  if (!initialDraftsRef.current) {
    initialDraftsRef.current = loadDrafts();
  }
  const [drafts, setDrafts] = useState(() => initialDraftsRef.current);
  const [currentDraftId, setCurrentDraftId] = useState(() => {
    const activeDrafts = getActiveDrafts(initialDraftsRef.current);
    return searchParams.get("draft") || loadCurrentDraftId() || activeDrafts[0]?.id || "";
  });
  const [lastSavedAt, setLastSavedAt] = useState("");
  const saveTimerRef = useRef(null);

  const activeDrafts = useMemo(() => getActiveDrafts(drafts), [drafts]);
  const currentDraft = useMemo(
    () => activeDrafts.find((draft) => draft.id === currentDraftId) || activeDrafts[0] || null,
    [activeDrafts, currentDraftId],
  );

  useEffect(() => {
    if (!currentDraft && activeDrafts.length === 0) {
      const replacementDraft = createNewDraft();
      const nextDrafts = [replacementDraft, ...drafts];
      setDrafts(nextDrafts);
      setCurrentDraftId(replacementDraft.id);
      saveCurrentDraftId(replacementDraft.id);
      setSearchParams({ draft: replacementDraft.id });
    }
  }, [activeDrafts.length, currentDraft, drafts, setSearchParams]);

  useEffect(() => {
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      saveDrafts(drafts);
      setLastSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    }, 800);
    return () => clearTimeout(saveTimerRef.current);
  }, [drafts]);

  useEffect(() => {
    const draftIdFromUrl = searchParams.get("draft");
    if (draftIdFromUrl && draftIdFromUrl !== currentDraftId) {
      setCurrentDraftId(draftIdFromUrl);
      saveCurrentDraftId(draftIdFromUrl);
    }
  }, [searchParams, currentDraftId]);

  useEffect(() => {
    if (!currentDraft) return;
    if (searchParams.get("draft") !== currentDraft.id) {
      setSearchParams({ draft: currentDraft.id });
    }
  }, [currentDraft, searchParams, setSearchParams]);

  function updateCurrentDraft(mutator) {
    setDrafts((currentDrafts) =>
      currentDrafts.map((draft) => {
        if (draft.id !== currentDraftId) return draft;
        const updatedDraft = mutator(structuredClone(draft));
        updatedDraft.updatedAt = new Date().toISOString();
        updatedDraft.title = `${updatedDraft.station} - ${updatedDraft.businessDate}`;
        return updatedDraft;
      }),
    );
  }

  function handleImmediateSave() {
    saveDrafts(drafts);
    setLastSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
  }

  function handleSubmitDsr() {
    updateCurrentDraft((draft) => {
      draft.status = "submitted";
      return draft;
    });
    window.setTimeout(() => {
      handleImmediateSave();
    }, 0);
  }

  function handleGridNavigation(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const group = target.dataset.navGroup;
    const field = target.dataset.navField;
    const row = Number.parseInt(target.dataset.navRow || "", 10);

    if (!group || !field || Number.isNaN(row)) return;
    if (!["Enter", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    const columns = getNavColumns(group);
    const columnIndex = columns.indexOf(field);
    if (columnIndex === -1) return;

    let nextRow = row;
    let nextColumn = columnIndex;

    if (event.key === "Enter" || event.key === "ArrowDown") nextRow += 1;
    if (event.key === "ArrowUp") nextRow -= 1;
    if (event.key === "ArrowRight") nextColumn += 1;
    if (event.key === "ArrowLeft") nextColumn -= 1;
    if (nextRow < 0 || nextColumn < 0 || nextColumn >= columns.length) return;

    const nextField = document.querySelector(
      `[data-nav-group="${group}"][data-nav-row="${nextRow}"][data-nav-field="${columns[nextColumn]}"]`,
    );
    if (!(nextField instanceof HTMLElement)) return;

    event.preventDefault();
    window.requestAnimationFrame(() => {
      nextField.focus();
      if ("select" in nextField && typeof nextField.select === "function") {
        nextField.select();
      }
    });
  }

  function handleFieldChange(field, value) {
    if (field === "station") {
      updateCurrentDraft((draft) => ({
        ...draft,
        station: value,
        pumpReadings: createPumpReadings(value),
      }));
      return;
    }

    updateCurrentDraft((draft) => ({ ...draft, [field]: value }));
  }

  function handleAttendantChange(index, value) {
    updateCurrentDraft((draft) => {
      draft.attendants[index] = value;
      return draft;
    });
  }

  function handleAddAttendant() {
    updateCurrentDraft((draft) => {
      draft.attendantSlots = Math.min(4, draft.attendantSlots + 1);
      return draft;
    });
  }

  function handlePriceChange(product, value) {
    updateCurrentDraft((draft) => {
      draft.prices[product] = value;
      return draft;
    });
  }

  function handleReadingChange(readingKey, field, value) {
    updateCurrentDraft((draft) => {
      draft.pumpReadings[readingKey] = {
        ...draft.pumpReadings[readingKey],
        [field]: value,
      };
      return draft;
    });
  }

  function handleTankChange(product, field, value) {
    updateCurrentDraft((draft) => {
      draft.tankSounding[product] = {
        ...draft.tankSounding[product],
        [field]: value,
      };
      return draft;
    });
  }

  function handleTransactionRowChange(section, index, field, value) {
    updateCurrentDraft((draft) => {
      draft[section][index] = {
        ...draft[section][index],
        [field]: value,
      };
      return draft;
    });
  }

  function handleAddTransactionRow(section, includeEmployee = false) {
    updateCurrentDraft((draft) => {
      draft[section] = [...draft[section], ...createTransactionRows(1, includeEmployee)];
      return draft;
    });
  }

  function handleWithdrawalChange(index, field, value) {
    updateCurrentDraft((draft) => {
      draft.cashWithdrawals[index] = {
        ...draft.cashWithdrawals[index],
        [field]: value,
      };
      return draft;
    });
  }

  function handleDropChange(index, field, value) {
    updateCurrentDraft((draft) => {
      draft.cashPullOuts[index] = {
        ...draft.cashPullOuts[index],
        [field]: value,
      };
      return draft;
    });
  }

  function handleAddDrop() {
    updateCurrentDraft((draft) => {
      draft.cashPullOuts = [
        ...draft.cashPullOuts,
        { label: `Drop ${draft.cashPullOuts.length + 1}`, amount: "", time: "" },
      ];
      return draft;
    });
  }

  function handleLedgerChange(index, field, value) {
    updateCurrentDraft((draft) => {
      draft.initialFundLedger[index] = {
        ...draft.initialFundLedger[index],
        [field]: value,
      };
      return draft;
    });
  }

  function handleCashierReadingChange(field, value) {
    updateCurrentDraft((draft) => {
      draft.cashierReading = {
        ...draft.cashierReading,
        [field]: value,
      };
      return draft;
    });
  }

  if (!currentDraft) {
    return null;
  }

  return (
    <section className="space-y-4" onKeyDownCapture={handleGridNavigation}>
      <div className="flex flex-wrap items-center gap-3">
        <button
          className="rounded-full border border-[#1e4cd2] bg-[#e8eefa] px-5 py-2 font-semibold text-[#0a2a92]"
          onClick={handleImmediateSave}
          type="button"
        >
          Save Draft
        </button>
        <button
          className="rounded-full border border-[#0a2a92] bg-[#1e4cd2] px-5 py-2 font-semibold text-white"
          onClick={handleSubmitDsr}
          type="button"
        >
          Submit DSR
        </button>
        <div className="text-sm text-[#4b67a8]">Last autosaved: {lastSavedAt || "Not yet saved"}</div>
      </div>

      <DsrHeaderForm
        draft={currentDraft}
        stations={Object.keys(STATION_TEMPLATES)}
        onFieldChange={handleFieldChange}
        onAttendantChange={handleAttendantChange}
        onAddAttendant={handleAddAttendant}
        onPriceChange={handlePriceChange}
      />
      <PumpReadingsTable
        draft={currentDraft}
        stationTemplate={STATION_TEMPLATES[currentDraft.station]}
        onReadingChange={handleReadingChange}
      />
      <TankSoundingTable draft={currentDraft} onTankChange={handleTankChange} />
      <TransactionSection
        title="Charge Sales"
        draft={currentDraft}
        rows={currentDraft.chargeSales}
        sectionKey="chargeSales"
        includeCustomer
        includeVehicle
        includeEmployee
        includeReference={false}
        transactionTypes={null}
        onAddRow={() => handleAddTransactionRow("chargeSales", true)}
        onRowChange={(index, field, value) => handleTransactionRowChange("chargeSales", index, field, value)}
      />
      <TransactionSection
        title="Terminal Sales"
        draft={currentDraft}
        rows={currentDraft.terminalSales}
        sectionKey="terminalSales"
        includeCustomer={false}
        includeVehicle={false}
        includeEmployee={false}
        includeReference
        editableTotal
        transactionTypes={["Debit Card", "Credit Card", "QRPH"]}
        onAddRow={() => handleAddTransactionRow("terminalSales", false)}
        onRowChange={(index, field, value) => handleTransactionRowChange("terminalSales", index, field, value)}
      />
      <TransactionSection
        title="E-Wallet Sales"
        draft={currentDraft}
        rows={currentDraft.ewalletSales}
        sectionKey="ewalletSales"
        includeCustomer={false}
        includeVehicle={false}
        includeEmployee={false}
        includeReference
        editableTotal
        transactionTypes={["GCash", "PayMaya"]}
        onAddRow={() => handleAddTransactionRow("ewalletSales", false)}
        onRowChange={(index, field, value) => handleTransactionRowChange("ewalletSales", index, field, value)}
      />
      <CashSections
        draft={currentDraft}
        onWithdrawalChange={handleWithdrawalChange}
        onDropChange={handleDropChange}
        onAddDrop={handleAddDrop}
        onLedgerChange={handleLedgerChange}
        onFieldChange={handleFieldChange}
        onCashierReadingChange={handleCashierReadingChange}
      />

      <div className="flex justify-end gap-3 pb-6">
        <button
          className="rounded-full border border-[#1e4cd2] bg-[#e8eefa] px-5 py-2 font-semibold text-[#0a2a92]"
          onClick={handleImmediateSave}
          type="button"
        >
          Save Draft
        </button>
        <button
          className="rounded-full border border-[#0a2a92] bg-[#1e4cd2] px-5 py-2 font-semibold text-white"
          onClick={handleSubmitDsr}
          type="button"
        >
          Submit DSR
        </button>
      </div>
    </section>
  );
}

function getNavColumns(group) {
  if (group === "chargeSales") {
    return ["customer", "invoice", "pump", "vehicleType", "plate", "product", "discount", "volume", "employeeName"];
  }
  if (group === "terminalSales") {
    return ["invoice", "pump", "transactionType", "reference", "product", "discount", "volume", "total"];
  }
  if (group === "ewalletSales") {
    return ["invoice", "pump", "transactionType", "reference", "product", "discount", "volume", "total"];
  }
  if (group === "withdrawals") return ["name", "particulars", "amount"];
  if (group === "drops") return ["amount", "time"];
  if (group === "ledger") return ["particulars", "credit", "debit"];
  return [];
}
