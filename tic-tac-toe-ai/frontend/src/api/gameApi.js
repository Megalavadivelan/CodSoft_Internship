/**
 * gameApi.js
 * ------------------------------------------------------
 * Small wrapper around Axios for talking to the backend.
 * Keeping API calls in one place makes it easy to change
 * the backend URL or error handling in a single spot.
 * ------------------------------------------------------
 */

import axios from "axios";

// In development, Vite's proxy (see vite.config.js) forwards "/api"
// requests to the backend running on http://localhost:5000.
const api = axios.create({
  baseURL: "/api/game",
  timeout: 5000,
});

/**
 * Sends the current board to the backend and asks for the AI's move.
 * @param {string[]} board - 9-cell array, e.g. ["X","","","","O","","","",""]
 * @param {string} player  - the human's symbol, e.g. "X"
 * @param {string} ai      - the AI's symbol, e.g. "O"
 * @returns {Promise<{move: number, board: string[]}>}
 */
export async function requestAiMove(board, player, ai) {
  const response = await api.post("/move", { board, player, ai });
  return response.data;
}

/**
 * Asks the backend for a fresh, empty board.
 * (The frontend could also just build this locally, but calling the
 * backend keeps the "reset" flow consistent with the rest of the API.)
 */
export async function requestReset() {
  const response = await api.post("/reset");
  return response.data;
}

export default api;
