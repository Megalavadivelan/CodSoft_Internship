const { scoreIntents, detectLevel, detectYesNo, normalize } = require('./rules');
const { responses, knowledgeBase, fallbacks, followUps, pick } = require('./responses');
const { getContext, updateContext, resetContext } = require('./contextManager');

const CONFIDENCE_THRESHOLD = 1; 

const TECH_INTENTS = new Set(['javascript', 'python', 'java', 'react', 'html', 'css', 'web_development']);

const TECH_INFO = {
  javascript: {
    label: 'JavaScript',
    emoji: '🚀',
    intro: "That's great! 🚀 JavaScript is widely used for web development.",
    roadmap: "Then we can start with variables, data types, operators, conditions, loops and functions, then move on to the DOM and events."
  },
  python: {
    label: 'Python',
    emoji: '🐍',
    intro: "Great choice! 🐍 Python is beginner-friendly and used everywhere from web apps to AI.",
    roadmap: "I recommend starting with variables, data types, operators, conditions and loops, then functions, lists/dictionaries, and basic OOP."
  },
  java: {
    label: 'Java',
    emoji: '☕',
    intro: "Nice pick! ☕ Java is a solid, widely-used language, especially for enterprise apps and Android.",
    roadmap: "Start with variables, data types, control flow, OOP concepts (classes, objects, inheritance), and then collections."
  },
  react: {
    label: 'React',
    emoji: '⚛️',
    intro: "Great choice! ⚛️ React is a popular library for building interactive UIs.",
    roadmap: "We can jump into components, props, state, and hooks, then move on to routing and fetching data from APIs."
  },
  html: {
    label: 'HTML',
    emoji: '📄',
    intro: "HTML is the perfect starting point 📄 — it's the backbone of every web page.",
    roadmap: "Start with tags, structure, headings, links, images, forms, and semantic elements."
  },
  css: {
    label: 'CSS',
    emoji: '🎨',
    intro: "CSS is where the visual magic happens 🎨.",
    roadmap: "Start with selectors, colors, box model, flexbox, grid, and responsive design with media queries."
  },
  web_development: {
    label: 'Web Development',
    emoji: '🌐',
    intro: "Awesome! 🌐 Web development combines frontend, backend, and sometimes databases.",
    roadmap: "Start with HTML, CSS and JavaScript for the frontend, then pick a backend stack like Node.js or Python/Django."
  }
};

function techInfoOrDefault(intent) {
  return TECH_INFO[intent] || null;
}

function matchKnowledgeBase(rawMessage) {
  const normalized = normalize(rawMessage);
  for (const key of Object.keys(knowledgeBase)) {
    const pattern = new RegExp(`\\b${key}\\b`, 'i');
    if (pattern.test(normalized)) return key;
  }
  return null;
}

function resolveResponse(bank) {
  const chosen = pick(bank);
  return typeof chosen === 'function' ? chosen() : chosen;
}

