const SESSION_TTL_MS = 1000 * 60 * 60 * 2; // 2 hours

const sessions = new Map();

function getContext(sessionId) {
  let ctx = sessions.get(sessionId);
  if (!ctx) {
    ctx = {
      previousMessage: null,
      previousReply: null,
      currentIntent: null,
      topic: null,
      technology: null,
      level: null,
      state: 'idle',
      awaiting: null,
      lastActive: Date.now()
    };
    sessions.set(sessionId, ctx);
  }
  return ctx;
}

function updateContext(sessionId, updates) {
  const ctx = getContext(sessionId);
  Object.assign(ctx, updates, { lastActive: Date.now() });
  sessions.set(sessionId, ctx);
  return ctx;
}

function resetContext(sessionId) {
  sessions.delete(sessionId);
  return getContext(sessionId);
}

setInterval(() => {
  const now = Date.now();
  for (const [id, ctx] of sessions.entries()) {
    if (now - ctx.lastActive > SESSION_TTL_MS) sessions.delete(id);
  }
}, 1000 * 60 * 15).unref();

module.exports = { getContext, updateContext, resetContext };
