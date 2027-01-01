<script lang="ts">
  import CardInspector from './components/CardInspector.svelte'
  import CardPreview from './components/CardPreview.svelte'
  import GameBoard from './components/GameBoard.svelte'
  import SandboxControls, {
    type SandboxTool,
  } from './components/SandboxControls.svelte'
  import type { TileState } from './components/Tile.svelte'
  import type { CardId } from './lib/cards'
  import {
    activateAbility,
    attackUnit,
    canActivateAbility,
    canStartGame,
    createGameState,
    endTurn,
    getAttackRange,
    getValidAttacks,
    getValidMoves,
    moveUnit,
    placeUnit,
    removeUnit,
    snapshotSetup,
    teleportUnit,
    toPositionKeySet,
  } from './lib/game'
  import { loadSetup, saveSetup } from './lib/storage'
  import type { PlayerId, Position, Unit, UnitPlacement } from './types'

  let mode = $state<'menu' | 'play' | 'setup'>('menu')
  let savedSetup: UnitPlacement[] = loadSetup()
  let game = $state(createGameState(savedSetup))
  let selectedUnitId = $state<string | null>(null)

  // Sandbox
  let sandboxTool = $state<SandboxTool>('place')
  let previewCardId = $state<CardId>('knight')
  let previewCardOwner = $state<PlayerId>('p1')

  const canStart = $derived(canStartGame(game.units))

  const selectedUnit = $derived(
    game.units.find((u) => u.id === selectedUnitId) ?? null
  )

  function handleEndTurn() {
    endTurn(game)
    selectedUnitId = null
  }

  function handleReset() {
    game = createGameState(savedSetup)
    selectedUnitId = null
  }

  function handleStartGame() {
    if (!canStart) return

    if (mode === 'setup') {
      savedSetup = snapshotSetup(game.units)
      saveSetup(savedSetup)
      game = createGameState(savedSetup)
    }

    mode = 'play'
    selectedUnitId = null
  }

  function handleOpenSandbox() {
    mode = 'setup'
    selectedUnitId = null
  }

  function handleSelectTool(tool: SandboxTool) {
    sandboxTool = tool
    selectedUnitId = null
  }

  // --- Play mode ---
  const EMPTY_KEY_SET: ReadonlySet<string> = new Set()
  const validMoveKeys = $derived(
    selectedUnit
      ? toPositionKeySet(getValidMoves(selectedUnit, game.units))
      : EMPTY_KEY_SET
  )
  const attackRangeKeys = $derived(
    selectedUnit
      ? toPositionKeySet(getAttackRange(selectedUnit))
      : EMPTY_KEY_SET
  )
  const validAttackKeys = $derived(
    selectedUnit
      ? toPositionKeySet(getValidAttacks(selectedUnit, game.units))
      : EMPTY_KEY_SET
  )

  function getPlayTileState(pos: string, unit?: Unit): TileState {
    if (unit && unit.id === selectedUnit?.id) return 'selected'
    if (validMoveKeys.has(pos)) return 'move'
    if (validAttackKeys.has(pos)) return 'attack'
    return 'idle'
  }

  function handlePlayUnitClick(unit: Unit) {
    if (game.winner) return

    if (unit.owner === game.currentPlayer) {
      selectedUnitId = selectedUnitId === unit.id ? null : unit.id
      return
    }

    if (selectedUnit && attackUnit(game, selectedUnit.id, unit.id)) {
      if (getValidAttacks(selectedUnit, game.units).length === 0) {
        selectedUnitId = null
      }
    }
  }

  function handlePlayEmptyTileClick(tile: Position) {
    if (selectedUnit && moveUnit(game, selectedUnit.id, tile)) {
      if (getValidAttacks(selectedUnit, game.units).length === 0) {
        selectedUnitId = null
      }
    }
  }

  // --- Sandbox mode ---
  function getSetupTileState(unit?: Unit): TileState {
    if (sandboxTool === 'place') return 'place'
    if (sandboxTool === 'remove') return unit ? 'remove' : 'idle'
    if (sandboxTool === 'move') {
      if (unit && unit.id === selectedUnit?.id) return 'selected'
      return !unit && selectedUnit ? 'place' : 'idle'
    }
    return 'idle'
  }

  function handleSetupUnitClick(unit: Unit) {
    if (sandboxTool === 'place') {
      placeUnit(game, {
        cardId: previewCardId,
        owner: previewCardOwner,
        pos: unit.pos,
      })
    } else if (sandboxTool === 'remove') {
      removeUnit(game, unit.id)
    } else if (sandboxTool === 'move') {
      if (!selectedUnit) {
        selectedUnitId = unit.id
      } else if (selectedUnit.id === unit.id) {
        selectedUnitId = null
      } else {
        teleportUnit(game, selectedUnit.id, unit.pos)
        selectedUnitId = null
      }
    }
  }

  function handleSetupEmptyTileClick(tile: Position) {
    if (sandboxTool === 'place') {
      placeUnit(game, {
        cardId: previewCardId,
        owner: previewCardOwner,
        pos: tile,
      })
    } else if (sandboxTool === 'move') {
      if (selectedUnit) {
        teleportUnit(game, selectedUnit.id, tile)
        selectedUnitId = null
      }
    }
  }

  // --- Handlers ---
  function getTileState(pos: string, unit?: Unit): TileState {
    if (mode === 'play') return getPlayTileState(pos, unit)
    if (mode === 'setup') return getSetupTileState(unit)
    return 'idle'
  }

  function handleUnitClick(unit: Unit) {
    if (mode === 'play') handlePlayUnitClick(unit)
    else if (mode === 'setup') handleSetupUnitClick(unit)
  }

  function handleEmptyTileClick(tile: Position) {
    if (mode === 'play') handlePlayEmptyTileClick(tile)
    else if (mode === 'setup') handleSetupEmptyTileClick(tile)
  }
