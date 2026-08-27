import { useEffect, useRef } from 'react';
import { HELP_TOPICS } from '../utils/constants';

export default function HelpModal({ onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-overlay"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-modal-title"
      >
        <h3 id="help-modal-title">What can I ask?</h3>
        <ul>
          {HELP_TOPICS.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
        <button ref={closeBtnRef} type="button" className="modal-close-btn" onClick={onClose}>
          Got it
        </button>
      </div>
    </div>
  );
}
