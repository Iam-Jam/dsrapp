export function renderPumpReadings(data) {
  const rows = data.pumpRows
    .map(
      (row) => `
        <tr>
          <td>${row[0]}</td>
          <td>${row[1]}</td>
          <td>${row[2]}</td>
          <td>${row[3]}</td>
          <td>${row[4]}</td>
          <td>${row[5]}</td>
          <td>${row[6]}</td>
          <td>${row[7]}</td>
          <td>${row[8]}</td>
          <td>${row[9]}</td>
        </tr>
      `,
    )
    .join("");

  return `
    <section class="table-card">
      <div class="table-header">
        <div>
          <h4>Pump Readings</h4>
          <div class="table-note">Each product row calculates liters sold from totalizer and mechanical readings. Beginning values carry over from the previous shift.</div>
        </div>
        <div class="chip">Editable Carry-Over</div>
      </div>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Pump</th>
              <th>Product</th>
              <th>Totalizer End</th>
              <th>Totalizer Begin</th>
              <th>Calibration</th>
              <th>Totalizer Liters</th>
              <th>Mechanical End</th>
              <th>Mechanical Begin</th>
              <th>Mechanical Liters</th>
              <th>Cash Sales</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>
  `;
}
