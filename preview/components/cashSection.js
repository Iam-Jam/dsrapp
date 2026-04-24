export function renderCashSection(data) {
  const cash = data.cashSummary;
  const logs = data.activityLog
    .map((entry) => `<div class="log-item"><strong>Workflow Note</strong>${entry}</div>`)
    .join("");

  return `
    <div class="two-col">
      <section class="panel">
        <div class="panel-heading">
          <div>
            <h3>Cash Summary</h3>
            <div class="field-meta">This mirrors the lower section of your sheets: fund received, drops, cash held, and shortage or overage.</div>
          </div>
          <div class="chip">Computed Totals</div>
        </div>
        <div class="mini-grid">
          <div class="field-card"><div class="field-label">Initial Fund</div><div class="field-value">${cash.initialFund}</div></div>
          <div class="field-card"><div class="field-label">Amount per Drop</div><div class="field-value">${cash.amountPerDrop}</div></div>
          <div class="field-card"><div class="field-label">Total Drops</div><div class="field-value">${cash.totalDrops}</div></div>
          <div class="field-card"><div class="field-label">Cash Held</div><div class="field-value">${cash.cashHeld}</div></div>
          <div class="field-card"><div class="field-label">Fuel Sales</div><div class="field-value">${cash.fuelSales}</div></div>
          <div class="field-card"><div class="field-label">Charge Sales</div><div class="field-value">${cash.chargeSales}</div></div>
          <div class="field-card"><div class="field-label">Terminal Sales</div><div class="field-value">${cash.terminalSales}</div></div>
          <div class="field-card"><div class="field-label">E-Wallet Sales</div><div class="field-value">${cash.ewalletSales}</div></div>
          <div class="field-card"><div class="field-label">Cash Sales</div><div class="field-value">${cash.cashSales}</div></div>
          <div class="field-card"><div class="field-label">Cash Tendered</div><div class="field-value">${cash.cashTendered}</div></div>
          <div class="field-card wide"><div class="field-label">Short / Over</div><div class="field-value success-text">${cash.shortOver}</div></div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-heading">
          <div>
            <h3>What This Preview Proves</h3>
            <div class="field-meta">This is the direction of the real app, not just a sketch.</div>
          </div>
        </div>
        <div class="log-list">${logs}</div>
        <div class="footer-note">
          Next, I can turn this preview into the real React + Tailwind structure and then connect it to the PHP + MySQL backend.
        </div>
      </section>
    </div>
  `;
}
