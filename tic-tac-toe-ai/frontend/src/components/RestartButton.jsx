/**
 * RestartButton.jsx
 * Resets the game back to an empty board.
 */
function RestartButton({ onRestart }) {
  return (
    <button className="restart-btn" onClick={onRestart}>
      Restart Game
    </button>
  );
}

export default RestartButton;
