import React from "react";

export default function PaneIcon({ width = 20, height = 20, className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={width}
      height={height}
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="4" />
      <path d="M12 5v14" />
    </svg>
  );
}
