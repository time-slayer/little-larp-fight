<script lang="ts">
  import GameBoard from './components/GameBoard.svelte'
  import { createInitialUnits } from './lib/game'

  let units = $state(createInitialUnits())
</script>

<main
  class="min-h-screen bg-neutral-800 text-neutral-100 flex items-center justify-center"
>
  <GameBoard {units} />
</main>
