const intents = require('./intents');

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'am', 'i', 'you', 'to', 'of', 'in', 'on',
  'and', 'or', 'do', 'does', 'did', 'it', 'this', 'that', 'me', 'my', 'your',
  'for', 'with', 'about', 'can', 'could', 'would', 'should', 'please'
]);

function normalize(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s']/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractKeywords(normalizedText) {
  return normalizedText
    .split(' ')
    .filter((w) => w && !STOP_WORDS.has(w));
}


function scoreIntents(rawMessage) {
  const normalized = normalize(rawMessage);
  const scores = {};

  for (const [intentName, def] of Object.entries(intents)) {
    let score = 0;

    for (const kw of def.keywords) {
      if (normalized.includes(kw)) score += def.weight;
    }

    for (const pattern of def.patterns || []) {
      if (pattern.test(rawMessage)) score += def.weight * 2;
    }

    if (score > 0) scores[intentName] = score;
  }

  const ranked = Object.entries(scores)
    .map(([intent, score]) => ({ intent, score }))
    .sort((a, b) => b.score - a.score);

  return ranked;
}

function detectLevel(rawMessage) {
  const normalized = normalize(rawMessage);
  const beginnerPatterns = [
    'beginner', 'new to', 'newbie', 'just starting', 'never coded',
    'completely new', "don't know", 'dont know', 'no experience', 'from scratch'
  ];
  const experiencedPatterns = [
    'i know the basics', 'know basics', 'already know', 'experienced',
    'intermediate', 'i know javascript', 'i know python', 'comfortable with'
  ];

  if (beginnerPatterns.some((p) => normalized.includes(p))) return 'beginner';
  if (experiencedPatterns.some((p) => normalized.includes(p))) return 'experienced';
  return null;
}

function detectYesNo(rawMessage) {
  const normalized = normalize(rawMessage);
  const yes = ['yes', 'yeah', 'yep', 'sure', 'ok', 'okay', 'please', 'go ahead', 'yes please'];
  const no = ['no', 'nope', 'not now', 'nah', 'later'];
  if (yes.some((w) => normalized === w || normalized.startsWith(w + ' '))) return 'yes';
  if (no.some((w) => normalized === w || normalized.startsWith(w + ' '))) return 'no';
  return null;
}

module.exports = { normalize, extractKeywords, scoreIntents, detectLevel, detectYesNo };
