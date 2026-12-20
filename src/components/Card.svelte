<script lang="ts">
  import type { Unit } from '../types'

  const { unit, onclick }: { unit: Unit; onclick?: () => void } = $props()
</script>

<button
  type="button"
  {onclick}
  class="w-full h-full text-center cursor-pointer"
>
  {unit.instanceId}
</button>
