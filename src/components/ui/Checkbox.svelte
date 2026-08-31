<script lang="ts">
  import { Check } from 'lucide-svelte';

  export let checked: boolean = false;
  export let label: string = '';
  export let disabled: boolean = false;
  export let id: string = 'chk-' + Math.random().toString(36).substring(2, 7);
</script>

<label class="inline-flex items-center gap-3 cursor-pointer select-none {disabled ? 'opacity-50 cursor-not-allowed' : ''}">
  <input 
    type="checkbox" 
    {id}
    bind:checked 
    {disabled}
    class="sr-only"
  />
  <div 
    class="size-6 border-3 border-black dark:border-white flex items-center justify-center transition-all shadow-[2px_2px_0_0_#000] {checked ? 'bg-[#FFE600] text-black' : 'bg-white dark:bg-neutral-800'}"
  >
    {#if checked}
      <Check size={16} strokeWidth={4} />
    {/if}
  </div>
  {#if label}
    <span class="font-black text-sm uppercase tracking-wide text-black dark:text-neutral-200">
      {label}
    </span>
  {/if}
</label>
