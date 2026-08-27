const intents = {
  greeting: {
    keywords: [
      'hi', 'hello', 'hey', 'yo', 'sup', 'hiya', 'howdy',
      'good morning', 'good afternoon', 'good evening', 'good day',
      'hey there', 'hello there', 'hey bot', 'hi bot', 'hey chatbot',
      'whats up', "what's up", 'greetings'
    ],
    patterns: [/^\s*(hi+|hey+|yo+|hola)\b/i, /\bgood (morning|afternoon|evening)\b/i],
    weight: 1
  },

  introduction: {
    keywords: [
      'my name is', "i'm", 'i am', 'call me', 'this is', 'i go by'
    ],
    patterns: [/\bmy name is\s+\w+/i, /\bi'?m\s+\w+\b/i, /\bcall me\s+\w+/i],
    weight: 1
  },

  bot_identity: {
    keywords: [
      'who are you', 'what are you', 'your name', 'are you a robot',
      'are you human', 'are you a bot', 'are you ai', 'what is your name'
    ],
    patterns: [/\bwho are you\b/i, /\bare you (a )?(bot|robot|ai|human)\b/i],
    weight: 2
  },

  capabilities: {
    keywords: [
      'what can you do', 'what do you do', 'help me with', 'your features',
      'what can you help', 'how can you help', 'capabilities', 'functions',
      'what do you know'
    ],
    patterns: [/\bwhat can you do\b/i, /\bwhat (do|can) you (help|do)\b/i],
    weight: 2
  },

  how_are_you: {
    keywords: [
      'how are you', 'how are you doing', 'how do you feel', 'how is it going',
      "how's it going", 'you good', 'you okay', 'are you okay'
    ],
    patterns: [/\bhow are you\b/i, /\bhow('?s| is) it going\b/i],
    weight: 2
  },

  thanks: {
    keywords: ['thanks', 'thank you', 'thx', 'appreciate it', 'thankyou', 'ty'],
    patterns: [/\bthanks?\b/i, /\bthank you\b/i],
    weight: 1
  },

  goodbye: {
    keywords: ['bye', 'goodbye', 'see you', 'see ya', 'later', 'gotta go', 'catch you later', 'exit', 'quit'],
    patterns: [/\bbye+\b/i, /\bsee (you|ya)\b/i, /\bgotta go\b/i],
    weight: 2
  },

  help: {
    keywords: ['help', 'assist', 'support', 'guide me', 'stuck', 'confused'],
    patterns: [/\bhelp\b/i, /\bcan you assist\b/i],
    weight: 1
  },

  coding: {
    keywords: [
      'coding', 'code', 'programming', 'learn to code', 'learn coding',
      'become a programmer', 'developer', 'software development'
    ],
    patterns: [/\blearn (to )?cod(e|ing)\b/i, /\bprogramming\b/i, /\bbecome a (programmer|developer)\b/i],
    weight: 1
  },

  programming: {
    keywords: ['programming language', 'which language', 'best language', 'language to learn'],
    patterns: [/\bwhich (programming )?language\b/i, /\bbest language\b/i],
    weight: 1
  },

  web_development: {
    keywords: [
      'web development', 'web dev', 'website', 'frontend', 'front-end',
      'backend', 'back-end', 'full stack', 'fullstack', 'build a website'
    ],
    patterns: [/\bweb ?dev(elopment)?\b/i, /\bfull ?stack\b/i, /\bbuild a website\b/i],
    weight: 2
  },

  javascript: {
    keywords: [
      'javascript', 'js', 'ecmascript', 'learn javascript', 'javascript roadmap',
      'javascript course', 'how to learn js', 'node', 'nodejs', 'node.js'
    ],
    patterns: [/\bjavascript\b/i, /\bjs\b/i, /\bnode\.?js\b/i],
    weight: 2
  },

  python: {
    keywords: [
      'python', 'learn python', 'python roadmap', 'python course', 'pandas',
      'django', 'flask', 'numpy'
    ],
    patterns: [/\bpython\b/i, /\bdjango\b/i, /\bflask\b/i],
    weight: 2
  },

  java: {
    keywords: ['java', 'learn java', 'java roadmap', 'spring boot', 'jvm'],
    patterns: [/\bjava\b(?!script)/i, /\bspring boot\b/i],
    weight: 2
  },

  react: {
    keywords: ['react', 'reactjs', 'react.js', 'learn react', 'react roadmap', 'hooks', 'jsx'],
    patterns: [/\breact(\.js| ?js)?\b/i],
    weight: 2
  },

  html: {
    keywords: ['html', 'markup', 'learn html', 'what is html', 'html tags'],
    patterns: [/\bhtml\b/i],
    weight: 2
  },

  css: {
    keywords: ['css', 'stylesheet', 'styling', 'learn css', 'flexbox', 'css grid'],
    patterns: [/\bcss\b/i, /\bflexbox\b/i],
    weight: 2
  },

  career: {
    keywords: [
      'career', 'job', 'salary', 'resume', 'cv', 'get hired', 'get a job',
      'job opportunities', 'career path', 'career advice'
    ],
    patterns: [/\bcareer\b/i, /\bget (a )?job\b/i, /\bresume\b/i],
    weight: 1
  },

  learning: {
    keywords: [
      'learn', 'study', 'tutorial', 'course', 'roadmap', 'beginner',
      'i want to learn', 'teach me', 'how do i learn', 'how to learn'
    ],
    patterns: [/\bi want to learn\b/i, /\bteach me\b/i, /\bhow (do|to) (i )?learn\b/i, /\broadmap\b/i],
    weight: 1
  },

  projects: {
    keywords: [
      'project idea', 'project ideas', 'build a project', 'what should i build',
      'portfolio project', 'give me a project'
    ],
    patterns: [/\bproject idea/i, /\bwhat should i build\b/i, /\bbuild a project\b/i],
    weight: 2
  },

  interview: {
    keywords: [
      'interview', 'interview questions', 'technical interview', 'coding interview',
      'crack the interview', 'interview prep'
    ],
    patterns: [/\binterview\b/i],
    weight: 2
  },

  placement: {
    keywords: ['placement', 'placements', 'campus placement', 'internship', 'internships'],
    patterns: [/\bplacements?\b/i, /\binternships?\b/i],
    weight: 2
  },

  aptitude: {
    keywords: ['aptitude', 'quantitative', 'logical reasoning', 'reasoning test', 'aptitude test'],
    patterns: [/\baptitude\b/i, /\blogical reasoning\b/i],
    weight: 2
  },

  time: {
    keywords: ['what time is it', 'current time', 'tell me the time'],
    patterns: [/\bwhat time is it\b/i, /\bcurrent time\b/i],
    weight: 2
  },

  date: {
    keywords: ["what's the date", 'what is the date', "today's date", 'current date'],
    patterns: [/\bwhat('?s| is) the date\b/i, /\btoday'?s date\b/i],
    weight: 2
  },

  motivation: {
    keywords: [
      'motivate me', 'i feel like giving up', 'i want to give up', 'not motivated',
      'losing motivation', 'feeling demotivated', 'inspire me'
    ],
    patterns: [/\bmotivate me\b/i, /\bgiv(e|ing) up\b/i],
    weight: 2
  },

  casual_conversation: {
    keywords: [
      "i'm bored", 'im bored', 'bored', 'lets chat', "let's chat", 'just chatting',
      'how is your day', "what's new", 'small talk'
    ],
    patterns: [/\bbored\b/i, /\blet'?s chat\b/i],
    weight: 1
  },

  general_question: {
    keywords: ['what is', 'define', 'explain', 'meaning of', 'tell me about'],
    patterns: [/^\s*what is\b/i, /^\s*define\b/i, /^\s*explain\b/i],
    weight: 1
  }
};

module.exports = intents;
