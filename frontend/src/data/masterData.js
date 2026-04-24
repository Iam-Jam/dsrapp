/* ChatGPT note: This file belongs to the master lists area.
   Edit this file when you need to add or rename:
   - customers
   - cashiers
   - pump attendants
   - managers
   - admins
   - stations
   - products
   - shifts
*/

export const fuelProducts = ["Diesel Master", "AccelRate", "JXPremium"];

export const shiftOptions = [
  "AM (6 AM - 2 PM)",
  "PM (2 PM - 10 PM)",
  "GY1 (10 PM - 12 MN)",
  "GY2 (12 MN - 6 AM)",
  "AM 12 (6 AM - 6 PM)",
  "GY 12 (6 PM - 12 MN)",
  "Others",
];

export const stations = [
  "Jetti Masterson",
  "Jetti Carmen",
  "Jetti Eastbound",
];

export const customers = [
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

/* ChatGPT note: Staff is stored in one shared master list so the app stays scalable.
   A person can have more than one role in the future if needed.
*/
export const staffDirectory = [
  { name: "Christine Joan B. Badiang", roles: ["cashier"] },
  { name: "Brian Nil Casing Ampong", roles: ["cashier"] },
  { name: "Lloyd Vincent Jaraula Almencion", roles: ["cashier"] },
  { name: "Jomari Maxino Burnea", roles: ["cashier"] },
  { name: "Jammy Gasahan Asapon", roles: ["cashier"] },
  { name: "Michelle Delante Tin-ao", roles: ["cashier"] },
  { name: "Oddezza Angcod Babatido", roles: ["cashier"] },
  { name: "Lenny Jean Bacarro", roles: ["cashier"] },
  { name: "Karen Namolata Timbal", roles: ["cashier"] },
  { name: "Jelyn Pontillas Arenas", roles: ["cashier"] },
  { name: "Arwyn Reyes Caytuna", roles: ["pump_attendant"] },
  { name: "John Arnold Banaag Naparan", roles: ["pump_attendant"] },
  { name: "Mark Jayson M. Naraja", roles: ["pump_attendant"] },
  { name: "Junely Sabejon Osico", roles: ["pump_attendant"] },
  { name: "Chester John Apao Auditor", roles: ["pump_attendant"] },
  { name: "Cate Nicole Jamlan Jalagat", roles: ["pump_attendant"] },
  { name: "John Mark Caparida Villaver", roles: ["pump_attendant"] },
  { name: "Kenth Harwin Villarojo Yap", roles: ["pump_attendant"] },
  { name: "Dino Jerson M. Coyme Jr.", roles: ["pump_attendant"] },
  { name: "Honey Jean Onggaye", roles: ["pump_attendant"] },
  { name: "Christine Mae D. Acebedo", roles: ["pump_attendant"] },
  { name: "Jerson R. Dacup", roles: ["pump_attendant"] },
  { name: "Alvin F. Sabanal", roles: ["pump_attendant"] },
  { name: "Novefren R. Deasis", roles: ["pump_attendant"] },
  { name: "Christee Yamba Cacao", roles: ["pump_attendant"] },
  { name: "Lawrence Doctor Gabutan", roles: ["pump_attendant"] },
  { name: "Nikko Solo F. Brazil", roles: ["pump_attendant"] },
  { name: "Jefferson L. Logronio", roles: ["pump_attendant"] },
  { name: "Raul John Buray Olinan", roles: ["pump_attendant"] },
  { name: "Jean Abegail Abontilla", roles: ["pump_attendant"] },
  { name: "Jiffrel D. Armenton", roles: ["pump_attendant"] },
  { name: "Richard E. Mediana Jr.", roles: ["pump_attendant"] },
  { name: "Albert E. Pahuyo", roles: ["pump_attendant"] },
  { name: "Anthonnette Joy B. Uyao", roles: ["manager"] },
  { name: "Kyle Marie Palmere Malaya", roles: ["manager"] },
  { name: "Gen", roles: ["manager"] },
  { name: "Jammie", roles: ["admin"] },
  { name: "JP", roles: ["admin"] },
  { name: "Sheryl", roles: ["admin"] },
];

export const cashiers = staffDirectory
  .filter((person) => person.roles.includes("cashier"))
  .map((person) => person.name);

export const pumpAttendants = staffDirectory
  .filter((person) => person.roles.includes("pump_attendant"))
  .map((person) => person.name);

export const managers = staffDirectory
  .filter((person) => person.roles.includes("manager"))
  .map((person) => person.name);

export const admins = staffDirectory
  .filter((person) => person.roles.includes("admin"))
  .map((person) => person.name);
