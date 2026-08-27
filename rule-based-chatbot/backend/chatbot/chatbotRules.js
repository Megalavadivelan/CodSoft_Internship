const rules = [
  {
    name: "greeting",
    keywords: [
      "hello",
      "hi",
      "hey",
      "good morning",
      "good evening",
      "good afternoon",
      "yo",
      "hola",
    ],
    response: "Hello! 👋 Welcome to RuleBot. How can I help you?",
  },

  {
    name: "wellbeing",
    keywords: [
      "how are you doing",
      "how are you",
      "how're you",
      "how you doing",
      "whats up",
      "what's up",
    ],
    response: "I'm doing great! 😊 Thanks for asking.",
  },

  {
    name: "name",
    keywords: [
      "what is your name",
      "whats your name",
      "who are you",
      "your name",
    ],
    response: "I'm RuleBot 🤖, a simple chatbot powered by predefined rules.",
  },

  {
    name: "help",
    keywords: ["help", "what can you do", "commands", "assist me"],
    response:
      "I can answer simple questions about greetings, courses, services, contact information and more.",
  },

  {
    name: "time",
    keywords: ["time", "what time is it", "current time"],
    response: () =>
      `The current server time is ${new Date().toLocaleTimeString()}. ⏰`,
  },

  {
    name: "courses",
    keywords: ["courses", "course", "what courses", "available courses"],
    response:
      "We offer courses related to Web Development, Python, JavaScript, React and other programming technologies.",
  },

  {
    name: "services",
    keywords: ["services", "what services", "service"],
    response:
      "We provide web development, software development and technology-related services.",
  },

  {
    name: "contact",
    keywords: ["contact", "email", "phone", "reach you"],
    response:
      "You can contact us through our official support email or contact page. 📞",
  },

  {
    name: "about",
    keywords: ["about bot", "about you", "tell me about yourself"],
    response:
      "I'm RuleBot 🤖 - a rule-based chatbot built with predefined keyword matching, no AI involved!",
  },

  {
    name: "thanks",
    keywords: ["thank you", "thanks", "thank"],
    response: "You're welcome! 😊 I'm always happy to help.",
  },

  {
    name: "goodbye",
    keywords: ["bye", "goodbye", "see you", "good night"],
    response: "Goodbye! 👋 Have a great day!",
  },
];

const FALLBACK_RESPONSE =
  "Sorry, I don't understand that yet. 🤔 Try asking about help, courses, services, contact, or greetings.";

function normalizeMessage(message) {
  return message.toLowerCase().trim().replace(/\s+/g, " ");
}


function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsKeyword(message, keyword) {
  const pattern = new RegExp(`\\b${escapeRegExp(keyword)}\\b`, "i");
  return pattern.test(message);
}

function getBotResponse(rawMessage) {
  if (!rawMessage || typeof rawMessage !== "string") {
    return FALLBACK_RESPONSE;
  }

  const normalized = normalizeMessage(rawMessage);

  for (const rule of rules) {
    const matched = rule.keywords.some((keyword) =>
      containsKeyword(normalized, keyword)
    );

    if (matched) {
      return typeof rule.response === "function"
        ? rule.response()
        : rule.response;
    }
  }

  return FALLBACK_RESPONSE;
}

module.exports = {
  rules,
  getBotResponse,
  normalizeMessage,
  FALLBACK_RESPONSE,
};
