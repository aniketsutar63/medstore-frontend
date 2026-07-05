import { useState } from "react";
import { useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import "./Layout.css";

const TITLES = {
  "/": ["Dashboard", "Stock at a glance, updated live from the ledger."],
  "/medicines": ["Medicines", "Every item in the formulary, searchable and editable."],
  "/companies": ["Suppliers", "Companies that stock your shelves."],
};

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const [title, subtitle] = TITLES[location.pathname] || TITLES["/"];

  return (
    <div className="layout">
      <div className={`layout__sidebar-wrap ${mobileOpen ? "sidebar--open" : ""}`}>
        <Sidebar />
      </div>
      {mobileOpen && <div className="layout__scrim" onClick={() => setMobileOpen(false)} />}

      <div className="layout__main">
        <header className="layout__topbar">
          <button
            className="layout__menu-btn"
            aria-label="Toggle navigation"
            onClick={() => setMobileOpen((v) => !v)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </button>
          <div>
            <h2>{title}</h2>
            <p className="layout__subtitle">{subtitle}</p>
          </div>
        </header>
        <main className="layout__content">{children}</main>
      </div>
    </div>
  );
}
