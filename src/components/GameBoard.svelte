<script lang="ts">
  import {
    BOARD_CONFIG,
    BOARD_TILES,
    indexUnitsByPosition,
    toPositionKey,
  } from '../lib/game'
  import type { Position, Unit } from '../types'
  import Tile, { type TileState } from './Tile.svelte'

  interface Props {
    units: Unit[]
    disabled?: boolean
    getTileState: (pos: string, unit?: Unit) => TileState
    attackRangeKeys: ReadonlySet<string>
    onUnitClick: (unit: Unit) => void
    onEmptyTileClick: (tile: Position) => void
  }

  const {
    units,
    disabled = false,
    getTileState,
    attackRangeKeys,
    onUnitClick,
    onEmptyTileClick,
  }: Props = $props()

  const unitByPos = $derived(indexUnitsByPosition(units))
</script>

<section class="p-4 max-h-full overflow-y-auto">
  <div
    inert={disabled}
    class="grid gap-2"
    style="grid-template-columns: repeat({BOARD_CONFIG.columns}, minmax(0, 1fr));"
  >
    {#each BOARD_TILES as tile}
      {@const pos = toPositionKey(tile)}
      {@const unit = unitByPos.get(pos)}

      <Tile
        {tile}
        {unit}
        state={getTileState(pos, unit)}
        isInAttackRange={attackRangeKeys.has(pos)}
        onclick={unit ? () => onUnitClick(unit) : () => onEmptyTileClick(tile)}
      />
    {/each}
  </div>
</section>
