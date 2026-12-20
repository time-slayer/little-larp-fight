<script lang="ts">
  import Card from './Card.svelte'
  import {
    BOARD_CONFIG,
    BOARD_TILES,
    getValidMoves,
    indexUnitsByPosition,
    toCoordinateKey,
  } from '../lib/game'
  import type { GridCoordinate, Unit } from '../types'

  let {
    units,
    selectedUnit,
    onUnitClick,
    onEmptyTileClick,
  }: {
    units: Unit[]
    selectedUnit: Unit | null
    onUnitClick: (unit: Unit) => void
    onEmptyTileClick: (tile: GridCoordinate) => void
  } = $props()

  let unitByPos = $derived(indexUnitsByPosition(units))

  const validMoveKeys = $derived(
    new Set(
      selectedUnit
        ? getValidMoves(selectedUnit, units).map((tile) =>
            toCoordinateKey(tile.x, tile.y)
          )
        : []
    )
  )
</script>

<section
  class="p-4 grid gap-2 max-h-full overflow-y-auto"
  style="grid-template-columns: repeat({BOARD_CONFIG.columns}, minmax(0, 1fr));"
>
  {#each BOARD_TILES as tile}
    {@const pos = toCoordinateKey(tile.x, tile.y)}
    {@const unit = unitByPos.get(pos)}
    {@const isSelected = unit && unit.instanceId === selectedUnit?.instanceId}
    {@const isValidMove = validMoveKeys.has(pos)}
    <div
      class="w-30 h-40 border rounded-md transition-colors {isSelected
        ? 'border-amber-400 bg-neutral-700'
        : isValidMove
          ? 'border-emerald-400 bg-emerald-900/10 hover:bg-emerald-900/50'
          : unit
            ? 'border-neutral-400 hover:bg-neutral-700'
            : 'border-neutral-400'}"
    >
      {#if unit}
        <Card {unit} onclick={() => onUnitClick(unit)} />
      {:else}
        <button
          type="button"
          onclick={() => onEmptyTileClick(tile)}
          class="w-full h-full text-center {isValidMove
            ? 'cursor-pointer'
            : ''}"
        >
          {tile.x}, {tile.y}
        </button>
      {/if}
    </div>
  {/each}
</section>
