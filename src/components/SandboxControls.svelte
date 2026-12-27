<script module lang="ts">
  export type SandboxTool = 'place' | 'move' | 'remove'
</script>

<script lang="ts">
  interface Props {
    activeTool: SandboxTool
    onSelectTool: (tool: SandboxTool) => void
    onPlay: () => void
  }

  const { activeTool, onSelectTool, onPlay }: Props = $props()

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
<div class="w-full flex flex-col">
  <button
    type="button"
    onclick={onPlay}
    class="px-4 py-2 rounded-md bg-emerald-800 hover:bg-emerald-700 cursor-pointer"
  >
    Play
  </button>
</div>
