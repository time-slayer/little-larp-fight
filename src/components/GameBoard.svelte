<script lang="ts">
  import Card from './Card.svelte'
  import {
    BOARD_CONFIG,
    BOARD_TILES,
    indexUnitsByPosition,
    toCoordinateKey,
  } from '../lib/game'
  import type { Unit } from '../types'

  let { units }: { units: Unit[] } = $props()
  let unitByPos = $derived(indexUnitsByPosition(units))
</script>

<div
  class="grid p-10 gap-2"
  style="grid-template-columns: repeat({BOARD_CONFIG.columns}, minmax(0, 1fr));"
>
  {#each BOARD_TILES as tile}
    {@const unit = unitByPos.get(toCoordinateKey(tile.x, tile.y))}
    <div
      class="flex items-center justify-center w-30 h-40 border rounded-md border-neutral-400"
    >
      {#if unit}
        <Card {unit} />
      {:else}
        <span> {tile.x}, {tile.y} </span>
      {/if}
    </div>
  {/each}
</div>
