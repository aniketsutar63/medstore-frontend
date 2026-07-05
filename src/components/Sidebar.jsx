import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const links = [
  { to: "/", label: "Dashboard", icon: DashboardIcon, end: true },
  { to: "/medicines", label: "Medicines", icon: MedicineIcon },
  { to: "/companies", label: "Suppliers", icon: SupplierIcon },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <span className="sidebar__mark">
          <svg viewBox="0 0 28 14" width="26" height="13">
            <rect x="0.5" y="0.5" width="27" height="13" rx="6.5" fill="#2f9382" />
            <path d="M7 0.5 H21 V13.5 H7 A6.5 6.5 0 0 1 7 0.5 Z" fill="#e2a63b" />
          </svg>
        </span>
        <div>
          <h1 className="sidebar__title">Formulary</h1>
          <p className="sidebar__subtitle">Store ledger</p>
        </div>
      </div>

      <nav className="sidebar__nav">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => "sidebar__link" + (isActive ? " sidebar__link--active" : "")}
          >
            <Icon />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__footer">
        <p>Connected backend</p>
        <p className="mono sidebar__endpoint">/api · :8080</p>
      </div>
    </aside>
  );
}

function DashboardIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="2" width="6" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="10" y="2" width="6" height="4" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="10" y="8" width="6" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="2" y="11" width="6" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function MedicineIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="3" y="3" width="12" height="12" rx="6" transform="rotate(45 9 9)" stroke="currentColor" strokeWidth="1.6" />
      <path d="M5.5 9 L12.5 9" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

function SupplierIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path d="M2 16V7l7-4 7 4v9" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M7 16v-5h4v5" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}
