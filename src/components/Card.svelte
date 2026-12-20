<script lang="ts">
  import type { Unit } from '../types'

  const { unit, onclick }: { unit: Unit; onclick: () => void } = $props()
</script>

<button
  type="button"
  {onclick}
  class="w-full h-full p-2 flex flex-col text-center cursor-pointer"
>
  <span>{unit.owner}</span>
  <span>{unit.card.name}</span>
  <div class="flex justify-between">
    <span class="text-amber-400">ATK {unit.card.atk}</span>
    <span class="text-rose-400">HP {unit.currentHp}/{unit.card.hp}</span>
  </div>
</button>
