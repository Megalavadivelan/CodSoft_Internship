/**
 * gameController.js
 * ------------------------------------------------------
 * Handles the request/response side of the game API.
 * The actual "thinking" is delegated to the minimax
 * service; this file is mostly about validating input
 * and shaping the JSON response.
 * ------------------------------------------------------
 */

const { getBestMove } = require("../services/minimax");
const { isValidBoard, isGameOver, getAvailableMoves } = require("../services/gameLogic");

/**
 * POST /api/game/move
 *
 * Expects: { board: string[9], player: "X", ai: "O" }
 * Returns: { success: true, move: number, board: string[9] }
 *
 * Takes the current board (after the human has already played X),
 * runs Minimax to find the AI's best possible move, places it,
 * and returns the updated board.
 */
function makeMove(req, res) {
  try {
    const { board, ai, player } = req.body;

    // --- Validate the incoming request ---
    if (!isValidBoard(board)) {
      return res.status(400).json({
        success: false,
        error: "Invalid board. Expected an array of 9 cells containing '', 'X', or 'O'.",
      });
    }

    const aiSymbol = ai === "X" || ai === "O" ? ai : "O";
    const humanSymbol = player === "X" || player === "O" ? player : "X";

    if (aiSymbol === humanSymbol) {
      return res.status(400).json({
        success: false,
        error: "'player' and 'ai' must use different symbols.",
      });
    }

    // If the game already ended, there's nothing for the AI to do.
    if (isGameOver(board)) {
      return res.status(400).json({
        success: false,
        error: "The game is already over. Start a new game to continue.",
      });
    }

    // Safety check: make sure there's actually a free cell to play.
    const availableMoves = getAvailableMoves(board);
    if (availableMoves.length === 0) {
      return res.status(400).json({
        success: false,
        error: "No available moves left on the board.",
      });
    }

    // --- Ask Minimax for the best possible move ---
    const bestMoveIndex = getBestMove([...board], aiSymbol, humanSymbol);

    const updatedBoard = [...board];
    updatedBoard[bestMoveIndex] = aiSymbol;

    return res.status(200).json({
      success: true,
      move: bestMoveIndex,
      board: updatedBoard,
    });
  } catch (error) {
    console.error("Error in makeMove:", error);
    return res.status(500).json({
      success: false,
      error: "Something went wrong while calculating the AI move.",
    });
  }
}

/**
 * POST /api/game/reset
 *
 * Returns a brand new, empty board. The frontend is the source
 * of truth for game state between moves, so this endpoint mainly
 * exists to give the frontend a consistent shape to reset to,
 * and a place to hook in future server-side session logic if needed.
 */
function resetGame(req, res) {
  const emptyBoard = Array(9).fill("");
  return res.status(200).json({
    success: true,
    board: emptyBoard,
  });
}

module.exports = { makeMove, resetGame };
