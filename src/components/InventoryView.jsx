import React from "react";
import InventoryTable from "./InventoryTable";

export default function InventoryView({ inventory, itemForm, onFormChange, onAdd, onDelete }) {
  return (
    <section className="two-column">
      <div className="wide-panel">
        <div className="panel-title">
          <h1>Manual item addition</h1>
          <span>Inventory</span>
        </div>
        <form className="item-form" onSubmit={onAdd}>
          <label>
            Food item
            <input
              value={itemForm.food_name}
              onChange={(e) => onFormChange({ ...itemForm, food_name: e.target.value })}
              placeholder="e.g. Apples"
            />
          </label>
          <label>
            Category
            <input
              value={itemForm.category}
              onChange={(e) => onFormChange({ ...itemForm, category: e.target.value })}
              placeholder="e.g. Fruits"
            />
          </label>
          <label>
            Quantity
            <input
              type="number"
              min="0.1"
              step="0.1"
              value={itemForm.quantity}
              onChange={(e) => onFormChange({ ...itemForm, quantity: parseFloat(e.target.value) || 1 })}
            />
          </label>
          <label>
            Unit
            <input
              value={itemForm.unit}
              onChange={(e) => onFormChange({ ...itemForm, unit: e.target.value })}
              placeholder="pcs"
            />
          </label>
          <label>
            Expiry date
            <input
              type="date"
              value={itemForm.expiry_date}
              onChange={(e) => onFormChange({ ...itemForm, expiry_date: e.target.value })}
            />
          </label>
          <button className="green-button" type="submit">Add item</button>
        </form>
      </div>
      <div className="wide-panel">
        <div className="panel-title">
          <h1>Inventory list</h1>
          <span>{inventory.length} items</span>
        </div>
        <InventoryTable inventory={inventory} onDelete={onDelete} />
      </div>
    </section>
  );
}
