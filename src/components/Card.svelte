<script lang="ts">
  import type { Unit } from '../types'

  const { unit, onclick }: { unit: Unit; onclick: () => void } = $props()
</script>

<button
  type="button"
  {onclick}
  class="w-full h-full p-2 flex flex-col text-center text-neutral-300 cursor-pointer"
>
  <span
    class="uppercase {unit.owner === 'p1' ? 'text-sky-400' : 'text-violet-400'}"
  >
    {unit.owner}
  </span>
  <span>{unit.card.name}</span>
  <div class="flex justify-between">
    <span>ATK {unit.card.atk}</span>
    <span>HP {unit.currentHp}/{unit.card.hp}</span>
  </div>
</button>
