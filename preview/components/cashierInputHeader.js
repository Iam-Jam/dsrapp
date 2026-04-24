export function renderCashierInputHeader() {
  return `
    <section class="hero panel">
      <div class="hero-top">
        <div>
          <div class="chip">Cashier Preview</div>
          <h2>Daily Sales Report Entry Form</h2>
          <p>
            This is the actual input-style layout: mostly blank fields, dropdowns for controlled lists,
            editable carry-over values, add-row buttons, and visible autosave status.
          </p>
        </div>
        <div class="status-strip">
          <div class="chip success">Autosave Active</div>
          <div class="chip">Last saved 8 seconds ago</div>
          <div class="chip warning">Draft Only</div>
        </div>
      </div>

      <div class="hero-actions">
        <div class="button">Save Draft</div>
        <div class="button-outline">Submit for Review</div>
      </div>
    </section>

    <section class="panel">
      <div class="panel-heading">
        <div>
          <h3>Header Information</h3>
          <div class="field-meta">Business date and DSR number are auto-created when the cashier opens a new DSR.</div>
        </div>
      </div>
      <div class="form-grid">
        <div class="input-card">
          <label class="input-label">Business Date</label>
          <input class="input" value="2026-04-24" />
          <div class="readonly-note">Auto-filled based on when the DSR was opened.</div>
        </div>
        <div class="input-card">
          <label class="input-label">DSR Number</label>
          <input class="input" value="AUTO-2026-0001" />
        </div>
        <div class="input-card">
          <label class="input-label">Station</label>
          <select class="select">
            <option>Jetti Eastbound</option>
            <option>Jetti Carmen</option>
            <option>Jetti Masterson</option>
          </select>
        </div>
        <div class="input-card">
          <label class="input-label">Shift</label>
          <select class="select">
            <option>PM (2 PM - 10 PM)</option>
            <option>AM (6 AM - 2 PM)</option>
            <option>GY1 (10 PM - 12 MN)</option>
            <option>GY2 (12 MN - 6 AM)</option>
            <option>AM 12 (6 AM - 6 PM)</option>
            <option>GY 12 (6 PM - 12 MN)</option>
            <option>Others</option>
          </select>
        </div>
        <div class="input-card">
          <label class="input-label">Cashier Name</label>
          <select class="select">
            <option>Karen Namolata Timbal</option>
            <option>Christine Joan B. Badiang</option>
            <option>Michelle Delante Tin-ao</option>
          </select>
        </div>
        <div class="input-card">
          <label class="input-label">Pump Attendant 1</label>
          <select class="select">
            <option>Raul John Buray Olinan</option>
            <option>Richard E. Mediana Jr.</option>
          </select>
        </div>
        <div class="input-card">
          <label class="input-label">Pump Attendant 2</label>
          <select class="select">
            <option>Richard E. Mediana Jr.</option>
            <option>Jefferson L. Logronio</option>
          </select>
        </div>
        <div class="input-card">
          <label class="input-label">Pump Attendant 3</label>
          <select class="select">
            <option>Jefferson L. Logronio</option>
            <option>Novefren R. Deasis</option>
          </select>
        </div>
        <div class="input-card">
          <label class="input-label">Pump Attendant 4</label>
          <select class="select">
            <option>Novefren R. Deasis</option>
            <option>Jerson R. Dacup</option>
          </select>
        </div>
        <div class="input-card">
          <label class="input-label">Diesel Master Price</label>
          <input class="input" placeholder="0.00" />
        </div>
        <div class="input-card">
          <label class="input-label">JXPremium Price</label>
          <input class="input" placeholder="0.00" />
        </div>
        <div class="input-card">
          <label class="input-label">AccelRate Price</label>
          <input class="input" placeholder="0.00" />
        </div>
      </div>
    </section>
  `;
}
