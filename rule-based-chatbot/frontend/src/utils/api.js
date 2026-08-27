import { API_BASE_URL } from './constants';

export class ChatApiError extends Error {}

export async function sendMessage(sessionId, message) {
  let res;
  try {
    res = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId, message })
    });
  } catch (err) {
    throw new ChatApiError(
      "I'm having trouble connecting right now. Please make sure the chatbot server is running and try again."
    );
  }

  if (!res.ok) {
    throw new ChatApiError(
      "I'm having trouble connecting right now. Please make sure the chatbot server is running and try again."
    );
  }

  return res.json();
}

export async function resetSession(sessionId) {
  try {
    await fetch(`${API_BASE_URL}/reset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId })
    });
  } catch (err) {
    // Non-critical: local chat history is cleared regardless.
  }
}
