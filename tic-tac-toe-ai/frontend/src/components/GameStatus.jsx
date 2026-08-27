/**
 * GameStatus.jsx
 * Displays the current status line, e.g. "Your Turn",
 * "AI is Thinking...", "You Win!", "AI Wins!", "It's a Draw!"
 */
function GameStatus({ status }) {
  const isEndState = status === "You Win!" || status === "AI Wins!" || status === "It's a Draw!";

  return (
    <p className={`status ${isEndState ? "status--end" : ""}`} role="status" aria-live="polite">
      {status}
    </p>
  );
}

export default GameStatus;
