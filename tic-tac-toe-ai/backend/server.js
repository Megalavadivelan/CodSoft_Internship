/**
 * server.js
 * ------------------------------------------------------
 * Entry point for the Tic Tac Toe AI backend.
 * Sets up Express, middleware, and mounts the game routes.
 * ------------------------------------------------------
 */

const express = require("express");
const cors = require("cors");
const gameRoutes = require("./routes/gameRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors()); // allow the frontend (different port) to call this API
app.use(express.json()); // parse incoming JSON request bodies

// --- Routes ---
app.use("/api/game", gameRoutes);

// Simple health check endpoint
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "Tic Tac Toe AI backend is running." });
});

// --- Fallback error handler ---
// Catches anything unexpected so the server never crashes silently.
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ success: false, error: "Internal server error." });
});

app.listen(PORT, () => {
  console.log(`Tic Tac Toe AI backend running on http://localhost:${PORT}`);
});
