import { useCallback, useRef, useState } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { sendMessage, resetSession, ChatApiError } from '../utils/api';
import { STORAGE_KEYS } from '../utils/constants';

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function getOrCreateSessionId() {
  let id = window.localStorage.getItem(STORAGE_KEYS.SESSION_ID);
  if (!id) {
    id = makeId();
    window.localStorage.setItem(STORAGE_KEYS.SESSION_ID, id);
  }
  return id;
}

export function useChat() {
  const sessionIdRef = useRef(getOrCreateSessionId());
  const [messages, setMessages] = useLocalStorage(STORAGE_KEYS.MESSAGES, []);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);

  const pushMessage = useCallback((msg) => {
    setMessages((prev) => [...prev, msg]);
  }, [setMessages]);

  const send = useCallback(async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setError(null);

    const userMsg = {
      id: makeId(),
      sender: 'user',
      text: trimmed,
      timestamp: Date.now()
    };
    pushMessage(userMsg);
    setIsTyping(true);

    // Small artificial delay so the typing indicator feels natural.
    const minDelay = new Promise((resolve) => setTimeout(resolve, 500 + Math.random() * 500));

    try {
      const [result] = await Promise.all([sendMessage(sessionIdRef.current, trimmed), minDelay]);
      const botMsg = {
        id: makeId(),
        sender: 'bot',
        text: result.reply,
        intent: result.intent,
        timestamp: Date.now()
      };
      pushMessage(botMsg);
    } catch (err) {
      await minDelay;
      const message = err instanceof ChatApiError
        ? err.message
        : "I'm having trouble connecting right now. Please make sure the chatbot server is running and try again.";
      setError(message);
    } finally {
      setIsTyping(false);
    }
  }, [pushMessage]);

  const clearConversation = useCallback(() => {
    setMessages([]);
    setError(null);
    resetSession(sessionIdRef.current);
  }, [setMessages]);

  return { messages, isTyping, error, send, clearConversation };
}
