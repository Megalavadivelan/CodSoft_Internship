# RuleBot AI — Rule-Based Conversational Chatbot

A polished, modern chatbot web app built for the **"Chatbot with Rule-Based Responses"** internship task —
but engineered to feel like a real conversational product instead of a fixed Q&A bot.

No external AI/LLM APIs are used anywhere. All "intelligence" comes from **keyword/pattern matching,
intent scoring, and a conversation-state machine** running entirely in plain JavaScript.

---

## ✨ Highlights

- **Intent detection with scoring**, not `if (message === "hello")` — dozens of keyword/regex
  patterns per intent, matched with a simple confidence score.
- **Conversation memory / state machine** — the bot remembers topic, technology, skill level and
  what it's waiting for next (e.g. "beginner or experienced?").
- **Knowledge base** for common beginner tech questions ("What is HTML?", "What is Python?"...).
- **Smart, rotating fallback system** — never repeats "Sorry, I don't understand."
- **Premium dark blue + pink + black neon UI**, animated background, glassmorphism, typing indicator,
  quick suggestions, help modal, and full mobile responsiveness.
- **Chat history persisted in `localStorage`** with a confirm-before-clear button.
- **Friendly error handling** if the backend is unreachable — no raw stack traces shown to the user.

---

## 📁 Project Structure

```
rule-based-chatbot/
│
├── frontend/                     # React + Vite app
│   ├── src/
│   │   ├── components/
│   │   │   ├── AnimatedBackground.jsx
│   │   │   ├── BotAvatar.jsx
│   │   │   ├── ChatHeader.jsx
│   │   │   ├── ConfirmClearModal.jsx
│   │   │   ├── HelpModal.jsx
│   │   │   ├── InputArea.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   ├── QuickSuggestions.jsx
│   │   │   ├── TypingIndicator.jsx
│   │   │   └── WelcomeScreen.jsx
│   │   ├── hooks/
│   │   │   ├── useChat.js
│   │   │   └── useLocalStorage.js
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── constants.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/                      # Node.js + Express API
│   ├── chatbot/
│   │   ├── intents.js            # intent → keywords/regex/weights
│   │   ├── rules.js              # normalize / tokenize / score intents
│   │   ├── responses.js          # response banks, knowledge base, fallbacks
│   │   ├── contextManager.js     # per-session conversation memory
│   │   └── chatbotEngine.js      # the rule-engine pipeline
│   ├── controllers/
│   │   └── chatbotController.js
│   ├── routes/
│   │   └── chatbotRoutes.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

---

## 🚀 Installation & Running

### 1. Backend

```bash
cd backend
npm install
npm start          # or: npm run dev  (with nodemon, auto-restart)
```

The API runs at **http://localhost:5000** by default (configurable via `backend/.env`).

Health check: `GET http://localhost:5000/api/health`

### 2. Frontend

Open a **second terminal**:

```bash
cd frontend
npm install
npm run dev
```

The app runs at **http://localhost:5173**.

> If your backend runs somewhere other than `http://localhost:5000/api`, create a
> `frontend/.env` file with:
> ```
> VITE_API_URL=http://your-backend-host:PORT/api
> ```

---

## 🧠 How the Rule Engine Works

Every message goes through this pipeline (`chatbot/chatbotEngine.js`):

```
User Message
   → normalize()            lowercase, strip punctuation, collapse whitespace
   → extractKeywords()      tokenize, drop stop words
   → scoreIntents()         score every intent by keyword/regex hits
   → check conversation context   (state machine takes priority over a fresh
                                    intent match when the bot is mid-conversation,
                                    e.g. waiting to hear "beginner or experienced?")
   → select response         static bank, knowledge base, or state-driven reply
   → generate follow-up      many replies end with a targeted follow-up question
   → return { reply, intent, conversationState }
```

**Intent scoring** (`chatbot/rules.js` + `chatbot/intents.js`): each intent has a list of
keywords and regex patterns. A keyword hit adds `weight` points; a regex hit adds `weight * 2`
points (regex matches are stronger evidence, e.g. `/^\s*(hi+|hey+)\b/i` for greetings). The
highest-scoring intent above a small confidence threshold wins. This is what lets many phrasings
("hi", "hey there", "good morning", "hello bot") all resolve to the same `greeting` intent, instead
of requiring an exact string match.

**Fallback strategy**: if nothing scores high enough, the bot picks a **random** message from a
pool of 5 different fallback phrasings (`chatbot/responses.js`), so it never sounds like a broken
record.

---

## 🔄 How Conversation Context Works

