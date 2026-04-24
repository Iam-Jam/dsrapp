export function renderTankSummary(data) {
  const rows = data.tankSummary
    .map((tank) => {
      const statusClass =
        tank.status === "Low Alert"
          ? "warning-text"
          : tank.status === "Healthy"
            ? "success-text"
            : "";

      return `
        <tr>
          <td>${tank.product}</td>
          <td>${tank.opening.toLocaleString()}</td>
          <td>${tank.closing.toLocaleString()}</td>
          <td>${tank.deliveries.toLocaleString()}</td>
          <td>${tank.totalDipstick.toLocaleString()}</td>
          <td>${tank.variance.toLocaleString()}</td>
          <td class="${statusClass}">${tank.status}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <section class="table-card">
      <div class="table-header">
        <div>
          <h4>Tank Sounding and Inventory</h4>
          <div class="table-note">Closing inventory at or below 2,500 liters will trigger a dashboard warning later.</div>
        </div>
        <div class="chip warning">Deadstock: 1,000L</div>
      </div>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Opening Dipstick</th>
              <th>Closing Dipstick</th>
              <th>Deliveries</th>
              <th>Total Dipstick</th>
              <th>Variance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </section>
  `;
}
