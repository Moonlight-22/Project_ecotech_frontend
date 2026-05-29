import React from "react";
import Metric from "./Metric";

export default function AccountView({ user, history, onUpdateName, onLogout }) {
  return (
    <section className="wide-panel profile-page">
      <div className="panel-title profile-header">
        <div>
          <h1>Profile</h1>
          <span>User history</span>
        </div>
        <div className="account-actions">
          <button type="button" className="secondary-button" onClick={onUpdateName}>
            Change name
          </button>
          <button type="button" className="white-button" onClick={onLogout}>
            Log out
          </button>
        </div>
      </div>

      <div className="account-grid">
        <Metric label="Name" value={user.name} />
        <Metric label="Email" value={user.email} />
        <Metric label="Role" value={user.role} />
      </div>

      <div className="wide-panel history-panel">
        <div className="panel-title">
          <h2>Recent activity</h2>
          <span>{history.length} entries</span>
        </div>
        <ul className="history-list">
          {history.map((event) => (
            <li key={event.id} className="history-item">
              <strong>{event.title}</strong>
              <p>{event.description}</p>
              <small>{event.time}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
