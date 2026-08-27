import BotAvatar from './BotAvatar';

export default function ChatHeader({ onHelpClick, botTyping }) {
  return (
    <header className="chat-header">
      <BotAvatar typing={botTyping} />
      <div className="header-text">
        <h1>✦ RuleBot AI</h1>
        <p>Smart conversations powered by intelligent rules</p>
      </div>
      <div className="header-status">
        <span className="status-dot" aria-hidden="true" />
        <span>Online</span>
      </div>
      
    </header>
  );
}
