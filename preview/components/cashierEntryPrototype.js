const STORAGE_KEY = "jsfuel-dsr-drafts-v1";

/* ChatGPT note: This file belongs to the cashier entry prototype.
   Main editable areas:
   - Side panel drafts and autosave
   - DSR header
   - Pump readings
   - Tank sounding
   - Charge / terminal / e-wallet sections
   - Cash pullouts and sales summary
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
    deadstock: 1000,
    lowAlert: 2500,
    pumps: [
      { pumpNumber: 1, products: ["JXPremium", "AccelRate", "Diesel Master"] },
      { pumpNumber: 2, products: ["Diesel Master", "AccelRate", "JXPremium"] },
      { pumpNumber: 3, products: ["JXPremium", "AccelRate", "Diesel Master"] },
      { pumpNumber: 4, products: ["Diesel Master", "AccelRate", "JXPremium"] },
    ],
  },
  "Jetti Carmen": {
    deadstock: 1000,
    lowAlert: 2500,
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
    deadstock: 1000,
    lowAlert: 2500,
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

render();

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      return normalizeState(parsed);
    } catch (_error) {
      // fall through
    }
  }
  return createInitialState();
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
  const id = `draft-${Date.now()}`;
  return {
    id,
    title: "Untitled DSR Draft",
    status: "Autosaved",
    station,
    businessDate: "2026-04-24",
    dsrNumber: `AUTO-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9999)).padStart(4, "0")}`,
    shift: "PM (2 PM - 10 PM)",
    customShiftName: "",
    customShiftStart: "",
    customShiftEnd: "",
    cashier: CASHIERS[0],
    prices: {
      "Diesel Master": 0,
      AccelRate: 0,
      JXPremium: 0,
    },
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
    cashDiscounts: "",
  };
}

function createPumpReadings(station) {
  const readings = {};
  STATIONS[station].pumps.forEach((pump) => {
    pump.products.forEach((product) => {
      const key = `${pump.pumpNumber}-${product}`;
      readings[key] = {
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
    discount: "",
    volume: "",
    reference: "",
    transactionType: "",
    employeeName: includeEmployee ? "" : undefined,
  }));
}

function createCashWithdrawalRows() {
  return Array.from({ length: 5 }, () => ({
    name: "",
    particulars: "",
    amount: "",
  }));
}

function createDropRows(count) {
  return Array.from({ length: count }, (_, index) => ({
    label: `Drop ${index + 1}`,
    amount: "",
    time: "",
  }));
}

function normalizeState(state) {
  if (!state.drafts || !state.drafts.length) {
    return createInitialState();
  }
  state.drafts = state.drafts.map((draft) => {
    const normalized = { ...createDraft(draft.station || "Jetti Masterson"), ...draft };
    normalized.pumpReadings = mergePumpReadings(normalized.station, draft.pumpReadings || {});
    normalized.tankSounding = { ...createTankSounding(), ...(draft.tankSounding || {}) };
    normalized.chargeSales = normalizeRows(draft.chargeSales, 15, true);
    normalized.terminalSales = normalizeRows(draft.terminalSales, 15, false);
    normalized.ewalletSales = normalizeRows(draft.ewalletSales, 15, false);
    normalized.cashWithdrawals = draft.cashWithdrawals?.length ? draft.cashWithdrawals : createCashWithdrawalRows();
    normalized.cashPullOuts = draft.cashPullOuts?.length ? draft.cashPullOuts : createDropRows(5);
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
  const base = createTransactionRows(minLength, includeEmployee);
  return base.map((row, index) => ({ ...row, ...(rows[index] || {}) }));
}

function getCurrentDraft() {
  return appState.drafts.find((draft) => draft.id === appState.currentDraftId) || appState.drafts[0];
}

function saveState() {
  appState.lastSavedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

function updateCurrentDraft(mutator) {
  appState.drafts = appState.drafts.map((draft) => {
    if (draft.id !== appState.currentDraftId) return draft;
    const updated = mutator({ ...draft });
    updated.title = `${updated.station || "No station"} - ${updated.businessDate || "No date"}`;
    updated.status = "Autosaved";
    return updated;
  });
  saveState();
  render();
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
    const previousReadings = draft.pumpReadings || {};
    draft.station = station;
    draft.pumpReadings = mergePumpReadings(station, previousReadings);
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
    const nextIndex = draft.cashPullOuts.length + 1;
    draft.cashPullOuts = [...draft.cashPullOuts, { label: `Drop ${nextIndex}`, amount: "", time: "" }];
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

function toNumber(value) {
  const number = parseFloat(value);
  return Number.isFinite(number) ? number : 0;
}

function toMoney(value) {
  return toNumber(value).toFixed(2);
}

function getUnitPrice(draft, product) {
  return product ? toNumber(draft.prices[product] || 0) : 0;
}

function readingValues(reading) {
  const endingTotalizer = toNumber(reading.endingTotalizer);
  const beginningTotalizer = toNumber(reading.beginningTotalizer);
  const calibration = toNumber(reading.calibration);
  const totalizerLiters = endingTotalizer - beginningTotalizer - calibration;
  const endingMechanical = toNumber(reading.endingMechanical);
  const beginningMechanical = toNumber(reading.beginningMechanical);
  const mechanicalLiters = endingMechanical - beginningMechanical;
  return {
    endingTotalizer,
    beginningTotalizer,
    calibration,
    totalizerLiters,
    endingMechanical,
    beginningMechanical,
    mechanicalLiters,
  };
}

function getPumpTAF(draft, pump) {
  return pump.products.reduce(
    (totals, product) => {
      const values = readingValues(draft.pumpReadings[`${pump.pumpNumber}-${product}`] || {});
      totals.totalizerLiters += values.totalizerLiters;
      totals.cashSales += values.totalizerLiters * getUnitPrice(draft, product);
      totals.mechanicalLiters += values.mechanicalLiters;
      return totals;
    },
    { totalizerLiters: 0, cashSales: 0, mechanicalLiters: 0 },
  );
}

function getTankRow(draft, product) {
  const station = STATIONS[draft.station];
  let totalizerLitersSold = 0;
  let mechanicalLitersSold = 0;
  let calibration = 0;

  station.pumps.forEach((pump) => {
    if (!pump.products.includes(product)) return;
    const values = readingValues(draft.pumpReadings[`${pump.pumpNumber}-${product}`] || {});
    totalizerLitersSold += values.totalizerLiters;
    mechanicalLitersSold += values.mechanicalLiters;
    calibration += values.calibration;
  });

  const sounding = draft.tankSounding[product] || {};
  const openingDipstick = toNumber(sounding.openingDipstick);
  const closingDipstick = toNumber(sounding.closingDipstick);
  const deliveries = toNumber(sounding.deliveries);
  const totalDipstick = openingDipstick - closingDipstick;
  const variance = totalizerLitersSold - deliveries - totalDipstick;

  return {
    product,
    totalizerLitersSold,
    mechanicalLitersSold,
    calibration,
    openingDipstick,
    closingDipstick,
    deliveries,
    totalDipstick,
    variance,
  };
}

function getSalesSummary(draft) {
  const station = STATIONS[draft.station];
  let fuelSales = 0;
  station.pumps.forEach((pump) => {
    fuelSales += getPumpTAF(draft, pump).cashSales;
  });

  const chargeSales = draft.chargeSales.reduce((sum, row) => {
    const unitPrice = getUnitPrice(draft, row.product);
    const discountedPrice = unitPrice - toNumber(row.discount);
    return sum + discountedPrice * toNumber(row.volume);
  }, 0);

  const terminalSales = draft.terminalSales.reduce((sum, row) => {
    const unitPrice = getUnitPrice(draft, row.product);
    const discountedPrice = unitPrice - toNumber(row.discount);
    return sum + discountedPrice * toNumber(row.volume);
  }, 0);

  const ewalletSales = draft.ewalletSales.reduce((sum, row) => {
    const unitPrice = getUnitPrice(draft, row.product);
    const discountedPrice = unitPrice - toNumber(row.discount);
    return sum + discountedPrice * toNumber(row.volume);
  }, 0);

  const cashSales = fuelSales - chargeSales - terminalSales - ewalletSales;
  const cashWithdrawals = draft.cashWithdrawals.reduce((sum, row) => sum + toNumber(row.amount), 0);
  const cashPullOuts = draft.cashPullOuts.reduce((sum, row) => sum + toNumber(row.amount), 0);
  const cashTendered = cashPullOuts + cashWithdrawals;
  const shortOver = cashTendered - cashSales;

  return {
    fuelSales,
    chargeSales,
    terminalSales,
    ewalletSales,
    cashSales,
    cashWithdrawals,
    cashPullOuts,
    cashTendered,
    shortOver,
  };
}

function render() {
  const draft = getCurrentDraft();
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="prototype-shell">
      <div class="prototype-layout">
        ${renderSidebar(draft)}
        <main class="proto-main">
          ${appState.currentView === "dashboard" ? renderDashboard(draft) : renderDsrEntry(draft)}
        </main>
      </div>
    </div>
  `;
  attachEvents();
}

function renderSidebar(draft) {
  return `
    <aside class="proto-sidebar">
      <div class="proto-brand">
        <p class="proto-subtle-light">JS Fuel Tablet Workflow</p>
        <h1>Cashier DSR Entry</h1>
        <p>Now aligned much closer to your Excel logic, with autosaved drafts and station-based pump sections.</p>
      </div>

      <div class="proto-side-section">
        <div class="proto-side-title">Navigation</div>
        <div class="proto-nav-list">
          <div class="proto-nav-item ${appState.currentView === "dashboard" ? "active" : ""}">
            <button data-action="view-dashboard">
              <strong>Dashboard</strong>
              <span class="proto-small">Safe to switch. Draft stays saved.</span>
            </button>
          </div>
          <div class="proto-nav-item ${appState.currentView === "dsr" ? "active" : ""}">
            <button data-action="view-dsr">
              <strong>New DSR Entry</strong>
              <span class="proto-small">Cashier data-entry form</span>
            </button>
          </div>
        </div>
      </div>

      <div class="proto-side-section">
        <div class="proto-side-title">DSR Drafts</div>
        <div class="proto-draft-list">
          ${appState.drafts
            .map(
              (item) => `
                <div class="proto-draft-card">
                  <button data-action="select-draft" data-draft-id="${item.id}">
                    <strong>${escapeHtml(item.station || "No station yet")}</strong>
                    <div class="proto-small">${escapeHtml(item.businessDate || "No date")} | ${escapeHtml(item.status)}</div>
                    <div class="proto-small">${escapeHtml(item.shift || "No shift")}</div>
                  </button>
                </div>
              `,
            )
            .join("")}
          <button class="proto-outline-button" data-action="new-draft">+ New Draft</button>
        </div>
      </div>

      <div class="proto-side-section">
        <div class="proto-side-title">Important Notes</div>
        <div class="proto-note-list">
          <div class="proto-note-card">Even selecting just a station will autosave this draft so it appears here.</div>
          <div class="proto-note-card">Pump layouts change automatically depending on Masterson, Carmen, or Eastbound.</div>
          <div class="proto-note-card">Formula fields are displayed as locked, read-only fields in the preview.</div>
        </div>
      </div>
    </aside>
  `;
}

function renderDashboard(draft) {
  return `
    <section class="proto-panel proto-hero">
      <div class="proto-hero-top">
        <div>
          <div class="proto-chip">Dashboard Preview</div>
          <h2>Safe Navigation Test</h2>
          <p>
            This dashboard is here mainly to prove that switching away from the form no longer destroys the draft.
            Your current draft for <strong>${escapeHtml(draft.station)}</strong> remains in the DSR Drafts panel.
          </p>
        </div>
        <div class="proto-chip-row">
          <div class="proto-chip">Last autosave ${escapeHtml(appState.lastSavedAt)}</div>
          <button class="proto-button" data-action="view-dsr">Return to Draft</button>
        </div>
      </div>
    </section>
  `;
}

function renderDsrEntry(draft) {
  return `
    ${renderHero(draft)}
    ${renderHeaderSection(draft)}
    ${renderPumpReadingsSection(draft)}
    ${renderTankSoundingSection(draft)}
    ${renderChargeSalesSection(draft)}
    ${renderTerminalSalesSection(draft)}
    ${renderEWalletSalesSection(draft)}
    ${renderCashSections(draft)}
  `;
}

function renderHero(draft) {
  return `
    <section class="proto-panel proto-hero">
      <div class="proto-hero-top">
        <div>
          <div class="proto-chip">Tablet-Friendly Preview</div>
          <h2>Excel-Aligned DSR Entry</h2>
          <p>
            This version follows your requested blue palette, keeps drafts in the side panel,
            and structures pump readings, tank sounding, and sales summaries closer to the workbook logic you described.
          </p>
        </div>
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
  `;
}

function renderHeaderSection(draft) {
  const attendantFields = Array.from({ length: draft.attendantSlots }, (_, index) => {
    const value = draft.attendants[index] || "Not Applicable";
    return `
      <div class="proto-field">
        <label class="proto-label">Pump Attendant ${index + 1}</label>
        ${renderSelect(
          PUMP_ATTENDANTS,
          value,
          `attendant-${index}`,
        )}
      </div>
    `;
  }).join("");

  const otherShiftFields =
    draft.shift === "Others"
      ? `
        <div class="proto-field">
          <label class="proto-label">Custom Shift Name</label>
          <input class="proto-input" data-field="customShiftName" value="${escapeAttr(draft.customShiftName)}" />
        </div>
        <div class="proto-field">
          <label class="proto-label">Custom Start Time</label>
          <input class="proto-input" data-field="customShiftStart" type="time" value="${escapeAttr(draft.customShiftStart)}" />
        </div>
        <div class="proto-field">
          <label class="proto-label">Custom End Time</label>
          <input class="proto-input" data-field="customShiftEnd" type="time" value="${escapeAttr(draft.customShiftEnd)}" />
        </div>
      `
      : "";

  return `
    <section class="proto-panel">
      <div class="proto-panel-head">
        <div>
          <h3>DSR Header</h3>
          <p>Station choice immediately changes the pump layout and autosaves the draft.</p>
        </div>
        <div class="proto-chip-row">
          <div class="proto-chip">Business date fixed on open</div>
        </div>
      </div>
      <div class="proto-panel-body">
        <div class="proto-form-grid">
          <div class="proto-field">
            <label class="proto-label">Business Date</label>
            <input class="proto-input" data-field="businessDate" value="${escapeAttr(draft.businessDate)}" />
          </div>
          <div class="proto-field">
            <label class="proto-label">DSR Number</label>
            <input class="proto-input" data-field="dsrNumber" value="${escapeAttr(draft.dsrNumber)}" />
          </div>
          <div class="proto-field">
            <label class="proto-label">Station</label>
            ${renderSelect(Object.keys(STATIONS), draft.station, "station")}
          </div>
          <div class="proto-field">
            <label class="proto-label">Shift</label>
            ${renderSelect(SHIFT_OPTIONS, draft.shift, "shift")}
          </div>
          <div class="proto-field">
            <label class="proto-label">Cashier Name</label>
            ${renderSelect(CASHIERS, draft.cashier, "cashier")}
          </div>
          ${attendantFields}
          ${
            draft.attendantSlots < 4
              ? `<div class="proto-field"><label class="proto-label">More Attendants</label><button class="proto-outline-button" data-action="add-attendant">+ Add A Pump Attendant</button><div class="proto-help">Starts with Pump Attendant 1 and 2, then adds more only when needed.</div></div>`
              : ""
          }
          ${otherShiftFields}
          ${renderPriceField("Diesel Master Price", "Diesel Master", draft)}
          ${renderPriceField("AccelRate Price", "AccelRate", draft)}
          ${renderPriceField("JXPremium Price", "JXPremium", draft)}
        </div>
      </div>
    </section>
  `;
}

function renderPriceField(label, product, draft) {
  return `
    <div class="proto-field">
      <label class="proto-label">${label}</label>
      <input
        class="proto-input"
        data-price-product="${product}"
        value="${escapeAttr(draft.prices[product] || "")}"
        placeholder="0.00"
      />
    </div>
  `;
}

function renderPumpReadingsSection(draft) {
  const station = STATIONS[draft.station];
  const body = station.pumps
    .map((pump) => {
      const rows = pump.products
        .map((product) => {
          const key = `${pump.pumpNumber}-${product}`;
          const reading = draft.pumpReadings[key] || {};
          const values = readingValues(reading);
          const cashSales = values.totalizerLiters * getUnitPrice(draft, product);

          return `
            <tr>
              <td class="product-cell">${escapeHtml(product)}</td>
              <td>${renderReadingInput(key, "endingTotalizer", reading.endingTotalizer)}</td>
              <td>${renderReadingInput(key, "beginningTotalizer", reading.beginningTotalizer)}</td>
              <td>${renderReadingInput(key, "calibration", reading.calibration)}</td>
              <td><input class="proto-input" readonly value="${toMoney(values.totalizerLiters)}" /></td>
              <td><input class="proto-input" readonly value="${toMoney(cashSales)}" /></td>
              <td>${renderReadingInput(key, "endingMechanical", reading.endingMechanical)}</td>
              <td>${renderReadingInput(key, "beginningMechanical", reading.beginningMechanical)}</td>
              <td><input class="proto-input" readonly value="${toMoney(values.mechanicalLiters)}" /></td>
            </tr>
          `;
        })
        .join("");

      const taf = getPumpTAF(draft, pump);

      return `
        <tr class="group-row">
          <td colspan="9">Pump ${pump.pumpNumber}</td>
        </tr>
        ${rows}
        <tr class="total-row">
          <td>TAF</td>
          <td colspan="3"></td>
          <td><input class="proto-input" readonly value="${toMoney(taf.totalizerLiters)}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(taf.cashSales)}" /></td>
          <td colspan="2"></td>
          <td><input class="proto-input" readonly value="${toMoney(taf.mechanicalLiters)}" /></td>
        </tr>
      `;
    })
    .join("");

  return `
    <section class="proto-panel">
      <div class="proto-panel-head">
        <div>
          <h3>Pump Readings</h3>
          <p>
            Station-specific pumps now appear automatically. Product order follows the Excel sample arrangement per station.
          </p>
        </div>
        <div class="proto-chip-row">
          <div class="proto-chip">${station.pumps.length} pumps shown</div>
        </div>
      </div>
      <div class="proto-panel-body">
        <div class="proto-table-wrap">
          <table class="proto-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Ending Totalizer</th>
                <th>Beginning Totalizer</th>
                <th>Calibration</th>
                <th>Totalizer Liters Sold</th>
                <th>Cash Sales</th>
                <th>Ending Mechanical</th>
                <th>Beginning Mechanical</th>
                <th>Mechanical Liters Sold</th>
              </tr>
            </thead>
            <tbody>${body}</tbody>
          </table>
        </div>
        <div class="proto-inline-note">
          Locked formula fields: Totalizer Liters Sold, Cash Sales, and Mechanical Liters Sold.
        </div>
      </div>
    </section>
  `;
}

function renderReadingInput(key, field, value) {
  return `<input class="proto-input" data-reading-key="${key}" data-reading-field="${field}" value="${escapeAttr(value || "")}" />`;
}

function renderTankSoundingSection(draft) {
  const rows = PRODUCT_ROWS.map((product) => getTankRow(draft, product));
  const total = rows.reduce(
    (sum, row) => ({
      totalizerLitersSold: sum.totalizerLitersSold + row.totalizerLitersSold,
      mechanicalLitersSold: sum.mechanicalLitersSold + row.mechanicalLitersSold,
      calibration: sum.calibration + row.calibration,
      openingDipstick: sum.openingDipstick + row.openingDipstick,
      closingDipstick: sum.closingDipstick + row.closingDipstick,
      deliveries: sum.deliveries + row.deliveries,
      totalDipstick: sum.totalDipstick + row.totalDipstick,
      variance: sum.variance + row.variance,
    }),
    {
      totalizerLitersSold: 0,
      mechanicalLitersSold: 0,
      calibration: 0,
      openingDipstick: 0,
      closingDipstick: 0,
      deliveries: 0,
      totalDipstick: 0,
      variance: 0,
    },
  );

  const body = rows
    .map(
      (row) => `
        <tr>
          <td class="product-cell">${row.product}</td>
          <td><input class="proto-input" readonly value="${toMoney(row.totalizerLitersSold)}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(row.mechanicalLitersSold)}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(row.calibration)}" /></td>
          <td><input class="proto-input" data-tank-product="${row.product}" data-tank-field="openingDipstick" value="${escapeAttr(draft.tankSounding[row.product].openingDipstick || "")}" /></td>
          <td><input class="proto-input" data-tank-product="${row.product}" data-tank-field="closingDipstick" value="${escapeAttr(draft.tankSounding[row.product].closingDipstick || "")}" /></td>
          <td><input class="proto-input" data-tank-product="${row.product}" data-tank-field="deliveries" value="${escapeAttr(draft.tankSounding[row.product].deliveries || "")}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(row.totalDipstick)}" /></td>
          <td><input class="proto-input" readonly value="${toMoney(row.variance)}" /></td>
        </tr>
      `,
    )
    .join("");

  return `
    <section class="proto-panel">
      <div class="proto-panel-head">
        <div>
          <h3>Tank Sounding</h3>
          <p>
            Remarks field removed. The arrangement now follows your requested order and all formula cells are locked.
          </p>
        </div>
      </div>
      <div class="proto-panel-body">
        <div class="proto-table-wrap">
          <table class="proto-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Totalizer Liters Sold</th>
                <th>Mechanical Liters Sold</th>
                <th>Calibration</th>
                <th>Opening Dipstick</th>
                <th>Closing Dipstick</th>
                <th>Deliveries</th>
                <th>Total Dipstick</th>
                <th>Variance</th>
              </tr>
            </thead>
            <tbody>
              ${body}
              <tr class="total-row">
                <td>Total</td>
                <td><input class="proto-input" readonly value="${toMoney(total.totalizerLitersSold)}" /></td>
                <td><input class="proto-input" readonly value="${toMoney(total.mechanicalLitersSold)}" /></td>
                <td><input class="proto-input" readonly value="${toMoney(total.calibration)}" /></td>
                <td><input class="proto-input" readonly value="${toMoney(total.openingDipstick)}" /></td>
                <td><input class="proto-input" readonly value="${toMoney(total.closingDipstick)}" /></td>
                <td><input class="proto-input" readonly value="${toMoney(total.deliveries)}" /></td>
                <td><input class="proto-input" readonly value="${toMoney(total.totalDipstick)}" /></td>
                <td><input class="proto-input" readonly value="${toMoney(total.variance)}" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderChargeSalesSection(draft) {
  return renderTransactionTable({
    draft,
    title: "Charge Sales",
    section: "chargeSales",
    intro:
      "Arrangement updated to Customer | Invoice # | Pump # | Vehicle Type | Plate # | Product | Unit Price | Discount | Discounted Price | Volume | Total | Employee Name.",
    rows: draft.chargeSales,
    includeCustomer: true,
    includeVehicle: true,
    includeEmployee: true,
    transactionTypes: null,
  });
}

function renderTerminalSalesSection(draft) {
  return renderTransactionTable({
    draft,
    title: "Terminal Sales",
    section: "terminalSales",
    intro:
      "Arrangement updated with Product, Unit Price, Discount, Discounted Price, Volume, and Total after the reference number.",
    rows: draft.terminalSales,
    includeCustomer: false,
    includeVehicle: false,
    includeEmployee: false,
    transactionTypes: ["Debit Card", "Credit Card", "QRPH"],
  });
}

function renderEWalletSalesSection(draft) {
  return renderTransactionTable({
    draft,
    title: "E-Wallet Sales",
    section: "ewalletSales",
    intro:
      "Arrangement updated with Product, Unit Price, Discount, Discounted Price, Volume, and Total after the reference number.",
    rows: draft.ewalletSales,
    includeCustomer: false,
    includeVehicle: false,
    includeEmployee: false,
    transactionTypes: ["GCash", "PayMaya"],
  });
}

function renderTransactionTable(config) {
  const { draft, title, section, intro, rows, includeCustomer, includeVehicle, includeEmployee, transactionTypes } =
    config;

  const headColumns = [
    includeCustomer ? "<th>Customer</th>" : "",
    "<th>Invoice #</th>",
    "<th>Pump #</th>",
    transactionTypes ? "<th>Transaction Type</th>" : "",
    "<th>Reference #</th>",
    includeVehicle ? "<th>Vehicle Type</th><th>Plate #</th>" : "",
    "<th>Product</th>",
    "<th>Unit Price</th>",
    "<th>Discount</th>",
    "<th>Discounted Price</th>",
    "<th>Volume</th>",
    "<th>Total</th>",
    includeEmployee ? "<th>Employee Name</th>" : "",
  ]
    .join("");

  const body = rows
    .map((row, index) => {
      const unitPrice = getUnitPrice(draft, row.product);
      const discountedPrice = unitPrice - toNumber(row.discount);
      const total = discountedPrice * toNumber(row.volume);

      return `
        <tr>
          ${
            includeCustomer
              ? `<td>${renderRowSelect(CUSTOMERS, row.customer, section, index, "customer", "Select customer")}</td>`
              : ""
          }
          <td>${renderRowInput(section, index, "invoice", row.invoice)}</td>
          <td>${renderRowInput(section, index, "pump", row.pump)}</td>
          ${
            transactionTypes
              ? `<td>${renderRowSelect(transactionTypes, row.transactionType, section, index, "transactionType", "Select type")}</td>`
              : ""
          }
          <td>${renderRowInput(section, index, "reference", row.reference)}</td>
          ${
            includeVehicle
              ? `<td>${renderRowInput(section, index, "vehicleType", row.vehicleType)}</td><td>${renderRowInput(section, index, "plate", row.plate)}</td>`
              : ""
          }
          <td>${renderRowSelect(PRODUCT_ROWS, row.product, section, index, "product", "Select product")}</td>
          <td><input class="proto-input" readonly value="${toMoney(unitPrice)}" /></td>
          <td>${renderRowInput(section, index, "discount", row.discount)}</td>
          <td><input class="proto-input" readonly value="${toMoney(discountedPrice)}" /></td>
          <td>${renderRowInput(section, index, "volume", row.volume)}</td>
          <td><input class="proto-input" readonly value="${toMoney(total)}" /></td>
          ${
            includeEmployee
              ? `<td>${renderRowSelect(STAFF_DIRECTORY, row.employeeName, section, index, "employeeName", "Select employee")}</td>`
              : ""
          }
        </tr>
      `;
    })
    .join("");

  return `
    <section class="proto-panel">
      <div class="proto-panel-head">
        <div>
          <h3>${title}</h3>
          <p>${intro}</p>
        </div>
        <button class="proto-outline-button" data-action="add-row" data-section="${section}">+ Add Row</button>
      </div>
      <div class="proto-panel-body">
        <div class="proto-table-wrap">
          <table class="proto-table wide">
            <thead><tr>${headColumns}</tr></thead>
            <tbody>${body}</tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderRowInput(section, index, field, value) {
  return `<input class="proto-input" data-row-section="${section}" data-row-index="${index}" data-row-field="${field}" value="${escapeAttr(value || "")}" />`;
}

function renderRowSelect(options, value, section, index, field, placeholder) {
  const optionHtml = [`<option value="">${placeholder}</option>`]
    .concat(
      options.map((option) => `<option value="${escapeAttr(option)}" ${option === value ? "selected" : ""}>${escapeHtml(option)}</option>`),
    )
    .join("");
  return `<select class="proto-select" data-row-section="${section}" data-row-index="${index}" data-row-field="${field}">${optionHtml}</select>`;
}

function renderCashSections(draft) {
  const summary = getSalesSummary(draft);
  return `
    <div class="proto-two-col">
      <section class="proto-panel">
        <div class="proto-panel-head">
          <div>
            <h3>Cash Sales Withdrawals and Cash Discounts</h3>
            <p>Following the lower workbook sections more closely: withdrawals, initial fund received, and cash drops.</p>
          </div>
        </div>
        <div class="proto-panel-body">
          <div class="proto-table-wrap">
            <table class="proto-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Particulars</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                ${draft.cashWithdrawals
                  .map(
                    (row, index) => `
                    <tr>
                      <td><input class="proto-input" data-withdrawal-index="${index}" data-withdrawal-field="name" value="${escapeAttr(row.name)}" /></td>
                      <td><input class="proto-input" data-withdrawal-index="${index}" data-withdrawal-field="particulars" value="${escapeAttr(row.particulars)}" /></td>
                      <td><input class="proto-input" data-withdrawal-index="${index}" data-withdrawal-field="amount" value="${escapeAttr(row.amount)}" /></td>
                    </tr>
                  `,
                  )
                  .join("")}
              </tbody>
            </table>
          </div>

          <div class="proto-form-grid" style="margin-top: 14px;">
            <div class="proto-field">
              <label class="proto-label">Initial Fund Received</label>
              <input class="proto-input" data-field="initialFundReceived" value="${escapeAttr(draft.initialFundReceived || "")}" />
            </div>
            <div class="proto-field">
              <label class="proto-label">Cash Discounts</label>
              <input class="proto-input" data-field="cashDiscounts" value="${escapeAttr(draft.cashDiscounts || "")}" />
            </div>
          </div>

          <div class="proto-panel-head" style="padding-left:0; padding-right:0; margin-top: 14px; border-bottom:none; background:none;">
            <div>
              <h3>Cash Drops</h3>
              <p>Default is 5 drops. Added rows continue as Drop 6, Drop 7, and so on.</p>
            </div>
            <button class="proto-outline-button" data-action="add-drop">+ Add Row</button>
          </div>
          <div class="proto-table-wrap">
            <table class="proto-table">
              <thead>
                <tr>
                  <th>Label</th>
                  <th>Amount</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                ${draft.cashPullOuts
                  .map(
                    (row, index) => `
                    <tr>
                      <td>${escapeHtml(row.label)}</td>
                      <td><input class="proto-input" data-drop-index="${index}" data-drop-field="amount" value="${escapeAttr(row.amount)}" /></td>
                      <td><input class="proto-input" data-drop-index="${index}" data-drop-field="time" value="${escapeAttr(row.time)}" /></td>
                    </tr>
                  `,
                  )
                  .join("")}
                <tr class="total-row">
                  <td>Cash PullOuts</td>
                  <td><input class="proto-input" readonly value="${toMoney(summary.cashPullOuts)}" /></td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section class="proto-panel">
        <div class="proto-panel-head">
          <div>
            <h3>Sales Summary</h3>
            <p>Formula fields are locked and automatically copy totals from the pump and transaction sections.</p>
          </div>
        </div>
        <div class="proto-panel-body">
          <div class="proto-summary-grid">
            ${renderSummaryCard("Fuel Sales", summary.fuelSales)}
            ${renderSummaryCard("Charge Sales", summary.chargeSales)}
            ${renderSummaryCard("Terminal Sales", summary.terminalSales)}
            ${renderSummaryCard("E-wallet Sales", summary.ewalletSales)}
            ${renderSummaryCard("Cash Sales", summary.cashSales)}
            ${renderSummaryCard("Cash Withdrawals", summary.cashWithdrawals)}
            ${renderSummaryCard("Cash PullOuts", summary.cashPullOuts)}
            ${renderSummaryCard("Cash Tendered", summary.cashTendered)}
            ${renderSummaryCard("(Short) / Over", summary.shortOver)}
          </div>
          <div class="proto-inline-note" style="margin-top:14px;">
            Cash Tendered formula used in this preview: Cash PullOuts + Cash Withdrawals.
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderSummaryCard(label, value) {
  return `
    <div class="proto-summary-card">
      <strong>${label}</strong>
      <span>${toMoney(value)}</span>
    </div>
  `;
}

function renderSelect(options, value, fieldName) {
  const html = options
    .map(
      (option) =>
        `<option value="${escapeAttr(option)}" ${option === value ? "selected" : ""}>${escapeHtml(option)}</option>`,
    )
    .join("");
  return `<select class="proto-select" data-field="${fieldName}">${html}</select>`;
}

function attachEvents() {
  document.querySelectorAll("[data-action='view-dashboard']").forEach((button) =>
    button.addEventListener("click", () => setView("dashboard")),
  );
  document.querySelectorAll("[data-action='view-dsr']").forEach((button) =>
    button.addEventListener("click", () => setView("dsr")),
  );
  document.querySelectorAll("[data-action='new-draft']").forEach((button) =>
    button.addEventListener("click", addDraft),
  );
  document.querySelectorAll("[data-action='select-draft']").forEach((button) =>
    button.addEventListener("click", () => selectDraft(button.dataset.draftId)),
  );
  document.querySelectorAll("[data-action='add-attendant']").forEach((button) =>
    button.addEventListener("click", addAttendantSlot),
  );
  document.querySelectorAll("[data-action='add-drop']").forEach((button) =>
    button.addEventListener("click", addDropRow),
  );
  document.querySelectorAll("[data-action='add-row']").forEach((button) =>
    button.addEventListener("click", () => addTransactionRow(button.dataset.section)),
  );

  document.querySelectorAll("[data-field]").forEach((element) => {
    element.addEventListener("input", () => handleFieldChange(element.dataset.field, element.value));
    element.addEventListener("change", () => handleFieldChange(element.dataset.field, element.value));
  });

  document.querySelectorAll("[data-price-product]").forEach((element) => {
    element.addEventListener("input", () => {
      const product = element.dataset.priceProduct;
      updateCurrentDraft((draft) => {
        draft.prices[product] = element.value;
        return draft;
      });
    });
  });

  document.querySelectorAll("[data-reading-key]").forEach((element) => {
    element.addEventListener("input", () => {
      const key = element.dataset.readingKey;
      const field = element.dataset.readingField;
      updateCurrentDraft((draft) => {
        draft.pumpReadings[key] = {
          ...(draft.pumpReadings[key] || {}),
          [field]: element.value,
        };
        return draft;
      });
    });
  });

  document.querySelectorAll("[data-tank-product]").forEach((element) => {
    element.addEventListener("input", () => {
      const product = element.dataset.tankProduct;
      const field = element.dataset.tankField;
      updateCurrentDraft((draft) => {
        draft.tankSounding[product] = {
          ...(draft.tankSounding[product] || {}),
          [field]: element.value,
        };
        return draft;
      });
    });
  });

  document.querySelectorAll("[data-row-section]").forEach((element) => {
    const handler = () => {
      const section = element.dataset.rowSection;
      const index = Number(element.dataset.rowIndex);
      const field = element.dataset.rowField;
      updateCurrentDraft((draft) => {
        draft[section][index] = {
          ...draft[section][index],
          [field]: element.value,
        };
        return draft;
      });
    };
    element.addEventListener("input", handler);
    element.addEventListener("change", handler);
  });

  document.querySelectorAll("[data-withdrawal-index]").forEach((element) => {
    element.addEventListener("input", () => {
      const index = Number(element.dataset.withdrawalIndex);
      const field = element.dataset.withdrawalField;
      updateCurrentDraft((draft) => {
        draft.cashWithdrawals[index] = {
          ...draft.cashWithdrawals[index],
          [field]: element.value,
        };
        return draft;
      });
    });
  });

  document.querySelectorAll("[data-drop-index]").forEach((element) => {
    element.addEventListener("input", () => {
      const index = Number(element.dataset.dropIndex);
      const field = element.dataset.dropField;
      updateCurrentDraft((draft) => {
        draft.cashPullOuts[index] = {
          ...draft.cashPullOuts[index],
          [field]: element.value,
        };
        return draft;
      });
    });
  });
}

function handleFieldChange(field, value) {
  if (field === "station") {
    changeStation(value);
    return;
  }

  if (field.startsWith("attendant-")) {
    const index = Number(field.split("-")[1]);
    updateCurrentDraft((draft) => {
      draft.attendants[index] = value;
      return draft;
    });
    return;
  }

  updateCurrentDraft((draft) => {
    draft[field] = value;
    return draft;
  });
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
