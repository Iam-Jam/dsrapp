# Project Notes

## Main direction

This app is being built in 2 big parts:

1. `frontend/`
   Cashier, manager, admin, and auditor screens
2. `backend/`
   PHP API, MySQL database, validation, audit logs, and exports

## Important data design decisions

- One shared database for all stations
- Every DSR tagged by:
  - station
  - business date
  - shift
  - cashier
- No hard delete in the database
- Cashier can edit draft entries
- After submit, cashier cannot edit unless unlocked by manager/admin
- Beginning totalizer, beginning mechanical, and opening dipstick carry over from previous shift, but stay editable

## Master data

To keep monitoring scalable, staff is modeled as a shared master list.

That means:

- all cashiers are stored in one master staff list
- all pump attendants are stored in one master staff list
- a person can have one or more roles

This makes it easier later if:

- a cashier becomes a manager
- a staff member works in different stations
- a person is assigned multiple responsibilities

## File map

- `frontend/src/data/masterData.js`
  Master lists for customers, staff, roles, products, shifts, and stations
- `frontend/src/data/stationTemplates.js`
  Pump and tank setup per station
- `frontend/src/components/dsr/`
  DSR sections such as tank sounding, charge sales, terminal sales, e-wallets, and cash summary
- `backend/database/schema.sql`
  Database tables
- `backend/src/`
  PHP code for auth, DSR saving, reports, and audit logs

