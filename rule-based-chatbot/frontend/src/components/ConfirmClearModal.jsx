import { useEffect, useRef } from 'react';

export default function ConfirmClearModal({ onConfirm, onCancel }) {
  const cancelRef = useRef(null);

  useEffect(() => {
    cancelRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onCancel]);

  return (
    <div
      className="modal-overlay"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel(); }}
    >
      <div
        className="modal-card"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-clear-title"
      >
        <h3 id="confirm-clear-title">Clear conversation?</h3>
        <p style={{ color: 'var(--c-text-muted)', fontSize: '0.88rem', marginTop: 0 }}>
          This will permanently delete your chat history and reset RuleBot's memory of this conversation.
        </p>
        <div className="confirm-actions">
          <button ref={cancelRef} type="button" onClick={onCancel}>Cancel</button>
          <button type="button" className="danger" onClick={onConfirm}>Clear</button>
        </div>
      </div>
    </div>
  );
}
