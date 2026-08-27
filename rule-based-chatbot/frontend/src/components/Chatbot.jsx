import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FiSend, FiTrash2, FiHelpCircle } from "react-icons/fi";
import ChatMessage from "./ChatMessage.jsx";
import QuickReplies from "./QuickReplies.jsx";
import HelpModal from "./HelpModal.jsx";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const MAX_MESSAGE_LENGTH = 300;

const WELCOME_MESSAGE = {
  id: "welcome",
  sender: "bot",
  text:
    "Hello! 👋 I'm RuleBot.\nI use predefined rules to answer your questions.\nTry asking me something!",
  timestamp: new Date(),
};

const QUICK_REPLIES = [
  { label: "Hello", icon: "👋", message: "Hello" },
  { label: "Help", icon: "❓", message: "help" },
  { label: "Time", icon: "🕒", message: "what time is it" },
  { label: "Courses", icon: "📚", message: "tell me about courses" },
  { label: "Contact", icon: "📞", message: "contact" },
  { label: "About Bot", icon: "🤖", message: "about bot" },
];

let idCounter = 1;
function nextId() {
  idCounter += 1;
  return `msg-${Date.now()}-${idCounter}`;
}

function Chatbot() {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isClearConfirmOpen, setIsClearConfirmOpen] = useState(false);
  const [errorNotice, setErrorNotice] = useState("");

  const chatEndRef = useRef(null);
  const inputRef = useRef(null);
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  async function sendMessage(rawText) {
    const text = rawText.trim();
    if (!text || isTyping) return; 

    const userMessage = {
      id: nextId(),
      sender: "user",
      text,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);
    setErrorNotice("");

    try {
      const [response] = await Promise.all([
        axios.post(`${API_URL}/chat`, { message: text }),
        new Promise((resolve) => setTimeout(resolve, 550)),
      ]);

      const botMessage = {
        id: nextId(),
        sender: "bot",
        text: response.data.reply,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("Failed to reach RuleBot backend:", error);
      setErrorNotice(
        "⚠️ Couldn't reach the RuleBot server. Please make sure the backend is running."
      );
      const botMessage = {
        id: nextId(),
        sender: "bot",
        text: "Oops! I'm having trouble connecting right now. Please try again in a moment.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsTyping(false);
      inputRef.current?.focus();
    }
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    sendMessage(inputValue);
  }

  function handleInputChange(e) {
    setInputValue(e.target.value.slice(0, MAX_MESSAGE_LENGTH));
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  }

  function handleQuickReply(message) {
    sendMessage(message);
  }

  function requestClearChat() {
    setIsClearConfirmOpen(true);
  }

  function confirmClearChat() {
    setMessages([{ ...WELCOME_MESSAGE, id: nextId(), timestamp: new Date() }]);
    setIsClearConfirmOpen(false);
    setErrorNotice("");
  }

  function cancelClearChat() {
    setIsClearConfirmOpen(false);
  }

  const userMessageCount = messages.filter((m) => m.sender === "user").length;

  return (
    <div className="chatbot-window">
      {/* ---------------- Header ---------------- */}
      <header className="chatbot-header">
        <div className="chatbot-header__identity">
          <div className="chatbot-avatar chatbot-avatar--pulse">🤖</div>
          <div>
            <h1 className="chatbot-title">RuleBot</h1>
            <p className="chatbot-subtitle">Your simple rule-based assistant</p>
          </div>
        </div>

        <div className="chatbot-header__actions">
          <span className="status-pill">
            <span className="status-dot" />
            Online
          </span>
          <button
            type="button"
            className="icon-btn"
            aria-label="Open help"
            onClick={() => setIsHelpOpen(true)}
          >
            <FiHelpCircle />
          </button>
        </div>
      </header>

      {/* ---------------- Chat area ---------------- */}
      <div className="chat-area" role="log" aria-live="polite">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {isTyping && (
          <div className="chat-message chat-message--bot">
            <div className="chat-avatar" aria-hidden="true">🤖</div>
            <div className="chat-bubble chat-bubble--typing">
              <span className="typing-label">RuleBot is typing</span>
              <span className="typing-dots">
                <span className="dot dot--1">.</span>
                <span className="dot dot--2">.</span>
                <span className="dot dot--3">.</span>
              </span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {errorNotice && <div className="error-banner">{errorNotice}</div>}

      {/* ---------------- Quick replies ---------------- */}
      <QuickReplies items={QUICK_REPLIES} onSelect={handleQuickReply} disabled={isTyping} />

      {/* ---------------- Input section ---------------- */}
      <form className="chat-input-bar" onSubmit={handleFormSubmit}>
        <div className="chat-input-wrap">
          <textarea
            ref={inputRef}
            className="chat-input"
            placeholder="Type your message..."
            value={inputValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            maxLength={MAX_MESSAGE_LENGTH}
            rows={1}
            aria-label="Message RuleBot"
          />
          <span className="char-counter">
            {inputValue.length} / {MAX_MESSAGE_LENGTH}
          </span>
        </div>

        <button
          type="submit"
          className="btn btn--send"
          disabled={!inputValue.trim() || isTyping}
          aria-label="Send message"
        >
          <FiSend />
          <span>Send</span>
        </button>

        <button
          type="button"
          className="btn btn--clear"
          onClick={requestClearChat}
          aria-label="Clear chat"
        >
          <FiTrash2 />
          <span>Clear Chat</span>
        </button>
      </form>

      <div className="chat-stats">Messages: {userMessageCount}</div>

      {isHelpOpen && <HelpModal onClose={() => setIsHelpOpen(false)} />}

      {isClearConfirmOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true">
          <div className="modal-card modal-card--confirm">
            <h2>Clear conversation?</h2>
            <p>Are you sure you want to clear the conversation?</p>
            <div className="modal-actions">
              <button className="btn btn--ghost" onClick={cancelClearChat}>
                Cancel
              </button>
              <button className="btn btn--danger" onClick={confirmClearChat}>
                Clear
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chatbot;
