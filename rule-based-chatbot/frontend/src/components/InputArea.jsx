import { useRef, useState } from 'react';
import { MAX_MESSAGE_LENGTH } from '../utils/constants';

export default function InputArea({ onSend, disabled, onClearClick }) {
  const [value, setValue] = useState('');
  const textareaRef = useRef(null);

  const handleChange = (e) => {
    const next = e.target.value.slice(0, MAX_MESSAGE_LENGTH);
    setValue(next);
  
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${Math.min(el.scrollHeight, 120)}px`;
    }
  };

  const handleSend = () => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const nearLimit = value.length > MAX_MESSAGE_LENGTH * 0.85;

  return (
    <div className="input-area">
      <div className="input-row">
        
        <textarea
          ref={textareaRef}
          className="chat-textarea"
          placeholder="Ask me anything..."
          rows={1}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-label="Type your message"
        />
        {value.length > 0 && (
          <button
            type="button"
            className="input-icon-btn"
            onClick={() => setValue('')}
            aria-label="Clear input"
            title="Clear input"
          >
            ✕
          </button>
        )}
        <button
          type="button"
          className="send-btn"
          onClick={handleSend}
          disabled={disabled || !value.trim()}
          aria-label="Send message"
          title="Send"
        >
          ➤
        </button>
      </div>
      <div className="input-footer-row">
        <span className={`char-counter${nearLimit ? ' warn' : ''}`}>
          {value.length}/{MAX_MESSAGE_LENGTH}
        </span>
        <button type="button" className="clear-conv-btn" onClick={onClearClick}>
          Clear conversation
        </button>
      </div>
    </div>
  );
}
