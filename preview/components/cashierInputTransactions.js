export function renderCashierInputTransactions() {
  return `
    <div class="table-grid">
      <section class="table-card">
        <div class="table-header">
          <div>
            <h4>Charge Sales Entry</h4>
            <div class="table-note">Default 15 blank lines. Customer is a dropdown for clean filtering and future Statement of Account generation.</div>
          </div>
          <div class="inline-actions">
            <div class="ghost-button">+ Add Row</div>
            <div class="chip">15 default rows</div>
          </div>
        </div>
        <div class="table-scroll">
          <table class="input-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Invoice #</th>
                <th>Pump #</th>
                <th>Vehicle Type</th>
                <th>Plate #</th>
                <th>Product</th>
                <th>Unit Price</th>
                <th>Discount</th>
                <th>Volume</th>
                <th>Total</th>
                <th>Employee Name</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><select><option>Choose customer</option><option>JS FUEL DISTRIBUTORS CORP</option><option>UC1 CORPORATION</option></select></td>
                <td><input placeholder="Invoice no." /></td>
                <td><input placeholder="Pump #" /></td>
                <td><input placeholder="Vehicle type" /></td>
                <td><input placeholder="Plate no." /></td>
                <td><select><option>Product</option><option>Diesel Master</option><option>JXPremium</option><option>AccelRate</option></select></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="If JS Fuel" /></td>
              </tr>
              <tr>
                <td><select><option>Choose customer</option><option>GETCORP</option><option>PARASAT CABLE TV INC</option></select></td>
                <td><input placeholder="Invoice no." /></td>
                <td><input placeholder="Pump #" /></td>
                <td><input placeholder="Vehicle type" /></td>
                <td><input placeholder="Plate no." /></td>
                <td><select><option>Product</option><option>Diesel Master</option><option>JXPremium</option><option>AccelRate</option></select></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="If JS Fuel" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="table-card">
        <div class="table-header">
          <div>
            <h4>Terminal Sales Entry</h4>
            <div class="table-note">Type uses a dropdown with Debit Card, Credit Card, and QRPH.</div>
          </div>
          <div class="ghost-button">+ Add Row</div>
        </div>
        <div class="table-scroll">
          <table class="input-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Pump #</th>
                <th>Transaction Type</th>
                <th>Reference #</th>
                <th>Volume</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><input placeholder="Invoice no." /></td>
                <td><input placeholder="Pump #" /></td>
                <td><select><option>Debit Card</option><option>Credit Card</option><option>QRPH</option></select></td>
                <td><input placeholder="Reference no." /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
              </tr>
              <tr>
                <td><input placeholder="Invoice no." /></td>
                <td><input placeholder="Pump #" /></td>
                <td><select><option>Credit Card</option><option>Debit Card</option><option>QRPH</option></select></td>
                <td><input placeholder="Reference no." /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section class="table-card">
        <div class="table-header">
          <div>
            <h4>E-Wallet Sales Entry</h4>
            <div class="table-note">Type uses a dropdown with GCash and PayMaya.</div>
          </div>
          <div class="ghost-button">+ Add Row</div>
        </div>
        <div class="table-scroll">
          <table class="input-table">
            <thead>
              <tr>
                <th>Invoice #</th>
                <th>Pump #</th>
                <th>Transaction Type</th>
                <th>Reference #</th>
                <th>Volume</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><input placeholder="Invoice no." /></td>
                <td><input placeholder="Pump #" /></td>
                <td><select><option>GCash</option><option>PayMaya</option></select></td>
                <td><input placeholder="Reference no." /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
              </tr>
              <tr>
                <td><input placeholder="Invoice no." /></td>
                <td><input placeholder="Pump #" /></td>
                <td><select><option>PayMaya</option><option>GCash</option></select></td>
                <td><input placeholder="Reference no." /></td>
                <td><input placeholder="0.00" /></td>
                <td><input placeholder="0.00" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;
}
