import React from "react";
function QuickReplies({ items, onSelect, disabled }) {
  return (
    <div className="quick-replies" role="group" aria-label="Quick suggestions">
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          className="quick-reply-btn"
          onClick={() => onSelect(item.message)}
          disabled={disabled}
        >
          <span className="quick-reply-icon">{item.icon}</span>
          {item.label}
        </button>
      ))}
    </div>
  );
}

export default QuickReplies;
