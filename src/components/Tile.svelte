<script module lang="ts">
  export type TileState =
    'idle' | 'selected' | 'move' | 'attack' | 'place' | 'remove'
</script>

<script lang="ts">
  import type { Position, Unit } from '../types'
  import Card from './Card.svelte'

  interface Props {
    tile: Position
    unit?: Unit
    state: TileState
    isInAttackRange: boolean
    onclick: () => void
  }

  const { tile, unit, state, isInAttackRange, onclick }: Props = $props()

  const isClickableEmpty = $derived(state === 'move' || state === 'place')

  const tileClasses = $derived.by(() => {
    if (state === 'selected') return 'border-amber-400 ring-1 ring-amber-400'

    const borderClass = isInAttackRange
      ? 'border-rose-400'
      : state === 'remove'
        ? 'border-neutral-600 hover:border-rose-400'
        : 'border-neutral-600'

    let bgClass = ''
    if (state === 'attack') bgClass = 'bg-rose-400/15 hover:bg-rose-400/30'
    else if (state === 'remove') bgClass = 'hover:bg-rose-400/20'
    else if (isClickableEmpty || unit) bgClass = 'hover:bg-neutral-700'

    return `${borderClass} ${bgClass}`
  })
</script>

<div
  class="w-30 h-40 border rounded-md overflow-hidden transition-colors ease-out {tileClasses}"
>
  {#if unit}
    <Card {unit} {onclick} />
  {:else}
    <button
      type="button"
      {onclick}
      aria-label="Tile {tile.x}, {tile.y}"
      class="group w-full h-full flex items-center justify-center {isClickableEmpty
        ? 'cursor-pointer'
        : ''}"
    >
      {#if state === 'move'}
        <span
          class="group-hover:scale-125 transition-transform size-2 rounded-full bg-neutral-400/50"
        ></span>
      {/if}
    </button>
  {/if}
</div>
