export function renderCashierInputCash() {
  return `
    <div class="two-col">
      <section class="panel">
        <div class="panel-heading">
          <div>
            <h3>Cash and Drop Details</h3>
            <div class="field-meta">Cashiers enter drop details and cash-related adjustments here. Totals will compute automatically later.</div>
          </div>
        </div>
        <div class="form-grid compact">
          <div class="input-card">
            <label class="input-label">Initial Fund Received</label>
            <input class="input" placeholder="0.00" />
          </div>
          <div class="input-card">
            <label class="input-label">Total No. of Drops</label>
            <input class="input" placeholder="0" />
          </div>
          <div class="input-card">
            <label class="input-label">Amount per Drop</label>
            <input class="input" placeholder="0.00" />
          </div>
          <div class="input-card">
            <label class="input-label">Last Drop</label>
            <input class="input" placeholder="0.00" />
          </div>
          <div class="input-card">
            <label class="input-label">Cash Withdrawals</label>
            <input class="input" placeholder="0.00" />
          </div>
          <div class="input-card full">
            <label class="input-label">Drop Remarks</label>
            <textarea class="textarea" placeholder="Optional notes for shortages, missing references, or special cashier remarks"></textarea>
          </div>
        </div>
      </section>

      <section class="panel">
        <div class="panel-heading">
          <div>
            <h3>System Feedback</h3>
            <div class="field-meta">These reminders help the cashier know what the app is doing in real time.</div>
          </div>
        </div>
        <div class="log-list">
          <div class="soft-box">
            <strong>Autosave</strong>
            Draft saves every few seconds and also stores a local backup in case the internet drops.
          </div>
          <div class="soft-box">
            <strong>Validation</strong>
            Missing required fields and impossible reading jumps will be highlighted before submission.
          </div>
          <div class="soft-box">
            <strong>Submit Lock</strong>
            After submit, the cashier can no longer edit unless a manager or admin unlocks the allowed section.
          </div>
        </div>
      </section>
    </div>
  `;
}
