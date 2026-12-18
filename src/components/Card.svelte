<script lang="ts">
  import type { Unit } from '../types'

  const { unit }: { unit: Unit } = $props()
</script>

<span class="text-center">{unit.instanceId}</span>
