<script lang="ts">
  import GameBoard from './components/GameBoard.svelte'
  import {
    attackUnit,
    createInitialGameState,
    endTurn,
    getValidAttacks,
    moveUnit,
  } from './lib/game'
  import type { GameState, Position, Unit } from './types'

  let game: GameState = $state(createInitialGameState())
  let selectedUnitId = $state<string | null>(null)

  let selectedUnit = $derived(
    game.units.find((u) => u.id === selectedUnitId) ?? null
  )

  function handleEndTurn() {
    endTurn(game)
    selectedUnitId = null
  }

  function handleReset() {
    game = createInitialGameState()
    selectedUnitId = null
  }

  function handleUnitClick(unit: Unit) {
    if (game.winner) return

    if (unit.owner === game.currentPlayer) {
      selectedUnitId = selectedUnitId === unit.id ? null : unit.id
      return
    }

    if (selectedUnit && attackUnit(game, selectedUnit.id, unit.id)) {
      selectedUnitId = null
    }
  }

  function handleEmptyTileClick(tile: Position) {
    if (selectedUnit && moveUnit(game, selectedUnit.id, tile)) {
      if (getValidAttacks(selectedUnit, game.units).length === 0) {
        selectedUnitId = null
      }
    }
  }
</script>

<main
  class="h-screen bg-neutral-800 text-neutral-100 grid grid-cols-[1fr_auto_1fr] items-center justify-items-center gap-4"
>
  <aside class="flex flex-col items-center gap-4">
    {#if game.winner}
      <h2
        class="text-lg font-semibold uppercase {game.winner === 'p1'
          ? 'text-sky-400'
          : 'text-violet-400'}"
      >
        {game.winner} wins!
      </h2>
      <button
        type="button"
        onclick={handleReset}
        class="px-4 py-2 rounded-md bg-emerald-800 hover:bg-emerald-700 cursor-pointer"
      >
        Play Again
      </button>
    {:else}
      <h2
        class={game.currentPlayer === 'p1' ? 'text-sky-400' : 'text-violet-400'}
      >
        Turn: {game.currentPlayer}
      </h2>
      <button
        type="button"
        onclick={handleEndTurn}
        class="px-4 py-2 rounded-md bg-mauve-600 hover:bg-mauve-500 cursor-pointer"
      >
        End Turn
      </button>
    {/if}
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
