import React from "react";

export default function DashboardView({ dashboard }) {
  return (
    <>
      <section className="hero-panel">
        <div className="hero-copy">
          <p className="small-label">EcoTech overview</p>
          <h1>Carbon footprint and food waste dashboard</h1>
          <p>Monitor pantry data, carbon totals, uploaded image results, and weekly household sustainability activity.</p>
          <div className="hero-quickstats">
            <span>Weekly emissions reduced by 14%</span>
            <span>5 items marked for immediate use</span>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <h2>Live sustainability score</h2>
            <p>EcoTech visualizes your dietary footprint and helps minimize food waste with clear action prompts.</p>
          </div>
        </div>
      </section>
      <section className="metric-row">
        <article className="metric-card">
          <span>Items</span>
          <strong>{dashboard.total_items}</strong>
        </article>
        <article className="metric-card">
          <span>Carbon</span>
          <strong>{dashboard.total_carbon} kg</strong>
        </article>
        <article className="metric-card">
          <span>Use soon</span>
          <strong>{dashboard.urgent_items}</strong>
        </article>
        <article className="metric-card">
          <span>Trees saved</span>
          <strong>{dashboard.saved_tree_equivalent}</strong>
        </article>
      </section>
      <section className="wide-panel">
        <div className="panel-title">
          <h2>Category impact</h2>
          <span>kg CO2e</span>
        </div>
        <div className="category-rail">
          {dashboard.category_carbon.map((item) => (
            <div className="category-card" key={item.category}>
              <h3>{item.category}</h3>
              <div className="bar">
                <span style={{ width: `${item.percent}%` }} />
              </div>
              <small>{item.carbon} kg CO2e</small>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
