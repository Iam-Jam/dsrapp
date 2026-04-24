const STORAGE_KEY = "jsfuel-dsr-drafts-v2";

/* ChatGPT note: This file belongs to the cashier entry prototype.
   Main editable areas:
   - Side panel drafts and autosave
   - DSR header
   - Pump readings
   - Tank sounding
   - Charge / terminal / e-wallet sections
   - Cash pullouts, initial fund, cashier x-reading, and sales summary
*/

const STAFF_DIRECTORY = [
  "Christine Joan B. Badiang",
  "Brian Nil Casing Ampong",
  "Lloyd Vincent Jaraula Almencion",
  "Jomari Maxino Burnea",
  "Jammy Gasahan Asapon",
  "Michelle Delante Tin-ao",
  "Oddezza Angcod Babatido",
  "Lenny Jean Bacarro",
  "Karen Namolata Timbal",
  "Jelyn Pontillas Arenas",
  "Arwyn Reyes Caytuna",
  "John Arnold Banaag Naparan",
  "Mark Jayson M. Naraja",
  "Junely Sabejon Osico",
  "Chester John Apao Auditor",
  "Cate Nicole Jamlan Jalagat",
  "John Mark Caparida Villaver",
  "Kenth Harwin Villarojo Yap",
  "Dino Jerson M. Coyme Jr.",
  "Honey Jean Onggaye",
  "Christine Mae D. Acebedo",
  "Jerson R. Dacup",
  "Alvin F. Sabanal",
  "Novefren R. Deasis",
  "Christee Yamba Cacao",
  "Lawrence Doctor Gabutan",
  "Nikko Solo F. Brazil",
  "Jefferson L. Logronio",
  "Raul John Buray Olinan",
  "Jean Abegail Abontilla",
  "Jiffrel D. Armenton",
  "Richard E. Mediana Jr.",
  "Albert E. Pahuyo",
  "Anthonnette Joy B. Uyao",
  "Kyle Marie Palmere Malaya",
  "Gen",
  "Jammie",
  "JP",
  "Sheryl",
];

const CASHIERS = [
  "Christine Joan B. Badiang",
  "Brian Nil Casing Ampong",
  "Lloyd Vincent Jaraula Almencion",
  "Jomari Maxino Burnea",
  "Jammy Gasahan Asapon",
  "Michelle Delante Tin-ao",
  "Oddezza Angcod Babatido",
  "Lenny Jean Bacarro",
  "Karen Namolata Timbal",
  "Jelyn Pontillas Arenas",
];

const PUMP_ATTENDANTS = [
  "Not Applicable",
  "Arwyn Reyes Caytuna",
  "John Arnold Banaag Naparan",
  "Mark Jayson M. Naraja",
  "Junely Sabejon Osico",
  "Chester John Apao Auditor",
  "Cate Nicole Jamlan Jalagat",
  "John Mark Caparida Villaver",
  "Kenth Harwin Villarojo Yap",
  "Dino Jerson M. Coyme Jr.",
  "Honey Jean Onggaye",
  "Christine Mae D. Acebedo",
  "Jerson R. Dacup",
  "Alvin F. Sabanal",
  "Novefren R. Deasis",
  "Christee Yamba Cacao",
  "Lawrence Doctor Gabutan",
  "Nikko Solo F. Brazil",
  "Jefferson L. Logronio",
  "Raul John Buray Olinan",
  "Jean Abegail Abontilla",
  "Jiffrel D. Armenton",
  "Richard E. Mediana Jr.",
  "Albert E. Pahuyo",
];

const CUSTOMERS = [
  "GETCORP",
  "JS FUEL DISTRIBUTORS CORP",
  "PARASAT CABLE TV INC",
  "PHILIPPIANS CDO CONSTRUCTION CORP",
  "RISYM JADE TRANSPORT CORPORATION",
  "SHEEN-SHEEN CONSTRUCTION CORP",
  "UC1 CORPORATION",
  "EDIL - IMPRESA INC",
  "AF TRUCKING SERVICES",
  "BARANGAY MAMBUAYA",
  "BME PARTNERS INC.",
  "CONVERGE",
  "DE ORO BUGASAN",
  "EGL 5 PHARMA AND MEDICAL SUPPLIES DISTRIBUTION",
  "FastX Logistics Corporation",
  "GOGOMAC HARDWARE",
  "JEEPNEY OPERATORS ASSOCIATION",
  "JOPCA",
  "MANDAUE FOAM INDUSTRIES INC.",
  "PILDONAN TRUCKING SERVICES",
  "PRIME BUILD CONSTRUCTION AND CIVIL ENGINEERING MACHINERY EQUIPMENT RENTAL",
  "PRIME SOLUTIONS",
  "RADYO DE ORO CORPORATION (MAGNUM EXPRESS/MAGNUM RADIO)",
  "RAMKING TRUCKING SERVICES",
  "SMARTLAND PROPERTIES INC",
  "TAXI DRIVERS ASSOCIATION",
  "VIVA ENTERPRISES",
  "ZCK BLESSED MKTG.",
];

const PRODUCT_ROWS = ["Diesel Master", "AccelRate", "JXPremium"];
const SHIFT_OPTIONS = [
  "AM (6 AM - 2 PM)",
  "PM (2 PM - 10 PM)",
  "GY1 (10 PM - 12 MN)",
  "GY2 (12 MN - 6 AM)",
  "AM 12 (6 AM - 6 PM)",
  "GY 12 (6 PM - 12 MN)",
  "Others",
];

