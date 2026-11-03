import React from "react";
import "./LoadingSpinner.css";

function LoadingSpinner({ size = "medium" }) {
  return (
    <div className={`loading-spinner loading-spinner-${size}`} role="status" aria-label="Loading">
      <span className="loading-spinner__ring" />
      {size !== "small" && <span className="loading-spinner__label">Loading your workspace</span>}
    </div>
  );
}

export default LoadingSpinner;
