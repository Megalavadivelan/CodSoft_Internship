export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const QUICK_SUGGESTIONS = [
  { icon: '✨', label: 'What can you do?', message: 'What can you do?' },
  { icon: '💻', label: 'Help me learn coding', message: 'I want to learn coding' },
  { icon: '🐍', label: 'Tell me about Python', message: 'Tell me about Python' },
  { icon: '⚛️', label: 'What is React?', message: 'What is React?' },
  { icon: '🎯', label: 'Give me a learning roadmap', message: 'Give me a learning roadmap' },
  { icon: '💡', label: 'Give me a project idea', message: 'Give me a project idea' }
];

export const HELP_TOPICS = [
  'Say hello',
  'Ask about programming',
  'Ask about Python, JavaScript, Java, React, HTML or CSS',
  'Ask for project ideas',
  'Ask for learning guidance / a roadmap',
  'Ask career, interview or placement questions',
  'Have a casual conversation'
];

export const STORAGE_KEYS = {
  MESSAGES: 'rulebot_messages',
  SESSION_ID: 'rulebot_session_id'
};

export const MAX_MESSAGE_LENGTH = 500;
