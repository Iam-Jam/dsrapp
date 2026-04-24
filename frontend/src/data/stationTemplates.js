/* ChatGPT note: This file belongs to the station setup area.
   Edit this file when pumps, products, tanks, or capacities change per station.
*/

export const stationTemplates = {
  "Jetti Masterson": {
    deadstockLiters: 1000,
    lowInventoryAlertLiters: 2500,
    tanks: [
      { product: "Diesel Master", capacityLiters: 16000 },
      { product: "AccelRate", capacityLiters: 16000 },
      { product: "JXPremium", capacityLiters: 16000 },
    ],
    pumps: [
      { pumpNumber: 1, products: ["JXPremium", "AccelRate", "Diesel Master"] },
      { pumpNumber: 2, products: ["Diesel Master", "AccelRate", "JXPremium"] },
      { pumpNumber: 3, products: ["JXPremium", "AccelRate", "Diesel Master"] },
      { pumpNumber: 4, products: ["Diesel Master", "AccelRate", "JXPremium"] },
    ],
  },
  "Jetti Carmen": {
    deadstockLiters: 1000,
    lowInventoryAlertLiters: 2500,
    tanks: [
      { product: "Diesel Master", capacityLiters: 24000 },
      { product: "AccelRate", capacityLiters: 24000 },
      { product: "JXPremium", capacityLiters: 24000 },
    ],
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
    deadstockLiters: 1000,
    lowInventoryAlertLiters: 2500,
    tanks: [
      { product: "Diesel Master", capacityLiters: 24000 },
      { product: "AccelRate", capacityLiters: 24000 },
      { product: "JXPremium", capacityLiters: 24000 },
    ],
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
