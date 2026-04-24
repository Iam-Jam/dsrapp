export function renderNavigation(data) {
  return `
    <aside class="sidebar">
      <div class="brand">
        <p class="nav-title">JS Fuel Operations</p>
        <h1>Daily Sales Report</h1>
        <p>Preview of the cashier-side tablet entry screen before we wire in the full React + PHP backend.</p>
      </div>

      <div class="nav-section">
        <div class="nav-title">Current Context</div>
        <div class="nav-list">
          <div class="nav-item active">
            <strong>${data.station}</strong>
            <div class="nav-meta">${data.shift}</div>
          </div>
          <div class="nav-item">
            <strong>${data.cashier}</strong>
            <div class="nav-meta">Cashier on duty</div>
          </div>
          <div class="nav-item">
            <strong>${data.businessDate}</strong>
            <div class="nav-meta">Business date locked when DSR opens</div>
          </div>
        </div>
      </div>

      <div class="nav-section">
        <div class="nav-title">Sections</div>
        <div class="nav-list">
          <div class="nav-item active"><strong>Header + Staff</strong><div class="nav-meta">Station, shift, prices, team</div></div>
          <div class="nav-item"><strong>Pump Readings</strong><div class="nav-meta">Totalizer and mechanical entries</div></div>
          <div class="nav-item"><strong>Tank Sounding</strong><div class="nav-meta">Dipstick, deliveries, variance</div></div>
          <div class="nav-item"><strong>Transactions</strong><div class="nav-meta">Charge, terminal, e-wallet</div></div>
          <div class="nav-item"><strong>Cash Summary</strong><div class="nav-meta">Drops, tendered, shortage or overage</div></div>
        </div>
      </div>

      <div class="nav-section">
        <div class="nav-title">Important Rules</div>
        <div class="help-text">
          Beginning totalizer, mechanical, and opening dipstick values are carried over from the previous shift, but remain editable.
        </div>
      </div>
    </aside>
  `;
}
