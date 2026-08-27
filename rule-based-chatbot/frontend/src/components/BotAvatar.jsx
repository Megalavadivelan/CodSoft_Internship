export default function BotAvatar({ typing = false, size = 'normal' }) {
  const isMini = size === 'mini';
  return (
    <div
      className={isMini ? 'mini-avatar' : `bot-avatar${typing ? ' typing' : ''}`}
      role="img"
      aria-label="RuleBot avatar"
    >
      🤖
      {!isMini && <span className="online-indicator" />}
    </div>
  );
}
