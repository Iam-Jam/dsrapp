import { renderCashierInputNavigation } from "./cashierInputNavigation.js";
import { renderCashierInputHeader } from "./cashierInputHeader.js";
import { renderCashierInputReadings } from "./cashierInputReadings.js";
import { renderCashierInputTransactions } from "./cashierInputTransactions.js";
import { renderCashierInputCash } from "./cashierInputCash.js";

const app = document.getElementById("app");

app.innerHTML = `
  <div class="page-shell">
    <div class="layout">
      ${renderCashierInputNavigation()}
      <main class="content">
        ${renderCashierInputHeader()}
        ${renderCashierInputReadings()}
        ${renderCashierInputTransactions()}
        ${renderCashierInputCash()}
      </main>
    </div>
  </div>
`;
