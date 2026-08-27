/**
 * gameLogic.js
 * ------------------------------------------------------
 * Pure helper functions that describe the rules of
 * Tic Tac Toe. These functions know nothing about the
 * AI - they only answer questions about a given board.
 * ------------------------------------------------------
 */

// All possible ways to win: 3 rows, 3 columns, 2 diagonals.
// Each entry holds the board indexes (0-8) that make a line.
const WINNING_COMBINATIONS = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal (top-left to bottom-right)
  [2, 4, 6], // diagonal (top-right to bottom-left)
];

/**
 * Returns the winning symbol ("X" or "O") if the board has a winner,
 * otherwise returns null.
 */
function getWinner(board) {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

/**
 * A board is "full" when every cell has been played (no empty strings left).
 */
function isBoardFull(board) {
  return board.every((cell) => cell !== "" && cell !== null);
}

/**
 * The game is over when someone has won OR the board is full (draw).
 */
function isGameOver(board) {
  return getWinner(board) !== null || isBoardFull(board);
}

/**
 * Returns an array of empty cell indexes, e.g. [0, 3, 4, 8]
 * These are the only legal moves for the current player.
 */
function getAvailableMoves(board) {
  const moves = [];
  for (let i = 0; i < board.length; i++) {
    if (board[i] === "" || board[i] === null) {
      moves.push(i);
    }
  }
  return moves;
}

/**
 * Basic validation to make sure the board sent by the client
 * actually looks like a Tic Tac Toe board.
 */
function isValidBoard(board) {
  if (!Array.isArray(board) || board.length !== 9) return false;
  return board.every((cell) => cell === "" || cell === "X" || cell === "O");
}

module.exports = {
  WINNING_COMBINATIONS,
  getWinner,
  isBoardFull,
  isGameOver,
  getAvailableMoves,
  isValidBoard,
};
