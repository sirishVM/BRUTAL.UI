<script lang="ts">
  import { ChevronDown, Plus, Minus } from 'lucide-svelte';

  export let title: string = '';
  export let open: boolean = false;
  export let variant: 'yellow' | 'white' | 'cyan' | 'dark' | 'default' = 'yellow';
  export let className: string = '';

  const variantStyles = {
    yellow: 'bg-[#FFE600] text-black border-black dark:border-black shadow-[5px_5px_0_0_#000]',
    white: 'bg-white dark:bg-[#1E1E1E] text-black dark:text-white border-black dark:border-white shadow-[5px_5px_0_0_#000] dark:shadow-[5px_5px_0_0_#FFE600]',
    cyan: 'bg-[#00FFC3] text-black border-black dark:border-black shadow-[5px_5px_0_0_#000]',
    dark: 'bg-black text-white border-black dark:border-white shadow-[5px_5px_0_0_#00FFC3]',
    default: 'bg-[#FFE600] text-black border-black dark:border-black shadow-[5px_5px_0_0_#000]'
  };

  function toggle() {
    open = !open;
  }
</script>

<div class="border-4 mb-4 overflow-hidden transition-all {variantStyles[variant] || variantStyles.default} {className}">
  <button 
    type="button"
    class="w-full text-left p-4 md:p-5 font-black uppercase tracking-tight flex justify-between items-center select-none text-base md:text-lg hover:opacity-90"
    on:click={toggle}
  >
    <span>{title}</span>
    <span class="size-8 border-2 border-current flex items-center justify-center font-black text-lg shrink-0 ml-4">
      {#if open}
        <Minus size={18} strokeWidth={3} />
      {:else}
        <Plus size={18} strokeWidth={3} />
      {/if}
    </span>
  </button>

  {#if open}
    <div class="px-5 pb-5 pt-2 border-t-3 border-current/20 font-bold text-sm md:text-base leading-relaxed">
      <slot />
    </div>
  {/if}
</div>