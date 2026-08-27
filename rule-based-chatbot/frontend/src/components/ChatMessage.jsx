import React from "react";

function formatTimestamp(date) {
  try {
    return new Date(date).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

function ChatMessage({ message }) {
  const isUser = message.sender === "user";

  return (
    <div className={`chat-message ${isUser ? "chat-message--user" : "chat-message--bot"}`}>
      {!isUser && (
        <div className="chat-avatar" aria-hidden="true">
          🤖
        </div>
      )}

      <div className="chat-message__content">
        <div className={`chat-bubble ${isUser ? "chat-bubble--user" : "chat-bubble--bot"}`}>
          {message.text.split("\n").map((line, idx) => (
            <React.Fragment key={idx}>
              {line}
              {idx < message.text.split("\n").length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>
        <span className="chat-timestamp">{formatTimestamp(message.timestamp)}</span>
      </div>

      {isUser && (
        <div className="chat-avatar chat-avatar--user" aria-hidden="true">
          👤
        </div>
      )}
    </div>
  );
}

export default ChatMessage;
