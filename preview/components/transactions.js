function buildRows(rows, columns) {
  return rows
    .map((row) => {
      const cells = columns.map((column) => `<td>${row[column] || ""}</td>`).join("");
      return `<tr>${cells}</tr>`;
    })
    .join("");
}

export function renderTransactions(data) {
  const chargeRows = buildRows(data.chargeSales, [
    "date",
    "customer",
    "invoice",
    "pump",
    "vehicleType",
    "plate",
    "product",
    "unitPrice",
    "discount",
    "volume",
    "total",
    "employee",
  ]);

  const terminalRows = buildRows(data.terminalSales, [
    "invoice",
    "pump",
    "type",
    "reference",
    "volume",
    "total",
  ]);

  const ewalletRows = buildRows(data.eWalletSales, [
    "invoice",
    "pump",
    "type",
    "reference",
    "volume",
    "total",
  ]);

  return `
    <div class="table-grid">
      <section class="table-card">
        <div class="table-header">
          <div>
            <h4>Charge Sales</h4>
            <div class="table-note">Default 15 rows, plus an Add Row action. Customer uses a dropdown for cleaner future filtering and Statement of Account generation.</div>
          </div>
          <div class="button-outline">+ Add Row</div>
        </div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Customer</th>
                <th>Invoice #</th>
                <th>Pump #</th>
                <th>Vehicle Type</th>
                <th>Plate / Particulars</th>
                <th>Product</th>
                <th>Unit Price</th>
                <th>Discount</th>
                <th>Volume</th>
                <th>Total</th>
                <th>Employee Name</th>
              </tr>
            </thead>
            <tbody>${chargeRows}</tbody>
          </table>
        </div>
      </section>

      <section class="table-card">
        <div class="table-header">
          <div>
            <h4>Terminal Sales</h4>
            <div class="table-note">Type of transaction will be a dropdown with Debit Card, Credit Card, and QRPH.</div>
          </div>
          <div class="button-outline">+ Add Row</div>
        </div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Pump #</th>
                <th>Type</th>
                <th>Reference #</th>
                <th>Volume</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>${terminalRows}</tbody>
          </table>
        </div>
      </section>

      <section class="table-card">
        <div class="table-header">
          <div>
            <h4>E-Wallet Sales</h4>
            <div class="table-note">Type of transaction will be a dropdown with GCash and PayMaya.</div>
          </div>
          <div class="button-outline">+ Add Row</div>
        </div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Pump #</th>
                <th>Type</th>
                <th>Reference #</th>
                <th>Volume</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>${ewalletRows}</tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}