const STATIONS = {
  "Jetti Masterson": {
    pumps: [
      { pumpNumber: 1, products: ["JXPremium", "AccelRate", "Diesel Master"] },
      { pumpNumber: 2, products: ["Diesel Master", "AccelRate", "JXPremium"] },
      { pumpNumber: 3, products: ["JXPremium", "AccelRate", "Diesel Master"] },
      { pumpNumber: 4, products: ["Diesel Master", "AccelRate", "JXPremium"] },
    ],
  },
  "Jetti Carmen": {
    pumps: [
      { pumpNumber: 1, products: ["JXPremium", "AccelRate", "Diesel Master"] },
      { pumpNumber: 2, products: ["Diesel Master", "AccelRate", "JXPremium"] },
      { pumpNumber: 3, products: ["JXPremium", "AccelRate", "Diesel Master"] },
      { pumpNumber: 4, products: ["Diesel Master", "AccelRate", "JXPremium"] },
      { pumpNumber: 5, products: ["JXPremium", "AccelRate", "Diesel Master"] },
      { pumpNumber: 6, products: ["Diesel Master", "AccelRate", "JXPremium"] },
    ],
  },
  "Jetti Eastbound": {
    pumps: [
      { pumpNumber: 1, products: ["JXPremium", "Diesel Master"] },
      { pumpNumber: 2, products: ["Diesel Master", "JXPremium"] },
      { pumpNumber: 3, products: ["JXPremium", "Diesel Master"] },
      { pumpNumber: 4, products: ["Diesel Master", "JXPremium"] },
      { pumpNumber: 5, products: ["JXPremium", "AccelRate"] },
      { pumpNumber: 6, products: ["AccelRate", "JXPremium"] },
      { pumpNumber: 7, products: ["AccelRate", "JXPremium"] },
      { pumpNumber: 8, products: ["JXPremium", "AccelRate"] },
    ],
  },
};

let appState = loadState();
let autosaveTimer = null;
let pendingFocus = null;
let preservedScroll = [];
let sidebarCollapsed = false;

render();

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return createInitialState();
  try {
    return normalizeState(JSON.parse(raw));
  } catch {
    return createInitialState();
  }
}

