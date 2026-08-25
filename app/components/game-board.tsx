import { BOARD_CONFIG, generateBoardCoordinates } from "@/lib/game";

export function GameBoard() {
  const boardTiles = generateBoardCoordinates();

  return (
    <div
      className="grid gap-2 p-4 rounded-xl"
      style={{
        gridTemplateColumns: `repeat(${BOARD_CONFIG.columns}, minmax(0, 1fr))`
      }}
    >
      {boardTiles.map((tile) => (
        <div
          key={`${tile.x}-${tile.y}`}
          className="w-24 h-40 bg-neutral-800 border-2 border-neutral-700 rounded-lg flex items-center justify-center relative shadow-inner"
        >
          <span className="text-xs font-mono font-bold text-neutral-600 opacity-50">
            {tile.x},{tile.y}
          </span>
        </div>
      ))}
    </div>
  );
}
