import BotAvatar from './BotAvatar';

function formatTime(ts) {
  try {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

export default function MessageBubble({ message }) {
  const isUser = message.sender === 'user';
  return (
    <div className={`message-row ${isUser ? 'user' : 'bot'}`}>
      {isUser ? (
        <div className="mini-avatar user-mini" aria-hidden="true">👤</div>
      ) : (
        <BotAvatar size="mini" />
      )}
      <div>
        <div className={`bubble ${isUser ? 'user-bubble' : 'bot-bubble'}`}>
          {message.text}
        </div>
        <div className="msg-meta" style={{ textAlign: isUser ? 'right' : 'left' }}>
          {formatTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
}
