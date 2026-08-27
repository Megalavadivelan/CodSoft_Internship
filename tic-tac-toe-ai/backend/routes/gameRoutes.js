/**
 * gameRoutes.js
 * ------------------------------------------------------
 * Defines the API endpoints related to the game and
 * wires them up to their controller functions.
 * ------------------------------------------------------
 */

const express = require("express");
const router = express.Router();
const { makeMove, resetGame } = require("../controllers/gameController");

// POST /api/game/move  -> calculate and return the AI's move
router.post("/move", makeMove);

// POST /api/game/reset -> return a fresh, empty board
router.post("/reset", resetGame);

module.exports = router;
