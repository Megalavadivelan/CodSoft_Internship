/**
 * minimax.js
 * ------------------------------------------------------
 * This file contains the AI "brain" for Tic Tac Toe.
 *
 * The Minimax algorithm makes the AI unbeatable by
 * simulating every possible way the rest of the game
 * could unfold, assuming:
 *   - The AI always picks the move that is BEST for itself
 *     (it tries to MAXIMIZE its score).
 *   - The human always picks the move that is WORST for the AI
 *     (it tries to MINIMIZE the AI's score - i.e. plays perfectly).
 *
 * By exploring every branch of this "game tree", the AI can
 * always find the move that guarantees the best possible
 * outcome, even against a perfect human opponent. That is
 * why the AI can never be beaten - at worst, it draws.
 *
 * Alpha-Beta pruning is an optimization on top of Minimax.
 * It skips branches of the game tree that could not possibly
 * change the final decision, so the AI thinks faster without
 * changing the result.
 * ------------------------------------------------------
 */

const { getWinner, isBoardFull, getAvailableMoves } = require("./gameLogic");

/**
 * Assigns a numeric score to a finished (or in-progress) board,
 * from the AI's point of view.
 *
 *   AI wins    -> positive score (better when found sooner: 10 - depth)
 *   Human wins -> negative score (worse when found sooner: depth - 10)
 *   Draw       -> 0
 *
 * "depth" is how many moves deep into the future we simulated.
 * Preferring shallower wins (and delaying losses) makes the AI
 * play the fastest winning move, and the slowest losing move.
 */
function scoreBoard(board, depth, aiSymbol, humanSymbol) {
  const winner = getWinner(board);
  if (winner === aiSymbol) return 10 - depth;
  if (winner === humanSymbol) return depth - 10;
  return 0; // draw
}

/**
 * The core recursive Minimax function with Alpha-Beta pruning.
 *
 * @param {string[]} board        current simulated board
 * @param {number}   depth        how deep we are in the simulation
 * @param {boolean}  isMaximizing true when it's the AI's turn (maximize score)
 * @param {string}   aiSymbol     the AI's symbol, e.g. "O"
 * @param {string}   humanSymbol  the human's symbol, e.g. "X"
 * @param {number}   alpha        best score the maximizer can guarantee so far
 * @param {number}   beta         best score the minimizer can guarantee so far
 * @returns {number} the best achievable score for the current board state
 */
function minimax(board, depth, isMaximizing, aiSymbol, humanSymbol, alpha, beta) {
  const winner = getWinner(board);

  // Base case: the game has ended in this simulated branch.
  if (winner || isBoardFull(board)) {
    return scoreBoard(board, depth, aiSymbol, humanSymbol);
  }

  const availableMoves = getAvailableMoves(board);

  if (isMaximizing) {
    // AI's turn: try to get the highest possible score.
    let bestScore = -Infinity;
    for (const move of availableMoves) {
      board[move] = aiSymbol; // simulate the move
      const score = minimax(board, depth + 1, false, aiSymbol, humanSymbol, alpha, beta);
      board[move] = ""; // undo the move (backtrack)

      bestScore = Math.max(bestScore, score);
      alpha = Math.max(alpha, score);

      // Alpha-Beta pruning: the minimizer will never let this branch happen,
      // so stop exploring further moves at this level.
      if (beta <= alpha) break;
    }
    return bestScore;
  } else {
    // Human's turn (simulated as playing perfectly): minimize the AI's score.
    let bestScore = Infinity;
    for (const move of availableMoves) {
      board[move] = humanSymbol; // simulate the move
      const score = minimax(board, depth + 1, true, aiSymbol, humanSymbol, alpha, beta);
      board[move] = ""; // undo the move (backtrack)

      bestScore = Math.min(bestScore, score);
      beta = Math.min(beta, score);

      // Alpha-Beta pruning: the maximizer will never let this branch happen,
      // so stop exploring further moves at this level.
      if (beta <= alpha) break;
    }
    return bestScore;
  }
}

/**
 * Finds the best move for the AI on the given board.
 *
 * Loops over every available cell, simulates placing the AI's
 * symbol there, and asks Minimax how good that resulting
 * position is. The move with the highest score wins.
 *
 * @param {string[]} board       current board (9 cells)
 * @param {string}   aiSymbol    e.g. "O"
 * @param {string}   humanSymbol e.g. "X"
 * @returns {number} index (0-8) of the best move, or -1 if no moves are available
 */
function getBestMove(board, aiSymbol, humanSymbol) {
  let bestScore = -Infinity;
  let bestMove = -1;

  const availableMoves = getAvailableMoves(board);

  for (const move of availableMoves) {
    board[move] = aiSymbol; // simulate the move
    const score = minimax(board, 0, false, aiSymbol, humanSymbol, -Infinity, Infinity);
    board[move] = ""; // undo the move (backtrack)

    if (score > bestScore) {
      bestScore = score;
      bestMove = move;
    }
  }

  return bestMove;
}

module.exports = { getBestMove, minimax, scoreBoard };
