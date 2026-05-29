import React from "react";
import PaneIcon from "./PaneIcon";

const DashboardIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="7" height="7" rx="2" />
    <rect x="14" y="4" width="7" height="4" rx="2" />
    <rect x="14" y="11" width="7" height="9" rx="2" />
    <rect x="3" y="13" width="7" height="7" rx="2" />
  </svg>
);

const ScanIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <rect x="6" y="6" width="12" height="12" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M9 9h6M9 12h6M9 15h3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <rect x="4" y="6" width="16" height="14" rx="3" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M4 10h16" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M8 2v4M16 2v4" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const BoxIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M4 8l8-4 8 4v8l-8 4-8-4V8z" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 4v16" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const UserIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const LogoutIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
    <path d="M16 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M11 12h10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M8 5H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const navItems = [
  { key: "dashboard", label: "Dashboard", icon: DashboardIcon },
  { key: "upload", label: "Upload", icon: ScanIcon },
  { key: "reports", label: "Daily Report", icon: CalendarIcon },
  { key: "inventory", label: "Inventory", icon: BoxIcon },
  { key: "account", label: "Profile", icon: UserIcon },
];

export default function SideBar({ active, onNavigate, expanded, onToggle, onLogout }) {
  return (
    <aside className={`dark-sidebar ${expanded ? "expanded" : ""}`}>
      <div className="icon-nav">
        <div className="mini-logo">
          <span>Eco</span>Tech
        </div>

        <button
          type="button"
          className="sidebar-toggle"
          onClick={onToggle}
          aria-label="Toggle sidebar"
        >
          <span className="nav-icon"><PaneIcon /></span>
          <span className="nav-label">Menu</span>
        </button>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              type="button"
              key={item.key}
              className={active === item.key ? "active" : ""}
              onClick={() => onNavigate(item.key)}
            >
              <span className="nav-icon"><Icon /></span>
              <span className="nav-label">{item.label}</span>
            </button>
          );
        })}

        <button type="button" className="logout-icon" onClick={onLogout}>
          <span className="nav-icon"><LogoutIcon /></span>
          <span className="nav-label">Log Out</span>
        </button>
      </div>
    </aside>
  );
}
