<script lang="ts">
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
  import Tile, { type TileState } from './Tile.svelte'

  const EMPTY_KEY_SET: ReadonlySet<string> = new Set()

  const {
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

  const unitByPos = $derived(indexUnitsByPosition(units))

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

  function getTileState(pos: string, unit?: Unit): TileState {
    if (unit && unit.id === selectedUnit?.id) return 'selected'
    if (validMoveKeys.has(pos)) return 'move'
    if (validAttackKeys.has(pos)) return 'attack'
    return 'idle'
  }
</script>

<section
  class="p-4 grid gap-2 max-h-full overflow-y-auto"
  style="grid-template-columns: repeat({BOARD_CONFIG.columns}, minmax(0, 1fr));"
>
  {#each BOARD_TILES as tile}
    {@const pos = toCoordinateKey(tile.x, tile.y)}
    {@const unit = unitByPos.get(pos)}

    <Tile
      {tile}
      {unit}
      state={getTileState(pos, unit)}
      isInAttackRange={attackRangeKeys.has(pos)}
      onclick={unit ? () => onUnitClick(unit) : () => onEmptyTileClick(tile)}
    />
  {/each}
</section>
