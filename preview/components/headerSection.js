export function renderHeaderSection(data) {
  const attendantNames = data.attendants.join(", ");
  return `
    <section class="hero panel">
      <div class="hero-top">
        <div>
          <div class="chip">Preview Only</div>
          <h2>Cashier DSR Entry</h2>
          <p>
            This first preview focuses on the exact entry flow: station-aware header fields, carry-over readings,
            transaction logging, low tank alerts, and autosave messaging. We can adjust the layout once you react to this.
          </p>
        </div>
        <div>
          <div class="chip success">Autosave On</div>
          <div style="height: 8px"></div>
          <div class="chip">Saved ${data.actualSavedAt}</div>
        </div>
      </div>

      <div class="hero-actions">
        <div class="button">Save Draft</div>
        <div class="button-outline">Submit DSR</div>
        <div class="chip warning">Low Tank Alert: AccelRate</div>
      </div>
    </section>

    <section class="stats-grid">
      <div class="stat-card">
        <div class="stat-label">DSR Number</div>
        <div class="stat-value">${data.dsrNumber}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Station</div>
        <div class="stat-value">${data.station}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Business Date</div>
        <div class="stat-value">${data.businessDate}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Shift</div>
        <div class="stat-value">${data.shift}</div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-heading">
        <div>
          <h3>DSR Header Fields</h3>
          <div class="field-meta">This section will use dropdowns for station staff and preset shifts, with an Others option for custom times.</div>
        </div>
        <div class="chip">Tablet Friendly</div>
      </div>
      <div class="panel-grid">
        <div class="field-card">
          <div class="field-label">Cashier Name</div>
          <div class="field-value">${data.cashier}</div>
        </div>
        <div class="field-card wide">
          <div class="field-label">Pump Attendants</div>
          <div class="field-value">${attendantNames}</div>
        </div>
        <div class="field-card">
          <div class="field-label">Diesel Master Price</div>
          <div class="field-value">${data.fuelPrices.dieselMaster}</div>
        </div>
        <div class="field-card">
          <div class="field-label">JXPremium Price</div>
          <div class="field-value">${data.fuelPrices.jxPremium}</div>
        </div>
        <div class="field-card">
          <div class="field-label">AccelRate Price</div>
          <div class="field-value">${data.fuelPrices.accelRate}</div>
        </div>
        <div class="field-card">
          <div class="field-label">Carry-Over Totalizer</div>
          <div class="field-value">Prefilled</div>
          <div class="field-meta">${data.carryOver.totalizer}</div>
        </div>
        <div class="field-card">
          <div class="field-label">Carry-Over Mechanical</div>
          <div class="field-value">Prefilled</div>
          <div class="field-meta">${data.carryOver.mechanical}</div>
        </div>
        <div class="field-card">
          <div class="field-label">Carry-Over Dipstick</div>
          <div class="field-value">Prefilled</div>
          <div class="field-meta">${data.carryOver.dipstick}</div>
        </div>
      </div>
    </section>
  `;
}
