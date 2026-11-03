import React from "react";
import "./ErrorMessage.css";

function ErrorMessage({ message, onClose }) {
  return (
    <div className="error-message" role="alert">
      <span className="error-message__icon" aria-hidden="true">!</span>
      <span className="error-message__text">{message}</span>
      {onClose && (
        <button className="error-message__close" onClick={onClose} aria-label="Dismiss error">
          ×
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
