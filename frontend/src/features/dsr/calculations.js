import { FUEL_PRODUCTS, STATION_TEMPLATES } from "./stationConfig";

/* ChatGPT note: This file belongs to DSR formulas and locked computed fields.
   Edit formulas here if business rules change later.
*/

export function toNumber(value) {
  const number = Number.parseFloat(value);
  return Number.isFinite(number) ? number : 0;
}

export function toMoney(value) {
  return toNumber(value).toFixed(2);
}

export function getUnitPrice(draft, product) {
  return product ? toNumber(draft.prices[product]) : 0;
}

export function getReadingValues(reading) {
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

export function getPumpTaf(draft, pump) {
  return pump.products.reduce(
    (totals, product) => {
      const values = getReadingValues(draft.pumpReadings[`${pump.pumpNumber}-${product}`] || {});
      totals.totalizerLiters += values.totalizerLiters;
      totals.cashSales += values.totalizerLiters * getUnitPrice(draft, product);
      totals.mechanicalLiters += values.mechanicalLiters;
      return totals;
    },
    { totalizerLiters: 0, cashSales: 0, mechanicalLiters: 0 },
  );
}

export function getTankRows(draft) {
  return FUEL_PRODUCTS.map((product) => {
    const row = {
      product,
      totalizerLitersSold: 0,
      mechanicalLitersSold: 0,
      calibration: 0,
      openingDipstick: toNumber(draft.tankSounding[product]?.openingDipstick),
      closingDipstick: toNumber(draft.tankSounding[product]?.closingDipstick),
      deliveries: toNumber(draft.tankSounding[product]?.deliveries),
      totalDipstick: 0,
      variance: 0,
    };

    STATION_TEMPLATES[draft.station].pumps.forEach((pump) => {
      if (!pump.products.includes(product)) return;
      const values = getReadingValues(draft.pumpReadings[`${pump.pumpNumber}-${product}`] || {});
      row.totalizerLitersSold += values.totalizerLiters;
      row.mechanicalLitersSold += values.mechanicalLiters;
      row.calibration += values.calibration;
    });

    row.totalDipstick = row.openingDipstick - row.closingDipstick;
    row.variance = row.totalizerLitersSold - row.deliveries - row.totalDipstick;
    return row;
  });
}

export function getTankTotals(rows) {
  return rows.reduce(
    (totals, row) => {
      totals.totalizerLitersSold += row.totalizerLitersSold;
      totals.mechanicalLitersSold += row.mechanicalLitersSold;
      totals.calibration += row.calibration;
      totals.openingDipstick += row.openingDipstick;
      totals.closingDipstick += row.closingDipstick;
      totals.deliveries += row.deliveries;
      totals.totalDipstick += row.totalDipstick;
      totals.variance += row.variance;
      return totals;
    },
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
}

export function getTransactionTotal(draft, row) {
  const unitPrice = getUnitPrice(draft, row.product);
  const discountedPrice = unitPrice - toNumber(row.discount);
  const formulaTotal = discountedPrice * toNumber(row.volume);
  return {
    unitPrice,
    discountedPrice,
    formulaTotal,
    total: row.total !== "" && row.total !== undefined ? toNumber(row.total) : formulaTotal,
  };
}

export function getInitialFundRunningRows(draft) {
  let runningBalance = toNumber(draft.initialFundReceived);
  return draft.initialFundLedger.map((row) => {
    runningBalance += toNumber(row.credit) - toNumber(row.debit);
    return {
      ...row,
      balance: runningBalance,
    };
  });
}

export function getSalesSummary(draft) {
  let fuelSales = 0;
  STATION_TEMPLATES[draft.station].pumps.forEach((pump) => {
    fuelSales += getPumpTaf(draft, pump).cashSales;
  });

  const sumTransactionRows = (rows) =>
    rows.reduce((sum, row) => sum + getTransactionTotal(draft, row).total, 0);

  const chargeSales = sumTransactionRows(draft.chargeSales);
  const terminalSales = sumTransactionRows(draft.terminalSales);
  const ewalletSales = sumTransactionRows(draft.ewalletSales);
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
