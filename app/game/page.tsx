import { GameBoard } from "@/components/game-board";

export default function Game() {
  return (
    <main className="flex justify-around">
      <div>
        <h2>Turn</h2>
        <span>Player 1</span>
      </div>
      <GameBoard />
      <div>
        <h2>Game Stage</h2>
        <span>Moving</span>
        <span>Attack</span>
      </div>
    </main>
  );
}
