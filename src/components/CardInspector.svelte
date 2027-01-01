<script lang="ts">
  import { STATUS_META } from '../lib/statuses'
  import type { Unit } from '../types'

  interface Props {
    unit: Unit
    canActivateAbility: boolean
    onActivateAbility: () => void
  }

  const { unit, canActivateAbility, onActivateAbility }: Props = $props()

  const isP1 = $derived(unit.owner === 'p1')
  const hpPercent = $derived((unit.currentHp / unit.card.hp) * 100)
  const ability = $derived(unit.card.ability)

  const abilityButtonClasses = $derived.by(() => {
    if (unit.isAbilityActive) {
      return 'border-amber-400 bg-amber-400/25 text-amber-200 cursor-default'
    }
    if (unit.abilityCooldown > 0) {
      return 'border-neutral-600 text-neutral-400 cursor-not-allowed'
    }
    return 'border-amber-400 bg-amber-400/10 text-amber-300 enabled:hover:bg-amber-400/20 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed'
  })
</script>

<div class="w-52 p-4 border border-neutral-600 rounded-md flex flex-col gap-3">
  <span class="h-1 w-full rounded-full {isP1 ? 'bg-sky-400' : 'bg-violet-400'}"
  ></span>

  <div class="flex justify-between">
    <h2 class="font-semibold text-neutral-100">{unit.card.name}</h2>
    <div
      class="flex flex-col items-end tracking-wider text-sm text-neutral-300"
    >
      <span>LVL {unit.card.level}</span>
      <span class="capitalize">{unit.card.role}</span>
    </div>
  </div>

  <div class="flex flex-col gap-1">
    <div class="flex justify-between text-neutral-300">
      <span>ATK {unit.card.attack}</span>
      <span>HP {unit.currentHp}/{unit.card.hp}</span>
    </div>
    <div class="w-full h-3 rounded-full bg-neutral-600 overflow-hidden">
      <div
        class="h-full bg-rose-400/90 transition-[width]"
        style="width: {hpPercent}%"
      ></div>
    </div>
  </div>

  {#if unit.statuses.length > 0}
    <div class="flex flex-wrap gap-1.5">
      {#each unit.statuses as status}
        <span
          class="px-2 py-0.5 rounded-lg text-xs uppercase bg-amber-400/10 text-amber-300"
        >
          {STATUS_META[status.type].label} ({status.turnsLeft}t)
        </span>
      {/each}
    </div>
  {/if}

  <!-- TODO: remove ability check after abilities will be added for every card -->
  {#if ability}
    <div class="pt-3 border-t border-neutral-600 flex flex-col gap-2">
      <div class="flex justify-between text-sm">
        <span class="font-medium text-neutral-100">{ability.name}</span>
        <div class="flex flex-col items-end text-neutral-300">
          <span class="capitalize">{ability.type}</span>
          {#if ability.type === 'active'}
            <span class="text-xs">CD {ability.cooldown}</span>
          {/if}
        </div>
      </div>

      <p class="text-sm text-neutral-300">{ability.description}</p>

      {#if ability.type === 'active'}
        <button
          type="button"
          disabled={!canActivateAbility}
          onclick={onActivateAbility}
          class="
            px-3 py-1.5 rounded-md border text-sm transition-colors {abilityButtonClasses}"
        >
          {#if unit.isAbilityActive}
            Active
          {:else if unit.abilityCooldown > 0}
            Cooldown {unit.abilityCooldown}/{ability.cooldown}
          {:else}
            Activate
          {/if}
        </button>
      {/if}
    </div>
  {/if}
</div>
