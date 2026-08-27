import { useEffect, useRef, useState } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import ChatHeader from './components/ChatHeader';
import WelcomeScreen from './components/WelcomeScreen';
import MessageBubble from './components/MessageBubble';
import TypingIndicator from './components/TypingIndicator';
// import QuickSuggestions from './components/QuickSuggestions';
import InputArea from './components/InputArea';
import HelpModal from './components/HelpModal';
import ConfirmClearModal from './components/ConfirmClearModal';
import { useChat } from './hooks/useChat';

export default function App() {
  const { messages, isTyping, error, send, clearConversation } = useChat();
  const [showHelp, setShowHelp] = useState(false);
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, isTyping, error]);

  const handleConfirmClear = () => {
    clearConversation();
    setShowConfirmClear(false);
  };

  return (
    <div className="app-shell">
      <AnimatedBackground />
      <div className="chat-app">
        <ChatHeader onHelpClick={() => setShowHelp(true)} botTyping={isTyping} />

        <div className="messages-scroll" ref={scrollRef}>
          {messages.length === 0 && <WelcomeScreen />}

          {messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}

          {isTyping && <TypingIndicator />}

          {error && (
            <div className="error-banner" role="alert">
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* <QuickSuggestions onSelect={send} disabled={isTyping} /> */}
        <InputArea onSend={send} disabled={isTyping} onClearClick={() => setShowConfirmClear(true)} />
      </div>

      {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
      {showConfirmClear && (
        <ConfirmClearModal
          onConfirm={handleConfirmClear}
          onCancel={() => setShowConfirmClear(false)}
        />
      )}
    </div>
  );
}