function processMessage(sessionId, rawMessage) {
  const ctx = getContext(sessionId);
  const trimmed = (rawMessage || '').trim();

  updateContext(sessionId, { previousMessage: trimmed || ctx.previousMessage });

  if (!trimmed) {
    return finalize(sessionId, ctx, "I didn't quite catch that — could you type something? 🙂", 'unknown');
  }

  if (/^\s*(reset|start over|clear chat)\s*$/i.test(trimmed)) {
    resetContext(sessionId);
    return finalize(sessionId, getContext(sessionId), "Alright, let's start fresh! 🔄 What would you like to talk about?", 'clarification');
  }

  const ranked = scoreIntents(trimmed);
  const topMatch = ranked.length && ranked[0].score >= CONFIDENCE_THRESHOLD ? ranked[0].intent : null;
  const kbHit = matchKnowledgeBase(trimmed);
  const isDefinitionQuestion = /^\s*(what('?s| is)|define|explain|meaning of|tell me about)\b/i.test(trimmed);

  if (isDefinitionQuestion && kbHit) {
    return finalize(sessionId, ctx, knowledgeBase[kbHit], 'general_question');
  }

  if (ctx.awaiting === 'technology') {
    if (topMatch && TECH_INTENTS.has(topMatch)) {
      return startTechFlow(sessionId, ctx, topMatch);
    }
    if (topMatch === 'coding') {
      return finalize(sessionId, ctx, "Sure — which technology sounds interesting: Web Development, Python, Java, JavaScript, or something else?", 'coding');
    }
   
  }

  if (ctx.awaiting === 'level' && ctx.technology) {
    const level = detectLevel(trimmed);
    if (level) {
      return continueTechFlowWithLevel(sessionId, ctx, level);
    }
    if (topMatch && TECH_INTENTS.has(topMatch) && topMatch !== ctx.technology) {
      return startTechFlow(sessionId, ctx, topMatch);
    }
  }

  if (ctx.awaiting === 'roadmap_confirm' && ctx.technology) {
    const yn = detectYesNo(trimmed);
    if (yn === 'yes') {
      return giveRoadmap(sessionId, ctx);
    }
    if (yn === 'no') {
      updateContext(sessionId, { awaiting: null, state: 'idle' });
      return finalize(sessionId, ctx, "No problem! Let me know if you'd like to explore something else. 😊", 'clarification');
    }
  }

  
  if (topMatch === 'greeting') {
    updateContext(sessionId, { state: 'idle', awaiting: null });
    return finalize(sessionId, ctx, resolveResponse(responses.greeting), 'greeting');
  }

  if (topMatch === 'bot_identity') {
    return finalize(sessionId, ctx, resolveResponse(responses.bot_identity), 'bot_identity');
  }

  if (topMatch === 'capabilities') {
    return finalize(sessionId, ctx, resolveResponse(responses.capabilities), 'capabilities');
  }

  if (topMatch === 'how_are_you') {
    return finalize(sessionId, ctx, resolveResponse(responses.how_are_you), 'how_are_you');
  }

  if (topMatch === 'thanks') {
    return finalize(sessionId, ctx, resolveResponse(responses.thanks), 'thanks');
  }

  if (topMatch === 'goodbye') {
    updateContext(sessionId, { state: 'idle', awaiting: null });
    return finalize(sessionId, ctx, resolveResponse(responses.goodbye), 'goodbye');
  }

  if (topMatch === 'help') {
    return finalize(sessionId, ctx, resolveResponse(responses.help), 'help');
  }

  if (topMatch === 'motivation') {
    return finalize(sessionId, ctx, resolveResponse(responses.motivation), 'motivation');
  }

  if (topMatch === 'casual_conversation') {
    return finalize(sessionId, ctx, resolveResponse(responses.casual_conversation), 'casual_conversation');
  }

  if (topMatch === 'time') {
    return finalize(sessionId, ctx, resolveResponse(responses.time), 'time');
  }

  if (topMatch === 'date') {
    return finalize(sessionId, ctx, resolveResponse(responses.date), 'date');
  }

  if (topMatch === 'career') {
    updateContext(sessionId, { topic: 'career', awaiting: null });
    return finalize(sessionId, ctx, `${resolveResponse(responses.career)}`, 'career');
  }

  if (topMatch === 'interview') {
    return finalize(sessionId, ctx, resolveResponse(responses.interview), 'interview');
  }

  if (topMatch === 'placement') {
    return finalize(sessionId, ctx, resolveResponse(responses.placement), 'placement');
  }

  if (topMatch === 'aptitude') {
    return finalize(sessionId, ctx, resolveResponse(responses.aptitude), 'aptitude');
  }

  if (topMatch === 'projects') {
    return finalize(sessionId, ctx, resolveResponse(responses.projects), 'projects');
  }

  if (topMatch && TECH_INTENTS.has(topMatch)) {
    return startTechFlow(sessionId, ctx, topMatch);
  }

  if (topMatch === 'coding' || topMatch === 'programming' || topMatch === 'learning') {
    updateContext(sessionId, {
      topic: 'programming',
      state: 'choosing_technology',
      awaiting: 'technology'
    });
    return finalize(sessionId, ctx, resolveResponse(responses.default_learning), 'learning');
  }

  if (kbHit) {
    return finalize(sessionId, ctx, knowledgeBase[kbHit], 'general_question');
  }

  if (topMatch === 'general_question') {
    return finalize(
      sessionId,
      ctx,
      "That's a good question! I have info on topics like HTML, CSS, JavaScript, Python, Java, React, APIs, Git, SQL, and AI — try asking about one of those, or rephrase your question.",
      'general_question'
    );
  }

  if (topMatch === 'introduction') {
    return finalize(sessionId, ctx, "Nice to meet you! 😊 What would you like to talk about today?", 'introduction');
  }

  return finalize(sessionId, ctx, pick(fallbacks), 'unknown');
}

function startTechFlow(sessionId, ctx, techIntent) {
  const info = techInfoOrDefault(techIntent);
  updateContext(sessionId, {
    topic: 'programming',
    technology: techIntent,
    state: `learning_${techIntent}`,
    awaiting: 'level'
  });
  const followup = techIntent === 'python' || techIntent === 'react'
    ? followUps[techIntent]
    : "Are you a beginner, or do you already know the basics?";
  const reply = `${info.intro} ${followup}`;
  return finalize(sessionId, ctx, reply, techIntent);
}

function continueTechFlowWithLevel(sessionId, ctx, level) {
  const info = techInfoOrDefault(ctx.technology);
  updateContext(sessionId, {
    level,
    state: `learning_${ctx.technology}_${level}`,
    awaiting: 'roadmap_confirm'
  });
  const reply = level === 'beginner'
    ? `Perfect! ${info.roadmap} Would you like a beginner roadmap?`
    : `Nice! Since you already know the basics, we can go a bit deeper into ${info.label} concepts. Would you like a roadmap for the next steps?`;
  return finalize(sessionId, ctx, reply, ctx.technology);
}

function giveRoadmap(sessionId, ctx) {
  const info = techInfoOrDefault(ctx.technology);
  updateContext(sessionId, { state: `roadmap_${ctx.technology}`, awaiting: null });
  const reply = `Here's a simple roadmap for ${info.label} ${info.emoji}:\n1. Core syntax & fundamentals\n2. Practice with small exercises\n3. Build 1-2 beginner projects\n4. Learn tooling (Git, package managers)\n5. Move on to a slightly more advanced topic\n\nWant a project idea to practice with?`;
  return finalize(sessionId, ctx, reply, ctx.technology);
}

function finalize(sessionId, ctx, reply, intent) {
  const updated = updateContext(sessionId, {
    previousReply: reply,
    currentIntent: intent
  });
  return {
    reply,
    intent,
    conversationState: updated.state || 'idle',
    context: {
      topic: updated.topic,
      technology: updated.technology,
      level: updated.level
    }
  };
}

module.exports = { processMessage };
