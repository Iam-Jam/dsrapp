import { STATION_TEMPLATES, FUEL_PRODUCTS } from "./stationConfig";

/* ChatGPT note: This file belongs to DSR draft creation.
   Edit this file if you want to change the default blank structure of a new DSR.
*/

export function createTransactionRows(count, includeEmployee = false) {
  return Array.from({ length: count }, () => ({
    customer: "",
    invoice: "",
    pump: "",
    vehicleType: "",
    plate: "",
    product: "",
    transactionType: "",
    reference: "",
    discount: "",
    volume: "",
    total: "",
    employeeName: includeEmployee ? "" : undefined,
  }));
}

function nextDsrNumber() {
  const key = "jsfuel-dsr-series-v1";
  const current = Number.parseInt(localStorage.getItem(key) || "0", 10) || 0;
  const next = current + 1;
  localStorage.setItem(key, String(next));
  return `DSR-${String(next).padStart(6, "0")}`;
}

export function createPumpReadings(stationName) {
  const readings = {};
  STATION_TEMPLATES[stationName].pumps.forEach((pump) => {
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

export function createTankSounding() {
  return FUEL_PRODUCTS.reduce((acc, product) => {
    acc[product] = {
      openingDipstick: "",
      closingDipstick: "",
      deliveries: "",
    };
    return acc;
  }, {});
}

export function createNewDraft(stationName = "Jetti Masterson") {
  const now = new Date();
  return {
    id: `dsr-${now.getTime()}-${Math.floor(Math.random() * 9999)}`,
    status: "draft",
    title: `${stationName} - ${now.toISOString().slice(0, 10)}`,
    businessDate: now.toISOString().slice(0, 10),
    dsrNumber: nextDsrNumber(),
    station: stationName,
    shift: "PM (2 PM - 10 PM)",
    customShiftName: "",
    customShiftStart: "",
    customShiftEnd: "",
    cashier: "",
    attendants: ["Not Applicable", "Not Applicable", "Not Applicable", "Not Applicable"],
    attendantSlots: 2,
    prices: {
      "Diesel Master": "",
      AccelRate: "",
      JXPremium: "",
    },
    pumpReadings: createPumpReadings(stationName),
    tankSounding: createTankSounding(),
    chargeSales: createTransactionRows(15, true),
    terminalSales: createTransactionRows(15, false),
    ewalletSales: createTransactionRows(15, false),
    cashWithdrawals: Array.from({ length: 5 }, () => ({
      name: "",
      particulars: "",
      amount: "",
    })),
    cashPullOuts: Array.from({ length: 5 }, (_, index) => ({
      label: `Drop ${index + 1}`,
      amount: "",
      time: "",
    })),
    initialFundReceived: "",
    initialFundLedger: Array.from({ length: 4 }, () => ({
      particulars: "",
      credit: "",
      debit: "",
    })),
    cashierReading: {
      cashPullOut: "",
      cashCollected: "",
      remarks: "",
    },
    updatedAt: now.toISOString(),
  };
}
