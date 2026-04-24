export function renderCashierInputNavigation() {
  return `
    <aside class="sidebar">
      <div class="brand">
        <p class="nav-title">JS Fuel Operations</p>
        <h1>Cashier Input Mode</h1>
        <p>This version shows how the cashier will actually enter data using blank fields, dropdowns, and add-row actions.</p>
      </div>

      <div class="nav-section">
        <div class="nav-title">Entry Flow</div>
        <div class="nav-list">
          <div class="nav-item active">
            <strong>1. Header Setup</strong>
            <div class="nav-meta">Station, shift, cashier, attendants</div>
          </div>
          <div class="nav-item">
            <strong>2. Pump Readings</strong>
            <div class="nav-meta">Most beginning values are prefilled</div>
          </div>
          <div class="nav-item">
            <strong>3. Tank Sounding</strong>
            <div class="nav-meta">Opening carries over, closing is entered</div>
          </div>
          <div class="nav-item">
            <strong>4. Transactions</strong>
            <div class="nav-meta">15 rows by default, then add more</div>
          </div>
          <div class="nav-item">
            <strong>5. Cash Summary</strong>
            <div class="nav-meta">Drops, tendered, final submit</div>
          </div>
        </div>
      </div>

      <div class="nav-section">
        <div class="nav-title">Carry-Over Rules</div>
        <div class="help-text">
          Beginning totalizer, beginning mechanical, and opening dipstick are pulled from the previous shift automatically, but cashiers can still edit them.
        </div>
      </div>
    </aside>
  `;
}
