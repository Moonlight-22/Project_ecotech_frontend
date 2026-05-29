import React from "react";
import InventoryTable from "./InventoryTable";

export default function ReportsView({ dashboard, inventory }) {
  return (
    <section className="two-column">
      <div className="wide-panel chart-card">
        <div className="panel-title">
          <h1>Weekly report</h1>
          <span>Carbon</span>
        </div>
        <div className="category-rail">
          {dashboard.category_carbon.map((category) => (
            <div className="category-card" key={category.category}>
              <h3>{category.category}</h3>
              <div className="bar">
                <span style={{ width: `${category.percent}%` }} />
              </div>
              <small>{category.percent}% of total footprint</small>
            </div>
          ))}
        </div>
      </div>
      <div className="wide-panel">
        <div className="panel-title">
          <h1>Recent records</h1>
          <span>{inventory.length}</span>
        </div>
        <InventoryTable inventory={inventory.slice(0, 6)} compact />
      </div>
    </section>
  );
}
