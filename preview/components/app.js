import { previewData } from "../data.js";
import { renderNavigation } from "./navigation.js";
import { renderHeaderSection } from "./headerSection.js";
import { renderPumpReadings } from "./pumpReadings.js";
import { renderTankSummary } from "./tankSummary.js";
import { renderTransactions } from "./transactions.js";
import { renderCashSection } from "./cashSection.js";

const app = document.getElementById("app");

app.innerHTML = `
  <div class="page-shell">
    <div class="layout">
      ${renderNavigation(previewData)}
      <main class="content">
        ${renderHeaderSection(previewData)}
        ${renderPumpReadings(previewData)}
        ${renderTankSummary(previewData)}
        ${renderTransactions(previewData)}
        ${renderCashSection(previewData)}
      </main>
    </div>
  </div>
`;
