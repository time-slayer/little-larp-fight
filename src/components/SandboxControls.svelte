<script module lang="ts">
  export type SandboxTool = 'place' | 'move' | 'remove'
</script>

<script lang="ts">
  interface Props {
    activeTool: SandboxTool
    canStart: boolean
    onSelectTool: (tool: SandboxTool) => void
    onPlay: () => void
  }

  const { activeTool, canStart, onSelectTool, onPlay }: Props = $props()

  const TOOLS: { id: SandboxTool; label: string }[] = [
    { id: 'place', label: 'Place' },
    { id: 'move', label: 'Move' },
    { id: 'remove', label: 'Remove' },
  ]
</script>

<h2 class="uppercase tracking-wider">Sandbox</h2>
<div class="w-full flex flex-col gap-2">
  {#each TOOLS as tool}
    <button
      type="button"
      onclick={() => onSelectTool(tool.id)}
      class="px-4 py-2 border rounded-md cursor-pointer transition-colors {activeTool ===
      tool.id
        ? 'border-amber-400 ring ring-amber-400 bg-neutral-700'
        : 'border-neutral-600 hover:bg-neutral-700 hover:border-amber-400'}"
    >
      {tool.label}
    </button>
  {/each}
</div>
<div class="w-full flex flex-col gap-2">
  <button
    type="button"
    disabled={!canStart}
    onclick={onPlay}
    class="px-4 py-2 rounded-md bg-emerald-800 enabled:hover:bg-emerald-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
  >
    Play
  </button>
  {#if !canStart}
    <p class="text-sm text-center text-neutral-400">
      Need at least 1 unit per player
    </p>
  {/if}
</div>
