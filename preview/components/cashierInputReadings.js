export function renderCashierInputReadings() {
  return `
    <section class="table-card">
      <div class="table-header">
        <div>
          <h4>Pump Readings Entry</h4>
          <div class="table-note">Beginning fields are prefilled from the previous shift, but they stay editable.</div>
        </div>
        <div class="pill-row">
          <div class="chip">Prefill Enabled</div>
          <div class="chip">Editable</div>
        </div>
      </div>
      <div class="table-scroll">
        <table class="input-table">
          <thead>
            <tr>
              <th>Pump</th>
              <th>Product</th>
              <th>Totalizer Begin</th>
              <th>Totalizer End</th>
              <th>Calibration</th>
              <th>Mechanical Begin</th>
              <th>Mechanical End</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pump 5</td>
              <td>JXPremium</td>
              <td><input value="47844.21" /></td>
              <td><input placeholder="Enter ending totalizer" /></td>
              <td><input value="0.00" /></td>
              <td><input value="47851.00" /></td>
              <td><input placeholder="Enter ending mechanical" /></td>
            </tr>
            <tr>
              <td>Pump 5</td>
              <td>AccelRate</td>
              <td><input value="111780.81" /></td>
              <td><input placeholder="Enter ending totalizer" /></td>
              <td><input value="0.00" /></td>
              <td><input value="111787.00" /></td>
              <td><input placeholder="Enter ending mechanical" /></td>
            </tr>
            <tr>
              <td>Pump 6</td>
              <td>AccelRate</td>
              <td><input value="182301.62" /></td>
              <td><input placeholder="Enter ending totalizer" /></td>
              <td><input value="0.00" /></td>
              <td><input value="182340.00" /></td>
              <td><input placeholder="Enter ending mechanical" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="table-card">
      <div class="table-header">
        <div>
          <h4>Tank Sounding Entry</h4>
          <div class="table-note">Opening dipstick carries over automatically from the previous shift.</div>
        </div>
        <div class="chip warning">Low Alert at 2,500L or below</div>
      </div>
      <div class="table-scroll">
        <table class="input-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Opening Dipstick</th>
              <th>Closing Dipstick</th>
              <th>Deliveries</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Diesel Master</td>
              <td><input value="3200" /></td>
              <td><input placeholder="Enter closing dipstick" /></td>
              <td><input placeholder="0" /></td>
              <td><input placeholder="Optional remarks" /></td>
            </tr>
            <tr>
              <td>JXPremium</td>
              <td><input value="4680" /></td>
              <td><input placeholder="Enter closing dipstick" /></td>
              <td><input placeholder="0" /></td>
              <td><input placeholder="Optional remarks" /></td>
            </tr>
            <tr>
              <td>AccelRate</td>
              <td><input value="2740" /></td>
              <td><input placeholder="Enter closing dipstick" /></td>
              <td><input placeholder="0" /></td>
              <td><input placeholder="Optional remarks" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `;
}
