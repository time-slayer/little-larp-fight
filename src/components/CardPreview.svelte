<script lang="ts">
  import { CARD_IDS, MOCK_CARDS, type CardId } from '../lib/cards'
  import type { PlayerId } from '../types'

  interface Props {
    cardId: CardId
    owner: PlayerId
    onSelectCard: (cardId: CardId) => void
    onSelectOwner: (owner: PlayerId) => void
  }

  const { cardId, owner, onSelectCard, onSelectOwner }: Props = $props()

  const card = $derived(MOCK_CARDS[cardId])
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
  <select
    value={cardId}
    onchange={(e) => onSelectCard(e.currentTarget.value as CardId)}
    class="text-center cursor-pointer"
  >
    {#each CARD_IDS as id}
      <option value={id}>
        {MOCK_CARDS[id].name}
      </option>
    {/each}
  </select>

  <div class="text-sm mt-2 flex justify-between">
    <span>{card.role}</span>
    <span>LVL {card.level}</span>
  </div>

  <div class="flex justify-between">
    <span>ATK {card.attack}</span>
    <span>HP {card.hp}</span>
  </div>
</div>
