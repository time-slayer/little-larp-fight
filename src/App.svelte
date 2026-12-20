<script lang="ts">
  import GameBoard from './components/GameBoard.svelte'
  import { createInitialGameState, endTurn, moveUnit } from './lib/game'
  import type { GameState, GridCoordinate, Unit } from './types'

  let game: GameState = $state(createInitialGameState())
  let selectedUnitId = $state<string | null>(null)

  let selectedUnit = $derived(
    game.units.find((u) => u.instanceId === selectedUnitId) ?? null
  )

  function handleEndTurn() {
    endTurn(game)
    selectedUnitId = null
  }

  function handleUnitClick(unit: Unit) {
    if (unit.owner === game.currentPlayer) {
      selectedUnitId =
        selectedUnitId === unit.instanceId ? null : unit.instanceId
    }
  }

  function handleEmptyTileClick(tile: GridCoordinate) {
    if (selectedUnit && moveUnit(game, selectedUnit.instanceId, tile)) {
      selectedUnitId = null
    }
  }
</script>

<main
  class="h-screen bg-neutral-800 text-neutral-100 flex items-center justify-evenly gap-4"
>
  <aside>
    <h2 class="text-center mb-4">Turn: {game.currentPlayer}</h2>
    <button
      class="px-4 py-2 rounded-md bg-mauve-600 hover:bg-mauve-500 cursor-pointer"
      onclick={handleEndTurn}
      type="button"
    >
      End Turn
    </button>
  </aside>

  <GameBoard
    units={game.units}
    {selectedUnit}
    onUnitClick={handleUnitClick}
    onEmptyTileClick={handleEmptyTileClick}
  />

  <!-- TODO: reserved for future selected card inspector -->
  <aside></aside>
</main>
