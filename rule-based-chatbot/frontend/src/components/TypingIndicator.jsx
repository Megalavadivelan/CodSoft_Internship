import BotAvatar from './BotAvatar';

export default function TypingIndicator() {
  return (
    <div className="typing-row" aria-live="polite" aria-label="RuleBot is typing">
      <BotAvatar size="mini" />
      <div className="typing-bubble">
        <span className="typing-dot" />
        <span className="typing-dot" />
        <span className="typing-dot" />
      </div>
    </div>
  );
}