`chatbot/contextManager.js` keeps an in-memory object **per session** (no database needed):

```js
{
  previousMessage, previousReply,
  currentIntent,
  topic,        // e.g. "programming"
  technology,   // e.g. "python"
  level,        // "beginner" | "experienced"
  state,        // e.g. "learning_python_beginner"
  awaiting      // what kind of answer the bot expects next, e.g. "level"
}
```

The frontend generates a random `sessionId` on first load and stores it in `localStorage`, so the
backend can distinguish between users/tabs without any login system.

When a message arrives, the engine first checks `ctx.awaiting`:
- `"technology"` → is the user naming a language/stack? (`Python`, `React`, ...)
- `"level"` → is the user saying beginner/experienced? (`detectLevel()` in `rules.js`)
- `"roadmap_confirm"` → is the user saying yes/no? (`detectYesNo()` in `rules.js`)

Only if none of those context-specific checks match does the engine fall back to fresh intent
detection — this is what produces the multi-turn flow described in the assignment:

```
User: Hi
Bot:  Hey! 👋 How can I help you today?
User: I want to learn coding.
Bot:  Awesome! 💻 What would you like to learn — Web Development, Python, Java, JavaScript, or something else?
User: Python
Bot:  Great choice! 🐍 Are you a complete beginner or do you already know the basics?
User: I'm completely new.
Bot:  Perfect! I recommend starting with variables, data types, operators, conditions and loops...
      Would you like a beginner roadmap?
```

---

## 🗂 Supported Intents

`greeting`, `introduction`, `bot_identity`, `capabilities`, `how_are_you`, `thanks`, `goodbye`,
`help`, `coding`, `programming`, `web_development`, `javascript`, `python`, `java`, `react`,
`html`, `css`, `career`, `learning`, `projects`, `interview`, `placement`, `aptitude`,
`general_question` (backed by a knowledge base: HTML, CSS, JavaScript, Python, Java, React,
Node.js, API, Git, SQL, Algorithms, AI), `time`, `date`, `motivation`, `casual_conversation`,
`unknown` (smart fallback).

---

## 🧪 Testing Examples

Try these in the chat UI (or via `POST /api/chat`):

| You type | Expect |
|---|---|
| `hey there` / `good morning` / `yo` | A varied greeting |
| `what can you do?` | Capabilities summary |
| `I want to learn coding` | "Which technology..." → follow-up flow |
| `Python` (after the above) | Python intro + "beginner or experienced?" |
| `I'm completely new` | Roadmap teaser + "Would you like a beginner roadmap?" |
| `yes` | The actual roadmap |
| `What is React?` | Instant knowledge-base definition (skips the roadmap flow) |
| `give me a project idea` | Project suggestions |
| `I'm bored` | Casual conversation nudge |
| `thanks` / `bye` | Polite close |
| `asdkjhaslkdj` | A rotating fallback message (never the same twice in a row) |

### Example raw API call

```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"sessionId": "demo-1", "message": "I want to learn Python"}'
```

```json
{
  "reply": "Great choice! 🐍 Python is beginner-friendly and used everywhere from web apps to AI. Are you a complete beginner or do you already know the basics?",
  "intent": "python",
  "conversationState": "learning_python",
  "context": { "topic": "programming", "technology": "python", "level": null }
}
```

To reset a session's memory: `POST /api/reset` with `{ "sessionId": "demo-1" }`.

---

## 🎨 Design Notes

- **Theme**: deep black + navy/midnight blue + electric blue + neon pink, with a soft neon glow
  on borders, buttons, and the bot avatar's pulsing ring.
- **Background**: CSS-only animated grid, two/three blurred gradient "blobs" drifting slowly, and a
  handful of floating glowing particles — all pure CSS `@keyframes`, no heavy 3D/canvas libraries,
  so it stays smooth on low-end devices. `prefers-reduced-motion` is respected.
- **Typography**: Space Grotesk for display/headings, Inter for body text.
- Fully responsive: on mobile the chat takes the full screen, suggestion chips scroll
  horizontally, and modals fit within the viewport.

---

## ✅ What Was Checked Before Delivery

- All imports resolve; `npm run build` completes with no errors.
- Backend endpoints (`/api/chat`, `/api/reset`, `/api/health`) manually tested end-to-end via curl
  and a full sample conversation.
- No hardcoded exact-match-only rules — every intent uses multiple keywords/regex patterns.
- Frontend gracefully shows a friendly banner (not a raw error) if the backend is unreachable.
- Chat history persists across refresh via `localStorage`; "Clear conversation" asks for confirmation.
- CORS is enabled on the backend for local development.
