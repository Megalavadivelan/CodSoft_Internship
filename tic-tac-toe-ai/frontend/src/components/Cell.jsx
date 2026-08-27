/**
 * Cell.jsx
 * A single square on the board. Purely presentational -
 * it just reports clicks back up to GameBoard.
 */
function Cell({ value, onClick, disabled, isWinning }) {
  return (
    <button
      className={`cell ${value ? `cell--${value.toLowerCase()}` : ""} ${
        isWinning ? "cell--winning" : ""
      }`}
      onClick={onClick}
      disabled={disabled || Boolean(value)}
      aria-label={value ? `Cell occupied by ${value}` : "Empty cell"}
    >
      {value}
    </button>
  );
}

export default Cell;
