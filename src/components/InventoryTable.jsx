import React from "react";

export default function InventoryTable({ inventory, onDelete, compact = false }) {
  if (!inventory.length) {
    return <p className="empty">No inventory records yet.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Qty</th>
            <th>Carbon</th>
            <th>Status</th>
            {!compact && <th />}
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item.id}>
              <td>
                <strong>{item.food_name}</strong>
                <small>{item.category}</small>
              </td>
              <td>{item.quantity} {item.unit}</td>
              <td>{item.carbon_kg} kg</td>
              <td>
                <span className={`status ${item.status}`}>{item.status}</span>
              </td>
              {!compact && (
                <td>
                  <button className="text-button" type="button" onClick={() => onDelete(item.id)}>
                    Remove
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
