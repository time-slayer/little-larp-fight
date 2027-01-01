<script lang="ts">
  import type { Unit } from '../types'

  const { unit, onclick }: { unit: Unit; onclick: () => void } = $props()

  const isP1 = $derived(unit.owner === 'p1')
  const hpPercent = $derived((unit.currentHp / unit.card.hp) * 100)
</script>

<button
  type="button"
  {onclick}
  class="w-full h-full p-2 flex flex-col justify-between cursor-pointer {isP1
    ? 'bg-sky-400/5'
    : 'bg-violet-400/5'}"
>
  <span class="h-1 w-full rounded-full {isP1 ? 'bg-sky-400' : 'bg-violet-400'}"
  ></span>

  <span class="font-semibold text-neutral-100">{unit.card.name}</span>

  <div class="flex flex-col gap-1">
    <div class="flex justify-between text-sm text-neutral-300">
      <span>ATK {unit.card.attack}</span>
      <span>{unit.currentHp}/{unit.card.hp}</span>
    </div>
    <div class="w-full h-2 rounded-full bg-neutral-600 overflow-hidden">
      <div
        class="h-full bg-rose-400/90 transition-[width]"
        style="width: {hpPercent}%;"
      ></div>
    </div>
  </div>
</button>
