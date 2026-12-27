<script lang="ts">
  import { CARD_IDS, type CardId } from '../lib/cards'
  import type { PlayerId } from '../types'

  interface Props {
    cardId: CardId
    owner: PlayerId
    onSelectOwner: (owner: PlayerId) => void
  }

  const { cardId, owner, onSelectOwner }: Props = $props()
</script>

<div class="w-44 p-4 border border-neutral-600 rounded-md flex flex-col gap-3">
  <div class="flex justify-evenly">
    <button
      type="button"
      onclick={() => onSelectOwner('p1')}
      class="self-center px-2 py-1 rounded uppercase cursor-pointer transition-colors {owner ===
      'p1'
        ? 'bg-sky-400/20 text-sky-400'
        : 'text-neutral-400 hover:text-neutral-200'}"
    >
      p1
    </button>
    <button
      type="button"
      onclick={() => onSelectOwner('p2')}
      class="self-center px-2 py-1 rounded uppercase cursor-pointer transition-colors {owner ===
      'p2'
        ? 'bg-violet-400/20 text-violet-400'
        : 'text-neutral-400 hover:text-neutral-200'}"
    >
      p2
    </button>
  </div>
  {#each CARD_IDS as id}
    <div></div>
  {/each}
</div>
