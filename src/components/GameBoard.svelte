<script lang="ts">
  import Card from './Card.svelte'
  import {
    BOARD_CONFIG,
    BOARD_TILES,
    getAttackRange,
    getValidAttacks,
    getValidMoves,
    indexUnitsByPosition,
    toCoordinateKey,
    toPositionKeySet,
  } from '../lib/game'
  import type { Position, Unit } from '../types'

  const EMPTY_KEY_SET: ReadonlySet<string> = new Set()

  let {
    units,
    selectedUnit,
    onUnitClick,
    onEmptyTileClick,
  }: {
    units: Unit[]
    selectedUnit: Unit | null
    onUnitClick: (unit: Unit) => void
    onEmptyTileClick: (tile: Position) => void
  } = $props()

  let unitByPos = $derived(indexUnitsByPosition(units))

  const validMoveKeys = $derived(
    selectedUnit
      ? toPositionKeySet(getValidMoves(selectedUnit, units))
      : EMPTY_KEY_SET
  )

  const attackRangeKeys = $derived(
    selectedUnit
      ? toPositionKeySet(getAttackRange(selectedUnit))
      : EMPTY_KEY_SET
  )

  const validAttackKeys = $derived(
    selectedUnit
      ? toPositionKeySet(getValidAttacks(selectedUnit, units))
      : EMPTY_KEY_SET
  )

  function getTileClasses(options: {
    isSelected: boolean
    isValidMove: boolean
    isInAttackRange: boolean
    isValidAttack: boolean
    hasUnit: boolean
  }): string {
    if (options.isSelected) return 'border-amber-400 ring-1 ring-amber-400'

    const borderClass = options.isInAttackRange
      ? 'border-rose-400'
      : 'border-neutral-600'

    const bgClass = options.isValidAttack
      ? 'bg-rose-400/10 hover:bg-rose-400/30'
      : options.isValidMove || options.hasUnit
        ? 'hover:bg-neutral-700'
        : ''

    return `${borderClass} ${bgClass}`
  }
</script>

<section
  class="p-4 grid gap-2 max-h-full overflow-y-auto"
  style="grid-template-columns: repeat({BOARD_CONFIG.columns}, minmax(0, 1fr));"
>
  {#each BOARD_TILES as tile}
    {@const pos = toCoordinateKey(tile.x, tile.y)}
    {@const unit = unitByPos.get(pos)}
    {@const isSelected = Boolean(unit && unit.id === selectedUnit?.id)}
    {@const isValidMove = validMoveKeys.has(pos)}
    {@const isInAttackRange = attackRangeKeys.has(pos)}
    {@const isValidAttack = validAttackKeys.has(pos)}

    <div
      class="w-30 h-40 border rounded-md transition-colors ease-out duration-150 {getTileClasses(
        {
          isSelected,
          isValidMove,
          isInAttackRange,
          isValidAttack,
          hasUnit: Boolean(unit),
        }
      )}"
    >
      {#if unit}
        <Card {unit} onclick={() => onUnitClick(unit)} />
      {:else}
        <button
          type="button"
          onclick={() => onEmptyTileClick(tile)}
          aria-label="Tile {tile.x}, {tile.y}"
          class="w-full h-full flex items-center justify-center {isValidMove
            ? 'cursor-pointer'
            : ''}"
        >
          {#if isValidMove}
            <span class="size-2 rounded-full bg-neutral-400/50"></span>
          {/if}
        </button>
      {/if}
    </div>
  {/each}
</section>
