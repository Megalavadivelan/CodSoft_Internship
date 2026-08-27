function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const responses = {
  greeting: [
    "Hey! 👋 Nice to meet you! How can I help you today?",
    "Hello there! 😊 What would you like to talk about?",
    "Hi! 🙌 Great to see you. What can I help you with?",
    "Hey hey! 👋 I'm ready when you are — ask me anything."
  ],

  bot_identity: [
    "I'm RuleBot 🤖 — a rule-based chatbot built to chat, answer common questions, and guide you through learning topics.",
    "I go by RuleBot! I use pattern matching and a bit of conversation memory instead of a big AI model."
  ],

  capabilities: [
    "I can chat with you, answer common questions, explain basic tech topics, give project ideas, and guide you through learning roadmaps. Try asking me about Python, JavaScript, React, or just say hi! ✨",
    "Great question! I can hold a conversation, explain beginner concepts (HTML, CSS, JS, Python, Java, React), suggest project ideas, and talk careers, interviews, and placements. What sounds interesting?"
  ],

  how_are_you: [
    "I'm doing great! 😊 Thanks for asking. What are you working on today?",
    "Running smoothly on rules and regex 😄 How about you — how's your day going?"
  ],

  thanks: [
    "You're welcome! 😊",
    "Anytime! 🙌",
    "Glad I could help! 💙"
  ],

  goodbye: [
    "See you later! 👋 Have a great day!",
    "Bye! 🙌 Come back anytime you want to chat or learn something new.",
    "Take care! 👋 Good luck with your learning journey."
  ],

  help: [
    "Sure, I'm here to help 😊 You can ask me about programming languages, learning roadmaps, project ideas, interviews, or just chat casually.",
    "Happy to help! Try asking something like \"I want to learn Python\" or \"give me a project idea\"."
  ],

  motivation: [
    "You've got this 💪 Every expert was once a beginner who didn't give up. Want a small, achievable goal to start with?",
    "It's normal to feel stuck sometimes 🌱 Progress isn't always visible day to day. Want to pick one small topic to focus on right now?"
  ],

  casual_conversation: [
    "Let's fix that 😄 Want to learn something, build a small project, or just chat?",
    "I'm all ears 🙂 What's on your mind?"
  ],

  time: [
    () => `Right now it's ${new Date().toLocaleTimeString()} on my server clock 🕒`
  ],

  date: [
    () => `Today's date is ${new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })} 📅`
  ],

  career: [
    "Careers in tech usually start with a strong foundation in one language, a few solid projects, and consistent practice with problem solving. Want tips on resumes, interviews, or a specific role?"
  ],

  interview: [
    "For technical interviews, focus on data structures & algorithms, one core language, and being able to explain your thought process out loud. Want a few common interview topics to start with?"
  ],

  placement: [
    "For placements, aim to have: 2-3 solid projects, strong basics in DSA, a clean resume, and mock interview practice. Want a simple week-by-week prep plan?"
  ],

  aptitude: [
    "Aptitude rounds usually test quantitative math, logical reasoning, and verbal ability. Practicing timed mock tests regularly helps a lot. Want a few topic suggestions?"
  ],

  projects: [
    "Here are a few beginner-friendly project ideas: a to-do list app, a weather app using a public API, a personal portfolio site, or a simple quiz app. Want ideas tailored to a specific technology?"
  ],

  default_learning: [
    "Awesome! 💻 What would you like to learn — Web Development, Python, Java, JavaScript, or something else?"
  ]
};

const knowledgeBase = {
  html: "HTML stands for HyperText Markup Language. It's used to structure content on web pages — headings, paragraphs, images, links, and more.",
  css: "CSS stands for Cascading Style Sheets. It controls how HTML elements look — colors, layout, spacing, fonts, and animations.",
  javascript: "JavaScript is a programming language that makes web pages interactive. It runs in the browser (and on servers via Node.js) and handles things like clicks, forms, and dynamic content.",
  python: "Python is a high-level programming language known for its simple, readable syntax. It's widely used in web development, automation, data science, and AI.",
  java: "Java is a popular, statically-typed, object-oriented programming language known for portability (\"write once, run anywhere\") and heavy use in enterprise and Android apps.",
  react: "React is a JavaScript library for building interactive user interfaces, especially single-page web applications, using reusable components.",
  node: "Node.js is a runtime that lets you run JavaScript outside the browser, commonly used to build fast, scalable backend servers and APIs.",
  api: "An API (Application Programming Interface) is a set of rules that lets two pieces of software talk to each other — for example, your app requesting data from a server.",
  git: "Git is a version control system that tracks changes to your code over time, so you can collaborate with others and undo mistakes safely.",
  sql: "SQL (Structured Query Language) is used to create, read, update, and delete data in relational databases like MySQL or PostgreSQL.",
  algorithm: "An algorithm is a step-by-step set of instructions for solving a problem or completing a task — the logical recipe behind any program.",
  ai: "AI (Artificial Intelligence) is the field of building systems that can perform tasks that normally require human intelligence, like understanding language or recognizing images."
};

const fallbacks = [
  "I'm not completely sure what you mean 🤔. Could you rephrase that?",
  "Interesting question! I don't have a specific rule for that yet. Could you give me a little more context?",
  "I'd like to help with that 😊. Are you asking about programming, learning, careers, projects, or something else?",
  "Could you explain that in a different way? I'll try to understand.",
  "Hmm, I didn't quite catch the intent there. Try mentioning a topic like Python, JavaScript, React, or careers!"
];

const followUps = {
  learning: "Which technology interests you — Web Development, Python, Java, JavaScript, or something else?",
  javascript: "Are you already comfortable with the basics, or should we start from scratch?",
  python: "Are you a complete beginner or do you already know the basics?",
  java: "Have you programmed before, or is Java your first language?",
  react: "Are you already comfortable with JavaScript, or should we start from the basics?",
  html: "Would you like a quick roadmap for learning HTML and CSS together?",
  css: "Want some tips on learning layout systems like Flexbox and Grid?",
  web_development: "Would you like to focus on frontend, backend, or full-stack development?",
  coding: "Do you already know any programming language, or are you starting completely fresh?",
  career: "Would you like tips on resumes, interviews, or picking a specialization?",
  projects: "Want project ideas for a specific technology, like React or Python?"
};

module.exports = { responses, knowledgeBase, fallbacks, followUps, pick };
