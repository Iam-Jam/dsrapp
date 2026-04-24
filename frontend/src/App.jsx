import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Navigation from "./components/navigation/Navigation";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import DsrEntryPage from "./pages/DsrEntryPage";

export default function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#e8eefA]">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/*"
          element={
            <div
              className="grid min-h-screen w-full gap-4 p-3 md:p-4"
              style={{
                gridTemplateColumns: sidebarCollapsed ? "84px minmax(0, 1fr)" : "280px minmax(0, 1fr)",
              }}
            >
              <Navigation
                collapsed={sidebarCollapsed}
                onToggleCollapsed={() => setSidebarCollapsed((value) => !value)}
              />
              <main className="min-w-0 space-y-5 py-2">
                <Routes>
                  <Route path="/" element={<DashboardPage />} />
                  <Route path="/dsr/new" element={<DsrEntryPage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
          }
        />
      </Routes>
    </div>
  );
}
