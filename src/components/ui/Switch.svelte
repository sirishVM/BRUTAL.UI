<script lang="ts">
  export let checked: boolean = false;
  export let label: string = '';
  export let disabled: boolean = false;
</script>

<label class="inline-flex items-center gap-3 cursor-pointer select-none {disabled ? 'opacity-50 cursor-not-allowed' : ''}">
  <input 
    type="checkbox" 
    bind:checked 
    {disabled}
    class="sr-only"
  />
  <div 
    class="w-14 h-8 border-3 border-black dark:border-white p-0.5 transition-colors shadow-[3px_3px_0_0_#000] flex items-center {checked ? 'bg-[#00FFC3]' : 'bg-neutral-300 dark:bg-neutral-800'}"
  >
    <div 
      class="size-6 bg-black dark:bg-white border-2 border-black dark:border-white transition-transform {checked ? 'translate-x-6' : 'translate-x-0'}"
    ></div>
  </div>
  {#if label}
    <span class="font-black text-sm uppercase tracking-wide text-black dark:text-neutral-200">
      {label}
    </span>
  {/if}
</label>