</script>

<main
  class="h-screen bg-neutral-800 text-neutral-100 grid grid-cols-[1fr_auto_1fr] items-center justify-items-center gap-4"
>
  <aside class="w-44 flex flex-col items-center gap-4">
    {#if mode === 'menu'}
      <h1 class="uppercase tracking-wider">Little Larp Fight</h1>
      <div class="w-full flex flex-col gap-4">
        <button
          type="button"
          disabled={!canStart}
          onclick={handleStartGame}
          class="px-4 py-2 rounded-md bg-emerald-800 enabled:hover:bg-emerald-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          Play
        </button>
        <button
          type="button"
          onclick={handleOpenSandbox}
          class="px-4 py-2 rounded-md border border-neutral-600 hover:bg-neutral-700 cursor-pointer"
        >
          Edit
        </button>
      </div>
    {:else if mode === 'play'}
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
          class={game.currentPlayer === 'p1'
            ? 'text-sky-400'
            : 'text-violet-400'}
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
    {:else if mode === 'setup'}
      <SandboxControls
        activeTool={sandboxTool}
        {canStart}
        onSelectTool={handleSelectTool}
        onPlay={handleStartGame}
      />
    {/if}
  </aside>

  <GameBoard
    units={game.units}
    disabled={mode === 'menu'}
    {getTileState}
    attackRangeKeys={mode === 'play' ? attackRangeKeys : EMPTY_KEY_SET}
    onUnitClick={handleUnitClick}
    onEmptyTileClick={handleEmptyTileClick}
  />

  <aside>
    {#if mode === 'play' && selectedUnit}
      <CardInspector
        unit={selectedUnit}
        canActivateAbility={canActivateAbility(game, selectedUnit)}
        onActivateAbility={() => activateAbility(game, selectedUnit.id)}
      />
    {:else if mode === 'setup'}
      <CardPreview
        cardId={previewCardId}
        owner={previewCardOwner}
        onSelectCard={(cardId) => (previewCardId = cardId)}
        onSelectOwner={(owner) => (previewCardOwner = owner)}
      />
    {/if}
  </aside>
</main>
