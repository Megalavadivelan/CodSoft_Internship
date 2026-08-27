/**
 * utils/gameLogic.js
 * ------------------------------------------------------
 * Client-side copy of the win/draw rules. The backend is
 * the authority on AI move selection, but the frontend
 * needs to know instantly (without a network round-trip)
 * whether a move just won or drew the game, so it can
 * update the status text and stop further clicks.
 * ------------------------------------------------------
 */

export const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

/** Returns "X", "O", or null. */
export function getWinner(board) {
  for (const [a, b, c] of WINNING_COMBINATIONS) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return null;
}

/** True once every cell has been played. */
export function isBoardFull(board) {
  return board.every((cell) => cell !== "");
}

/**
 * Returns the array of 3 indexes that make up the winning line,
 * or null if there is no winner yet. Used to highlight the
 * winning cells in the UI.
 */
export function getWinningLine(board) {
  for (const combo of WINNING_COMBINATIONS) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
}
