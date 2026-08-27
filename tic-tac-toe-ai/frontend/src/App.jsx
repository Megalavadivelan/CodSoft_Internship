import { useState } from "react";
import GameBoard from "./components/GameBoard.jsx";
import GameStatus from "./components/GameStatus.jsx";
import RestartButton from "./components/RestartButton.jsx";
import { requestAiMove } from "./api/gameApi.js";
import { getWinner, getWinningLine, isBoardFull } from "./utils/gameLogic.js";
import "./App.css";

const HUMAN = "X";
const AI = "O";
const EMPTY_BOARD = Array(9).fill("");

function App() {
  const [board, setBoard] = useState(EMPTY_BOARD);
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const winner = getWinner(board);
  const winningLine = getWinningLine(board);
  const draw = !winner && isBoardFull(board);

  // Decide what status text to show based on current state.
  let status;
  if (winner === HUMAN) status = "You Win!";
  else if (winner === AI) status = "AI Wins!";
  else if (draw) status = "It's a Draw!";
  else if (isAiThinking) status = "AI is Thinking...";
  else status = "Your Turn";

  /**
   * Called whenever the human clicks an empty cell.
   * 1. Place X.
   * 2. Check whether the human just won or drew.
   * 3. If not, ask the backend for the AI's move (Minimax).
   * 4. Place O on the board.
   * 5. Check the result again.
   */
  async function handleCellClick(index) {
    if (gameOver || isAiThinking || board[index] !== "") return;

    setErrorMessage("");

    // Step 1: place the human's move.
    const boardAfterHuman = [...board];
    boardAfterHuman[index] = HUMAN;
    setBoard(boardAfterHuman);

    // Step 2: check for an immediate human win or draw.
    const humanWon = getWinner(boardAfterHuman);
    const boardFull = isBoardFull(boardAfterHuman);
    if (humanWon || boardFull) {
      setGameOver(true);
      return;
    }

    // Step 3-4: ask the backend (Minimax AI) for its move.
    setIsAiThinking(true);
    try {
      const data = await requestAiMove(boardAfterHuman, HUMAN, AI);

      if (data.success) {
        setBoard(data.board);

        // Step 5: check the result after the AI's move.
        const aiWon = getWinner(data.board);
        const finalFull = isBoardFull(data.board);
        if (aiWon || finalFull) {
          setGameOver(true);
        }
      } else {
        setErrorMessage(data.error || "The AI could not make a move. Please try again.");
      }
    } catch (error) {
      console.error("Failed to reach the backend:", error);
      setErrorMessage(
        "Couldn't reach the AI server. Make sure the backend is running on port 5000."
      );
    } finally {
      setIsAiThinking(false);
    }
  }

  function handleRestart() {
    setBoard(EMPTY_BOARD);
    setGameOver(false);
    setIsAiThinking(false);
    setErrorMessage("");
  }

  return (
    <div className="app">
      <header className="header">
        <h1>Tic Tac Toe AI</h1>
        <p className="subtitle">Human vs AI</p>
      </header>

      <div className="players">
        <span>
          You: <strong>X</strong>
        </span>
        <span className="divider">|</span>
        <span>
          AI: <strong>O</strong>
        </span>
      </div>

      <GameBoard
        board={board}
        onCellClick={handleCellClick}
        disabled={gameOver || isAiThinking}
        winningLine={winningLine}
      />

      <GameStatus status={status} />

      {errorMessage && <p className="error-message">{errorMessage}</p>}

      <RestartButton onRestart={handleRestart} />
    </div>
  );
}

export default App;
