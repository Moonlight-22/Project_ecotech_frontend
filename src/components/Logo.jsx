import React from "react";

export default function Logo({ large = false }) {
  return (
    <div className={large ? "eco-logo large" : "eco-logo"}>
      <span>Eco</span>Tech<i />
    </div>
  );
}