function createInitialState() {
  const draft = createDraft();
  return {
    currentView: "dsr",
    currentDraftId: draft.id,
    drafts: [draft],
    lastSavedAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
}

function createDraft(station = "Jetti Masterson") {
  return {
    id: `draft-${Date.now()}-${Math.floor(Math.random() * 9999)}`,
    title: "Untitled",
    status: "Autosaved",
    station,
    businessDate: "2026-04-24",
    dsrNumber: `AUTO-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`,
    shift: "PM (2 PM - 10 PM)",
    customShiftName: "",
    customShiftStart: "",
    customShiftEnd: "",
    cashier: CASHIERS[0],
    prices: { "Diesel Master": "", AccelRate: "", JXPremium: "" },
    attendants: ["Not Applicable", "Not Applicable", "Not Applicable", "Not Applicable"],
    attendantSlots: 2,
    pumpReadings: createPumpReadings(station),
    tankSounding: createTankSounding(),
    chargeSales: createTransactionRows(15, true),
    terminalSales: createTransactionRows(15, false),
    ewalletSales: createTransactionRows(15, false),
    cashWithdrawals: createCashWithdrawalRows(),
    cashPullOuts: createDropRows(5),
    initialFundReceived: "",
    initialFundLedger: createInitialFundLedgerRows(),
    cashierReading: { cashPullOut: "", cashCollected: "", remarks: "" },
  };
}

function createPumpReadings(station) {
  const readings = {};
  STATIONS[station].pumps.forEach((pump) => {
    pump.products.forEach((product) => {
      readings[`${pump.pumpNumber}-${product}`] = {
        endingTotalizer: "",
        beginningTotalizer: "",
        calibration: "",
        endingMechanical: "",
        beginningMechanical: "",
      };
    });
  });
  return readings;
}

function createTankSounding() {
  return {
    "Diesel Master": { openingDipstick: "", closingDipstick: "", deliveries: "" },
    AccelRate: { openingDipstick: "", closingDipstick: "", deliveries: "" },
    JXPremium: { openingDipstick: "", closingDipstick: "", deliveries: "" },
  };
}

function createTransactionRows(count, includeEmployee) {
  return Array.from({ length: count }, () => ({
    customer: "",
    invoice: "",
    pump: "",
    vehicleType: "",
    plate: "",
    product: "",
    reference: "",
    transactionType: "",
    discount: "",
    volume: "",
    employeeName: includeEmployee ? "" : undefined,
  }));
}

function createCashWithdrawalRows() {
  return Array.from({ length: 5 }, () => ({ name: "", particulars: "", amount: "" }));
}

function createDropRows(count) {
  return Array.from({ length: count }, (_, index) => ({ label: `Drop ${index + 1}`, amount: "", time: "" }));
}

function createInitialFundLedgerRows() {
  return Array.from({ length: 4 }, () => ({ particulars: "", credit: "", debit: "" }));
}

function normalizeState(state) {
  if (!state.drafts?.length) return createInitialState();
  state.drafts = state.drafts.map((draft) => {
    const normalized = { ...createDraft(draft.station || "Jetti Masterson"), ...draft };
    normalized.pumpReadings = mergePumpReadings(normalized.station, draft.pumpReadings || {});
    normalized.tankSounding = { ...createTankSounding(), ...(draft.tankSounding || {}) };
    normalized.chargeSales = normalizeRows(draft.chargeSales, 15, true);
    normalized.terminalSales = normalizeRows(draft.terminalSales, 15, false);
    normalized.ewalletSales = normalizeRows(draft.ewalletSales, 15, false);
    normalized.cashWithdrawals = draft.cashWithdrawals?.length ? draft.cashWithdrawals : createCashWithdrawalRows();
    normalized.cashPullOuts = draft.cashPullOuts?.length ? draft.cashPullOuts : createDropRows(5);
    normalized.initialFundLedger = draft.initialFundLedger?.length ? draft.initialFundLedger : createInitialFundLedgerRows();
    normalized.cashierReading = { cashPullOut: "", cashCollected: "", remarks: "", ...(draft.cashierReading || {}) };
    return normalized;
  });
  return state;
}

function mergePumpReadings(station, source) {
  const base = createPumpReadings(station);
  Object.keys(base).forEach((key) => {
    base[key] = { ...base[key], ...(source[key] || {}) };
  });
  return base;
}

function normalizeRows(rows = [], minLength, includeEmployee) {
  const targetLength = Math.max(minLength, rows.length || 0);
  const base = createTransactionRows(targetLength, includeEmployee);
  return base.map((row, index) => ({ ...row, ...(rows[index] || {}) }));
}

function getCurrentDraft() {
  return appState.drafts.find((draft) => draft.id === appState.currentDraftId) || appState.drafts[0];
}

function saveState() {
  appState.drafts = appState.drafts.map((draft) =>
    draft.status === "Autosaving..." ? { ...draft, status: "Autosaved" } : draft,
  );
  appState.lastSavedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function scheduleAutosave() {
  clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(() => {
    saveState();
    render();
  }, 1200);
}

function finalizeDraft(updated) {
  updated.title = `${updated.station || "No station"} - ${updated.businessDate || "No date"}`;
  return updated;
}

function updateCurrentDraft(mutator) {
  appState.drafts = appState.drafts.map((draft) =>
    draft.id === appState.currentDraftId ? { ...finalizeDraft(mutator({ ...draft })), status: "Autosaved" } : draft,
  );
  saveState();
  render();
}

function patchCurrentDraft(mutator, { shouldRender = false, immediateSave = false } = {}) {
  appState.drafts = appState.drafts.map((draft) =>
    draft.id === appState.currentDraftId ? { ...finalizeDraft(mutator({ ...draft })), status: "Autosaving..." } : draft,
  );
  if (immediateSave) saveState();
  else scheduleAutosave();
  if (shouldRender) render();
}

function setView(view) {
  appState.currentView = view;
  saveState();
  render();
}

function addDraft() {
  const draft = createDraft();
  appState.drafts.unshift(draft);
  appState.currentDraftId = draft.id;
  appState.currentView = "dsr";
  saveState();
  render();
}

function selectDraft(id) {
  appState.currentDraftId = id;
  appState.currentView = "dsr";
  saveState();
  render();
}

function changeStation(station) {
  updateCurrentDraft((draft) => {
    draft.station = station;
    draft.pumpReadings = mergePumpReadings(station, draft.pumpReadings);
    return draft;
  });
}

function addAttendantSlot() {
  updateCurrentDraft((draft) => {
    draft.attendantSlots = Math.min(4, draft.attendantSlots + 1);
    return draft;
  });
}

function addDropRow() {
  updateCurrentDraft((draft) => {
    draft.cashPullOuts = [...draft.cashPullOuts, { label: `Drop ${draft.cashPullOuts.length + 1}`, amount: "", time: "" }];
    return draft;
  });
}

function addTransactionRow(section) {
  updateCurrentDraft((draft) => {
    const row = createTransactionRows(1, section === "chargeSales")[0];
    draft[section] = [...draft[section], row];
    return draft;
  });
}

function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  render();
}

function toNumber(value) {
  const num = parseFloat(value);
  return Number.isFinite(num) ? num : 0;
}

function toMoney(value) {
  return toNumber(value).toFixed(2);
}

function getUnitPrice(draft, product) {
  return product ? toNumber(draft.prices[product]) : 0;
}

function readingValues(reading) {
  const endingTotalizer = toNumber(reading.endingTotalizer);
  const beginningTotalizer = toNumber(reading.beginningTotalizer);
  const calibration = toNumber(reading.calibration);
  const endingMechanical = toNumber(reading.endingMechanical);
  const beginningMechanical = toNumber(reading.beginningMechanical);
  return {
    totalizerLiters: endingTotalizer - beginningTotalizer - calibration,
    mechanicalLiters: endingMechanical - beginningMechanical,
    calibration,
  };
}

function getPumpTAF(draft, pump) {
  return pump.products.reduce(
    (acc, product) => {
      const values = readingValues(draft.pumpReadings[`${pump.pumpNumber}-${product}`] || {});
      acc.totalizerLiters += values.totalizerLiters;
      acc.cashSales += values.totalizerLiters * getUnitPrice(draft, product);
      acc.mechanicalLiters += values.mechanicalLiters;
      return acc;
    },
    { totalizerLiters: 0, cashSales: 0, mechanicalLiters: 0 },
  );
}

function getTankRow(draft, product) {
  const row = { product, totalizerLitersSold: 0, mechanicalLitersSold: 0, calibration: 0 };
  STATIONS[draft.station].pumps.forEach((pump) => {
    if (!pump.products.includes(product)) return;
    const values = readingValues(draft.pumpReadings[`${pump.pumpNumber}-${product}`] || {});
    row.totalizerLitersSold += values.totalizerLiters;
    row.mechanicalLitersSold += values.mechanicalLiters;
    row.calibration += values.calibration;
  });
  const sounding = draft.tankSounding[product];
  row.openingDipstick = toNumber(sounding.openingDipstick);
  row.closingDipstick = toNumber(sounding.closingDipstick);
  row.deliveries = toNumber(sounding.deliveries);
  row.totalDipstick = row.openingDipstick - row.closingDipstick;
  row.variance = row.totalizerLitersSold - row.deliveries - row.totalDipstick;
  return row;
}

function getSalesSummary(draft) {
  let fuelSales = 0;
  STATIONS[draft.station].pumps.forEach((pump) => {
    fuelSales += getPumpTAF(draft, pump).cashSales;
  });
  const sumTransactions = (rows) =>
    rows.reduce((sum, row) => {
      const discountedPrice = getUnitPrice(draft, row.product) - toNumber(row.discount);
      return sum + discountedPrice * toNumber(row.volume);
    }, 0);
  const chargeSales = sumTransactions(draft.chargeSales);
  const terminalSales = sumTransactions(draft.terminalSales);
  const ewalletSales = sumTransactions(draft.ewalletSales);
  const cashSales = fuelSales - chargeSales - terminalSales - ewalletSales;
  const cashWithdrawals = draft.cashWithdrawals.reduce((sum, row) => sum + toNumber(row.amount), 0);
  const cashPullOuts = draft.cashPullOuts.reduce((sum, row) => sum + toNumber(row.amount), 0);
  const cashTendered = cashPullOuts + cashWithdrawals;
  return {
    fuelSales,
    chargeSales,
    terminalSales,
    ewalletSales,
    cashSales,
    cashWithdrawals,
    cashPullOuts,
    cashTendered,
    shortOver: cashTendered - cashSales,
  };
}

function render() {
  const draft = getCurrentDraft();
  preserveUiState();
  document.getElementById("app").innerHTML = `
    <div class="prototype-shell">
      <div class="prototype-layout ${sidebarCollapsed ? "prototype-layout-collapsed" : ""}">
        ${renderSidebar(draft)}
        <main class="proto-main">
          ${appState.currentView === "dashboard" ? renderDashboard(draft) : renderDsrEntry(draft)}
        </main>
      </div>
    </div>
  `;
  attachEvents();
  restoreUiState();
}

function renderSidebar(draft) {
  return `
    <aside class="proto-sidebar ${sidebarCollapsed ? "proto-sidebar-collapsed" : ""}">
      <div class="proto-brand">
        <div class="proto-flex-row" style="justify-content: space-between; align-items: center;">
          <p class="proto-subtle-light" style="margin:0;">JS Fuel Tablet Workflow</p>
          <button class="proto-outline-button proto-outline-button-light" data-action="toggle-sidebar">${sidebarCollapsed ? "Show" : "Hide"}</button>
        </div>
        <h1>Cashier DSR Entry</h1>
        <p>Hi, ${escapeHtml(draft.cashier || "Cashier")}! Please make sure all entries are accurate! Thank you!</p>
      </div>

      ${
        sidebarCollapsed
          ? ""
          : `
      <div class="proto-side-section">
        <div class="proto-side-title">Navigation</div>
        <div class="proto-nav-list">
          <div class="proto-nav-item ${appState.currentView === "dashboard" ? "active" : ""}">
            <button data-action="view-dashboard"><strong>Dashboard</strong><span class="proto-small">Safe to switch. Draft stays saved.</span></button>
          </div>
          <div class="proto-nav-item ${appState.currentView === "dsr" ? "active" : ""}">
            <button data-action="view-dsr"><strong>New DSR Entry</strong><span class="proto-small">Cashier data-entry form</span></button>
          </div>
        </div>
      </div>
      <div class="proto-side-section">
        <div class="proto-side-title">DSR Drafts</div>
        <div class="proto-small" style="margin-bottom:10px;">Last autosaved: ${escapeHtml(appState.lastSavedAt)}</div>
        <div class="proto-draft-list">
          ${appState.drafts
            .map(
              (item) => `
                <div class="proto-draft-card">
                  <button data-action="select-draft" data-draft-id="${item.id}">
                    <strong>${escapeHtml(item.station)}</strong>
                    <div class="proto-small">${escapeHtml(item.businessDate)} | ${escapeHtml(item.status)}</div>
                    <div class="proto-small">${escapeHtml(item.shift)}</div>
                  </button>
                </div>`,
            )
            .join("")}
          <button class="proto-outline-button" data-action="new-draft">+ New Draft</button>
        </div>
      </div>`
      }
    </aside>
  `;
}

function renderDashboard(draft) {
  return `
    <section class="proto-panel proto-hero">
      <div class="proto-hero-top">
        <div>
          <h2>Dashboard</h2>
          <p>Your current draft for <strong>${escapeHtml(draft.station)}</strong> remains safe in the DSR Drafts panel.</p>
        </div>
        <div class="proto-chip-row">
          <div class="proto-chip">Last autosaved ${escapeHtml(appState.lastSavedAt)}</div>
          <button class="proto-button" data-action="view-dsr">Return to Draft</button>
        </div>
      </div>
    </section>
  `;
}

function renderDsrEntry(draft) {
  return `
    <section class="proto-panel proto-hero">
      <div class="proto-hero-top">
        <div></div>
        <div class="proto-chip-row">
          <div class="proto-chip">Autosaved ${escapeHtml(appState.lastSavedAt)}</div>
          <div class="proto-chip alert">${escapeHtml(draft.station)} active</div>
        </div>
      </div>
      <div class="proto-toolbar proto-action-row">
        <button class="proto-button">Save Draft</button>
        <button class="proto-outline-button">Submit for Review</button>
      </div>
    </section>
    ${renderHeaderSection(draft)}
    ${renderPumpReadingsSection(draft)}
    ${renderTankSoundingSection(draft)}
    ${renderChargeSalesSection(draft)}
    ${renderTerminalSalesSection(draft)}
    ${renderEWalletSalesSection(draft)}
    ${renderCashSections(draft)}
  `;
}

function renderHeaderSection(draft) {
  return `
    <section class="proto-panel">
      <div class="proto-panel-head"><div><h3>DSR Header</h3></div></div>
      <div class="proto-panel-body">
        <div class="proto-form-grid">
          ${field("Business Date", `<input class="proto-input" data-field="businessDate" value="${escapeAttr(draft.businessDate)}" />`)}
          ${field("DSR Number", `<input class="proto-input" data-field="dsrNumber" value="${escapeAttr(draft.dsrNumber)}" />`)}
          ${field("Station", selectField(Object.keys(STATIONS), draft.station, "station"))}
          ${field("Shift", selectField(SHIFT_OPTIONS, draft.shift, "shift"))}
          ${field("Cashier Name", selectField(CASHIERS, draft.cashier, "cashier"))}
          ${Array.from({ length: draft.attendantSlots }, (_, index) =>
            field(`Pump Attendant ${index + 1}`, selectField(PUMP_ATTENDANTS, draft.attendants[index], `attendant-${index}`)),
          ).join("")}
          ${
            draft.attendantSlots < 4
              ? field("More Attendants", `<button class="proto-outline-button" data-action="add-attendant">+ Add A Pump Attendant</button>`)
              : ""
          }
          ${draft.shift === "Others" ? field("Custom Shift Name", `<input class="proto-input" data-field="customShiftName" value="${escapeAttr(draft.customShiftName)}" />`) : ""}
          ${draft.shift === "Others" ? field("Custom Start Time", `<input class="proto-input" type="time" data-field="customShiftStart" value="${escapeAttr(draft.customShiftStart)}" />`) : ""}
          ${draft.shift === "Others" ? field("Custom End Time", `<input class="proto-input" type="time" data-field="customShiftEnd" value="${escapeAttr(draft.customShiftEnd)}" />`) : ""}
          ${priceField("Diesel Master Price", "Diesel Master", draft)}
          ${priceField("AccelRate Price", "AccelRate", draft)}
          ${priceField("JXPremium Price", "JXPremium", draft)}
        </div>
      </div>
    </section>
  `;
}

function renderPumpReadingsSection(draft) {
  const station = STATIONS[draft.station];
  const body = station.pumps
    .map((pump) => {
      const productRows = pump.products
        .map((product) => {
          const key = `${pump.pumpNumber}-${product}`;
          const reading = draft.pumpReadings[key];
          const values = readingValues(reading);
          return `
            <tr>
              <td class="product-cell">${escapeHtml(product)}</td>
              <td>${readingInput(key, "endingTotalizer", reading.endingTotalizer)}</td>
              <td>${readingInput(key, "beginningTotalizer", reading.beginningTotalizer)}</td>
              <td>${readingInput(key, "calibration", reading.calibration)}</td>
              <td><input class="proto-input" readonly value="${toMoney(values.totalizerLiters)}" /></td>
              <td><input class="proto-input" readonly value="${toMoney(values.totalizerLiters * getUnitPrice(draft, product))}" /></td>
              <td>${readingInput(key, "endingMechanical", reading.endingMechanical)}</td>
              <td>${readingInput(key, "beginningMechanical", reading.beginningMechanical)}</td>
              <td><input class="proto-input" readonly value="${toMoney(values.mechanicalLiters)}" /></td>
            </tr>`;
        })
        .join("");
      const taf = getPumpTAF(draft, pump);
      return `
        <tr class="group-row"><td colspan="9">Pump ${pump.pumpNumber}</td></tr>
        ${productRows}
        <tr class="total-row">
          <td>TAF</td><td colspan="3"></td>
          <td><input class="proto-input" readonly value="${toMoney(taf.totalizerLiters)}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(taf.cashSales)}" /></td>
          <td colspan="2"></td>
          <td><input class="proto-input" readonly value="${toMoney(taf.mechanicalLiters)}" /></td>
        </tr>`;
    })
    .join("");
  return panelTable("Pump Readings", `<table class="proto-table"><thead><tr><th>Product</th><th>Ending Totalizer</th><th>Beginning Totalizer</th><th>Calibration</th><th>Totalizer Liters Sold</th><th>Cash Sales</th><th>Ending Mechanical</th><th>Beginning Mechanical</th><th>Mechanical Liters Sold</th></tr></thead><tbody>${body}</tbody></table>`);
}

function renderTankSoundingSection(draft) {
  const rows = PRODUCT_ROWS.map((product) => getTankRow(draft, product));
  const total = rows.reduce(
    (sum, row) => {
      Object.keys(sum).forEach((key) => { if (key !== "product") sum[key] += row[key] || 0; });
      return sum;
    },
    { product: "Total", totalizerLitersSold: 0, mechanicalLitersSold: 0, calibration: 0, openingDipstick: 0, closingDipstick: 0, deliveries: 0, totalDipstick: 0, variance: 0 },
  );
  const body = rows
    .map(
      (row) => `
        <tr>
          <td class="product-cell">${row.product}</td>
          <td><input class="proto-input" readonly value="${toMoney(row.totalizerLitersSold)}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(row.mechanicalLitersSold)}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(row.calibration)}" /></td>
          <td><input class="proto-input" data-tank-product="${row.product}" data-tank-field="openingDipstick" value="${escapeAttr(draft.tankSounding[row.product].openingDipstick)}" /></td>
          <td><input class="proto-input" data-tank-product="${row.product}" data-tank-field="closingDipstick" value="${escapeAttr(draft.tankSounding[row.product].closingDipstick)}" /></td>
          <td><input class="proto-input" data-tank-product="${row.product}" data-tank-field="deliveries" value="${escapeAttr(draft.tankSounding[row.product].deliveries)}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(row.totalDipstick)}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(row.variance)}" /></td>
        </tr>`,
    )
    .join("");
  return panelTable("Tank Sounding", `<table class="proto-table"><thead><tr><th>Product</th><th>Totalizer Liters Sold</th><th>Mechanical Liters Sold</th><th>Calibration</th><th>Opening Dipstick</th><th>Closing Dipstick</th><th>Deliveries</th><th>Total Dipstick</th><th>Variance</th></tr></thead><tbody>${body}<tr class="total-row"><td>Total</td><td><input class="proto-input" readonly value="${toMoney(total.totalizerLitersSold)}" /></td><td><input class="proto-input" readonly value="${toMoney(total.mechanicalLitersSold)}" /></td><td><input class="proto-input" readonly value="${toMoney(total.calibration)}" /></td><td><input class="proto-input" readonly value="${toMoney(total.openingDipstick)}" /></td><td><input class="proto-input" readonly value="${toMoney(total.closingDipstick)}" /></td><td><input class="proto-input" readonly value="${toMoney(total.deliveries)}" /></td><td><input class="proto-input" readonly value="${toMoney(total.totalDipstick)}" /></td><td><input class="proto-input" readonly value="${toMoney(total.variance)}" /></td></tr></tbody></table>`);
}

function renderChargeSalesSection(draft) {
  return renderTransactionTable({ draft, title: "Charge Sales", section: "chargeSales", rows: draft.chargeSales, includeCustomer: true, includeVehicle: true, includeEmployee: true, includeReference: false, transactionTypes: null });
}

function renderTerminalSalesSection(draft) {
  return renderTransactionTable({ draft, title: "Terminal Sales", section: "terminalSales", rows: draft.terminalSales, includeCustomer: false, includeVehicle: false, includeEmployee: false, includeReference: true, transactionTypes: ["Debit Card", "Credit Card", "QRPH"] });
}

function renderEWalletSalesSection(draft) {
  return renderTransactionTable({ draft, title: "E-Wallet Sales", section: "ewalletSales", rows: draft.ewalletSales, includeCustomer: false, includeVehicle: false, includeEmployee: false, includeReference: true, transactionTypes: ["GCash", "PayMaya"] });
}

function renderTransactionTable({ draft, title, section, rows, includeCustomer, includeVehicle, includeEmployee, includeReference, transactionTypes }) {
  const head = [
    includeCustomer ? "<th>Customer</th>" : "",
    "<th>Invoice #</th>",
    "<th>Pump #</th>",
    transactionTypes ? "<th>Transaction Type</th>" : "",
    includeReference ? "<th>Reference #</th>" : "",
    includeVehicle ? "<th>Vehicle Type</th><th>Plate #</th>" : "",
    "<th>Product</th>",
    "<th>Unit Price</th>",
    "<th>Discount</th>",
    "<th>Discounted Price</th>",
    "<th>Volume</th>",
    "<th>Total</th>",
    includeEmployee ? "<th>Employee Name</th>" : "",
  ].join("");
  const body = rows
    .map((row, index) => {
      const unitPrice = getUnitPrice(draft, row.product);
      const discountedPrice = unitPrice - toNumber(row.discount);
      const total = discountedPrice * toNumber(row.volume);
      return `
        <tr>
          ${includeCustomer ? `<td>${rowSelect(CUSTOMERS, row.customer, section, index, "customer", "Select customer")}</td>` : ""}
          <td>${rowInput(section, index, "invoice", row.invoice)}</td>
          <td>${rowInput(section, index, "pump", row.pump)}</td>
          ${transactionTypes ? `<td>${rowSelect(transactionTypes, row.transactionType, section, index, "transactionType", "Select type")}</td>` : ""}
          ${includeReference ? `<td>${rowInput(section, index, "reference", row.reference)}</td>` : ""}
          ${includeVehicle ? `<td>${rowInput(section, index, "vehicleType", row.vehicleType)}</td><td>${rowInput(section, index, "plate", row.plate)}</td>` : ""}
          <td>${rowSelect(PRODUCT_ROWS, row.product, section, index, "product", "Select product")}</td>
          <td><input class="proto-input" readonly value="${toMoney(unitPrice)}" /></td>
          <td>${rowInput(section, index, "discount", row.discount)}</td>
          <td><input class="proto-input" readonly value="${toMoney(discountedPrice)}" /></td>
          <td>${rowInput(section, index, "volume", row.volume)}</td>
          <td><input class="proto-input" readonly value="${toMoney(total)}" /></td>
          ${includeEmployee ? `<td>${rowSelect(STAFF_DIRECTORY, row.employeeName, section, index, "employeeName", "Select employee")}</td>` : ""}
        </tr>`;
    })
    .join("");
  return `
    <section class="proto-panel">
      <div class="proto-panel-head"><div><h3>${title}</h3></div><button class="proto-outline-button" data-action="add-row" data-section="${section}">+ Add Row</button></div>
      <div class="proto-panel-body"><div class="proto-table-wrap"><table class="proto-table wide"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div></div>
    </section>`;
}

function renderCashSections(draft) {
  const summary = getSalesSummary(draft);
  const runningRows = [];
  let runningBalance = toNumber(draft.initialFundReceived);
  draft.initialFundLedger.forEach((row, index) => {
    runningBalance += toNumber(row.credit) - toNumber(row.debit);
    runningRows.push({ ...row, balance: runningBalance, index });
  });
  const xShort = toNumber(draft.cashierReading.cashPullOut) - toNumber(draft.cashierReading.cashCollected);

  return `
    <div class="proto-two-col">
      <section class="proto-panel">
        <div class="proto-panel-head"><div><h3>Cash Sales Withdrawals and Cash Discounts</h3></div></div>
        <div class="proto-panel-body">
          <div class="proto-table-wrap">
            <table class="proto-table proto-table-compact">
              <thead><tr><th>Name</th><th>Particulars</th><th>Amount</th></tr></thead>
              <tbody>
                ${draft.cashWithdrawals
                  .map(
                    (row, index) => `<tr>
                      <td><input class="proto-input" data-withdrawal-index="${index}" data-withdrawal-field="name" data-nav-group="withdrawals" data-nav-row="${index}" value="${escapeAttr(row.name)}" /></td>
                      <td><input class="proto-input" data-withdrawal-index="${index}" data-withdrawal-field="particulars" data-nav-group="withdrawals" data-nav-row="${index}" value="${escapeAttr(row.particulars)}" /></td>
                      <td><input class="proto-input" data-withdrawal-index="${index}" data-withdrawal-field="amount" data-nav-group="withdrawals" data-nav-row="${index}" value="${escapeAttr(row.amount)}" /></td>
                    </tr>`,
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="proto-panel">
        <div class="proto-panel-head"><div><h3>Cash Drops</h3></div><button class="proto-outline-button" data-action="add-drop">+ Add Row</button></div>
        <div class="proto-panel-body">
          <div class="proto-table-wrap">
            <table class="proto-table proto-table-compact">
              <thead><tr><th>Label</th><th>Amount</th><th>Time</th></tr></thead>
              <tbody>
                ${draft.cashPullOuts
                  .map(
                    (row, index) => `<tr>
                      <td>${escapeHtml(row.label)}</td>
                      <td><input class="proto-input" data-drop-index="${index}" data-drop-field="amount" data-nav-group="drops" data-nav-row="${index}" value="${escapeAttr(row.amount)}" /></td>
                      <td><input class="proto-input" data-drop-index="${index}" data-drop-field="time" data-nav-group="drops" data-nav-row="${index}" value="${escapeAttr(row.time)}" /></td>
                    </tr>`,
                  )
                  .join("")}
                <tr class="total-row"><td>Cash PullOuts</td><td><input class="proto-input" readonly value="${toMoney(summary.cashPullOuts)}" /></td><td></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>

    <section class="proto-panel">
      <div class="proto-panel-head"><div><h3>Initial Fund Received</h3></div></div>
      <div class="proto-panel-body">
        <div class="proto-form-grid" style="margin-bottom:14px;">
          ${field("Initial Fund Field", `<input class="proto-input" data-field="initialFundReceived" value="${escapeAttr(draft.initialFundReceived)}" />`)}
        </div>
        <div class="proto-table-wrap">
          <table class="proto-table">
            <thead><tr><th>Particulars</th><th>Credit</th><th>Debit</th><th>Balance</th></tr></thead>
            <tbody>
              ${runningRows
                .map(
                  (row) => `<tr>
                    <td><input class="proto-input" data-ledger-index="${row.index}" data-ledger-field="particulars" data-nav-group="ledger" data-nav-row="${row.index}" value="${escapeAttr(row.particulars)}" /></td>
                    <td><input class="proto-input" data-ledger-index="${row.index}" data-ledger-field="credit" data-nav-group="ledger" data-nav-row="${row.index}" value="${escapeAttr(row.credit)}" /></td>
                    <td><input class="proto-input" data-ledger-index="${row.index}" data-ledger-field="debit" data-nav-group="ledger" data-nav-row="${row.index}" value="${escapeAttr(row.debit)}" /></td>
                    <td><input class="proto-input" readonly value="${toMoney(row.balance)}" /></td>
                  </tr>`,
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="proto-panel">
      <div class="proto-panel-head"><div><h3>Cashier’s Reading (X-Reading)</h3></div></div>
      <div class="proto-panel-body">
        <div class="proto-form-grid">
          ${field("Cash PullOut", `<input class="proto-input" data-cashier-reading="cashPullOut" value="${escapeAttr(draft.cashierReading.cashPullOut)}" />`)}
          ${field("Cash Collected", `<input class="proto-input" data-cashier-reading="cashCollected" value="${escapeAttr(draft.cashierReading.cashCollected)}" />`)}
          ${field("Shortage / Overage", `<input class="proto-input" readonly value="${toMoney(xShort)}" />`, xShort < 0)}
          ${field("Remarks", `<textarea class="proto-textarea" data-cashier-reading="remarks">${escapeHtml(draft.cashierReading.remarks)}</textarea>`, false, true)}
        </div>
      </div>
    </section>

    <section class="proto-panel">
      <div class="proto-panel-head"><div><h3>Sales Summary</h3></div></div>
      <div class="proto-panel-body">
        <div class="proto-summary-grid">
          ${summaryCard("Fuel Sales", summary.fuelSales)}
          ${summaryCard("Charge Sales", summary.chargeSales)}
          ${summaryCard("Terminal Sales", summary.terminalSales)}
          ${summaryCard("E-wallet Sales", summary.ewalletSales)}
          ${summaryCard("Cash Sales", summary.cashSales)}
          ${summaryCard("Cash Withdrawals", summary.cashWithdrawals)}
          ${summaryCard("Cash PullOuts", summary.cashPullOuts)}
          ${summaryCard("Cash Tendered", summary.cashTendered)}
          ${summaryCard("(Short) / Over", summary.shortOver, summary.shortOver < 0)}
        </div>
      </div>
    </section>
  `;
}

function field(label, inputHtml, alert = false, wide = false) {
  return `<div class="proto-field ${alert ? "proto-field-alert" : ""} ${wide ? "wide" : ""}"><label class="proto-label">${label}</label>${inputHtml}</div>`;
}

function priceField(label, product, draft) {
  return field(label, `<input class="proto-input" data-price-product="${product}" value="${escapeAttr(draft.prices[product])}" placeholder="0.00" />`);
}

function panelTable(title, tableHtml) {
  return `<section class="proto-panel"><div class="proto-panel-head"><div><h3>${title}</h3></div></div><div class="proto-panel-body"><div class="proto-table-wrap">${tableHtml}</div></div></section>`;
}

function summaryCard(label, value, alert = false) {
  return `<div class="proto-summary-card ${alert ? "proto-summary-alert" : ""}"><strong>${label}</strong><span>${toMoney(value)}</span></div>`;
}

function selectField(options, value, fieldName) {
  return `<select class="proto-select" data-field="${fieldName}">${options
    .map((option) => `<option value="${escapeAttr(option)}" ${option === value ? "selected" : ""}>${escapeHtml(option)}</option>`)
    .join("")}</select>`;
}

function rowInput(section, index, field, value) {
  return `<input class="proto-input" data-row-section="${section}" data-row-index="${index}" data-row-field="${field}" data-nav-group="${section}" data-nav-row="${index}" value="${escapeAttr(value || "")}" />`;
}

function rowSelect(options, value, section, index, field, placeholder) {
  return `<select class="proto-select" data-row-section="${section}" data-row-index="${index}" data-row-field="${field}" data-nav-group="${section}" data-nav-row="${index}">
    <option value="">${placeholder}</option>
    ${options
      .map((option) => `<option value="${escapeAttr(option)}" ${option === value ? "selected" : ""}>${escapeHtml(option)}</option>`)
      .join("")}
  </select>`;
}

function readingInput(key, field, value) {
  return `<input class="proto-input" data-reading-key="${key}" data-reading-field="${field}" value="${escapeAttr(value)}" />`;
}

function attachEvents() {
  bindClick("[data-action='view-dashboard']", () => setView("dashboard"));
  bindClick("[data-action='view-dsr']", () => setView("dsr"));
  bindClick("[data-action='new-draft']", addDraft);
  bindClick("[data-action='add-attendant']", addAttendantSlot);
  bindClick("[data-action='add-drop']", addDropRow);
  bindClick("[data-action='toggle-sidebar']", toggleSidebar);
  document.querySelectorAll("[data-action='select-draft']").forEach((button) => button.addEventListener("click", () => selectDraft(button.dataset.draftId)));
  document.querySelectorAll("[data-action='add-row']").forEach((button) => button.addEventListener("click", () => addTransactionRow(button.dataset.section)));

  document.querySelectorAll("[data-field]").forEach((el) => {
    el.addEventListener("input", () => handleFieldChange(el.dataset.field, el.value, false));
    el.addEventListener("change", () => handleFieldChange(el.dataset.field, el.value, true));
  });

  document.querySelectorAll("[data-price-product]").forEach((el) => {
    const apply = (commit) =>
      patchCurrentDraft((draft) => {
        draft.prices[el.dataset.priceProduct] = el.value;
        return draft;
      }, { shouldRender: commit, immediateSave: commit });
    el.addEventListener("input", () => apply(false));
    el.addEventListener("change", () => apply(true));
  });

  document.querySelectorAll("[data-reading-key]").forEach((el) => {
    const apply = (commit) =>
      patchCurrentDraft((draft) => {
        const key = el.dataset.readingKey;
        draft.pumpReadings[key] = { ...draft.pumpReadings[key], [el.dataset.readingField]: el.value };
        return draft;
      }, { shouldRender: commit, immediateSave: commit });
    el.addEventListener("input", () => apply(false));
    el.addEventListener("change", () => apply(true));
  });

  document.querySelectorAll("[data-tank-product]").forEach((el) => {
    const apply = (commit) =>
      patchCurrentDraft((draft) => {
        const product = el.dataset.tankProduct;
        draft.tankSounding[product] = { ...draft.tankSounding[product], [el.dataset.tankField]: el.value };
        return draft;
      }, { shouldRender: commit, immediateSave: commit });
    el.addEventListener("input", () => apply(false));
    el.addEventListener("change", () => apply(true));
  });

  document.querySelectorAll("[data-row-section]").forEach((el) => {
    const apply = (commit) =>
      patchCurrentDraft((draft) => {
        const section = el.dataset.rowSection;
        const index = Number(el.dataset.rowIndex);
        if (!draft[section][index]) draft[section][index] = createTransactionRows(index + 1, section === "chargeSales")[index];
        draft[section][index] = { ...draft[section][index], [el.dataset.rowField]: el.value };
        return draft;
      }, { shouldRender: commit, immediateSave: commit });
    el.addEventListener("input", () => apply(false));
    el.addEventListener("change", () => apply(true));
  });

  document.querySelectorAll("[data-withdrawal-index]").forEach((el) => bindIndexedInput(el, "cashWithdrawals", "withdrawalIndex", "withdrawalField"));
  document.querySelectorAll("[data-drop-index]").forEach((el) => bindIndexedInput(el, "cashPullOuts", "dropIndex", "dropField"));
  document.querySelectorAll("[data-ledger-index]").forEach((el) => bindIndexedInput(el, "initialFundLedger", "ledgerIndex", "ledgerField"));

  document.querySelectorAll("[data-cashier-reading]").forEach((el) => {
    const apply = (commit) =>
      patchCurrentDraft((draft) => {
        draft.cashierReading = { ...draft.cashierReading, [el.dataset.cashierReading]: el.value };
        return draft;
      }, { shouldRender: commit, immediateSave: commit });
    el.addEventListener("input", () => apply(false));
    el.addEventListener("change", () => apply(true));
  });

  attachGridNavigation();
}

function bindIndexedInput(el, key, indexAttr, fieldAttr) {
  const apply = (commit) =>
    patchCurrentDraft((draft) => {
      const index = Number(el.dataset[indexAttr]);
      draft[key][index] = { ...draft[key][index], [el.dataset[fieldAttr]]: el.value };
      return draft;
    }, { shouldRender: commit, immediateSave: commit });
  el.addEventListener("input", () => apply(false));
  el.addEventListener("change", () => apply(true));
}

function bindClick(selector, handler) {
  document.querySelectorAll(selector).forEach((button) => button.addEventListener("click", handler));
}

function handleFieldChange(field, value, commit) {
  if (field === "station") return changeStation(value);
  if (field.startsWith("attendant-")) {
    const index = Number(field.split("-")[1]);
    return patchCurrentDraft((draft) => {
      draft.attendants[index] = value;
      return draft;
    }, { shouldRender: commit, immediateSave: commit });
  }
  patchCurrentDraft((draft) => {
    draft[field] = value;
    return draft;
  }, { shouldRender: commit, immediateSave: commit });
}

function preserveUiState() {
  const active = document.activeElement;
  pendingFocus = active?.dataset ? { ...active.dataset, selectionStart: active.selectionStart ?? null, selectionEnd: active.selectionEnd ?? null } : null;
  preservedScroll = Array.from(document.querySelectorAll(".proto-table-wrap")).map((wrap, index) => ({ index, left: wrap.scrollLeft, top: wrap.scrollTop }));
}

function restoreUiState() {
  document.querySelectorAll(".proto-table-wrap").forEach((wrap, index) => {
    const saved = preservedScroll.find((entry) => entry.index === index);
    if (saved) {
      wrap.scrollLeft = saved.left;
      wrap.scrollTop = saved.top;
    }
  });
  if (!pendingFocus) return;
  const selector = buildFocusSelector(pendingFocus);
  const element = selector ? document.querySelector(selector) : null;
  if (element) {
    element.focus({ preventScroll: true });
    if (pendingFocus.selectionStart !== null && typeof element.setSelectionRange === "function") {
      element.setSelectionRange(pendingFocus.selectionStart, pendingFocus.selectionEnd ?? pendingFocus.selectionStart);
    }
  }
}

function buildFocusSelector(meta) {
  if (meta.rowSection) return `[data-row-section="${meta.rowSection}"][data-row-index="${meta.rowIndex}"][data-row-field="${meta.rowField}"]`;
  if (meta.readingKey) return `[data-reading-key="${meta.readingKey}"][data-reading-field="${meta.readingField}"]`;
  if (meta.tankProduct) return `[data-tank-product="${meta.tankProduct}"][data-tank-field="${meta.tankField}"]`;
  if (meta.withdrawalIndex !== undefined) return `[data-withdrawal-index="${meta.withdrawalIndex}"][data-withdrawal-field="${meta.withdrawalField}"]`;
  if (meta.dropIndex !== undefined) return `[data-drop-index="${meta.dropIndex}"][data-drop-field="${meta.dropField}"]`;
  if (meta.ledgerIndex !== undefined) return `[data-ledger-index="${meta.ledgerIndex}"][data-ledger-field="${meta.ledgerField}"]`;
  if (meta.cashierReading) return `[data-cashier-reading="${meta.cashierReading}"]`;
  if (meta.field) return `[data-field="${meta.field}"]`;
  return null;
}

function attachGridNavigation() {
  document.querySelectorAll("[data-nav-group]").forEach((el) => {
    el.addEventListener("keydown", (event) => {
      if (!["Enter", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const group = el.dataset.navGroup;
      const row = Number(el.dataset.navRow);
      const columns = navColumns(group);
      const currentField = el.dataset.rowField || el.dataset.withdrawalField || el.dataset.dropField || el.dataset.ledgerField;
      const currentCol = columns.indexOf(currentField);
      if (currentCol === -1) return;
      let nextRow = row;
      let nextCol = currentCol;
      if (event.key === "Enter" || event.key === "ArrowDown") nextRow++;
      if (event.key === "ArrowUp") nextRow--;
      if (event.key === "ArrowRight") nextCol++;
      if (event.key === "ArrowLeft") nextCol--;
      if (nextRow < 0 || nextCol < 0 || nextCol >= columns.length) return;
      const target = navTarget(group, nextRow, columns[nextCol]);
      if (!target) return;
      event.preventDefault();
      target.focus();
      if (typeof target.select === "function") target.select();
    });
  });
}

function navColumns(group) {
  if (group === "withdrawals") return ["name", "particulars", "amount"];
  if (group === "drops") return ["amount", "time"];
  if (group === "ledger") return ["particulars", "credit", "debit"];
  if (group === "chargeSales") return ["customer", "invoice", "pump", "vehicleType", "plate", "product", "discount", "volume", "employeeName"];
  if (group === "terminalSales") return ["invoice", "pump", "transactionType", "reference", "product", "discount", "volume"];
  if (group === "ewalletSales") return ["invoice", "pump", "transactionType", "reference", "product", "discount", "volume"];
  return [];
}

function navTarget(group, row, field) {
  if (group === "withdrawals") return document.querySelector(`[data-withdrawal-index="${row}"][data-withdrawal-field="${field}"]`);
  if (group === "drops") return document.querySelector(`[data-drop-index="${row}"][data-drop-field="${field}"]`);
  if (group === "ledger") return document.querySelector(`[data-ledger-index="${row}"][data-ledger-field="${field}"]`);
  return document.querySelector(`[data-row-section="${group}"][data-row-index="${row}"][data-row-field="${field}"]`);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(value) {
  return escapeHtml(value).replaceAll("'", "&#39;");
}
