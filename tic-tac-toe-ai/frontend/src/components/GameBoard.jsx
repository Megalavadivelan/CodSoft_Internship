import Cell from "./Cell.jsx";

/**
 * GameBoard.jsx
 * Renders the 3x3 grid of cells. Cells are disabled entirely
 * whenever it isn't the human's turn, or the game has ended.
 */
function GameBoard({ board, onCellClick, disabled, winningLine }) {
  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe board">
      {board.map((value, index) => (
        <Cell
          key={index}
          value={value}
          disabled={disabled}
          isWinning={winningLine?.includes(index)}
          onClick={() => onCellClick(index)}
        />
      ))}
    </div>
  );
}

export default GameBoard;
