<script lang="ts">
  import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-svelte';

  export let variant: 'success' | 'warning' | 'error' | 'info' = 'info';
  export let title: string = '';
  export let dismissible: boolean = false;
  export let className: string = '';

  let visible = true;

  const variantStyles = {
    success: 'bg-[#52FF00] text-black border-black shadow-[4px_4px_0_0_#000]',
    warning: 'bg-[#FFE600] text-black border-black shadow-[4px_4px_0_0_#000]',
    error: 'bg-[#FF0055] text-white border-black shadow-[4px_4px_0_0_#000]',
    info: 'bg-[#00FFC3] text-black border-black shadow-[4px_4px_0_0_#000]'
  };
</script>

{#if visible}
  <div class="border-4 p-4 flex items-start gap-3.5 {variantStyles[variant]} {className}">
    <div class="shrink-0 mt-0.5">
      {#if variant === 'success'}
        <CheckCircle2 size={22} strokeWidth={2.5} />
      {:else if variant === 'warning'}
        <AlertTriangle size={22} strokeWidth={2.5} />
      {:else if variant === 'error'}
        <AlertCircle size={22} strokeWidth={2.5} />
      {:else}
        <Info size={22} strokeWidth={2.5} />
      {/if}
    </div>

    <div class="flex-1">
      {#if title}
        <h4 class="font-black uppercase tracking-tight text-base mb-1">{title}</h4>
      {/if}
      <div class="font-bold text-sm leading-snug">
        <slot />
      </div>
    </div>

    {#if dismissible}
      <button 
        type="button"
        class="shrink-0 p-1 border-2 border-current hover:opacity-75 transition-opacity"
        on:click={() => visible = false}
        aria-label="Dismiss alert"
      >
        <X size={16} strokeWidth={3} />
      </button>
    {/if}
  </div>
{/if}
