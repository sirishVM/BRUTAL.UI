<script lang="ts">
  export let title: string = '';
  export let subtitle: string = '';
  export let variant: 'yellow' | 'white' | 'dark' | 'cyan' | 'pink' | 'lime' | 'default' = 'default';
  export let shadowColor: 'black' | 'pink' | 'yellow' | 'cyan' | 'blue' | 'white' = 'black';
  export let hover: boolean = true;
  export let badge: string = '';
  export let className: string = '';

  const variantStyles = {
    yellow: 'bg-[#FFE600] text-black border-black dark:border-black',
    white: 'bg-white dark:bg-[#1E1E1E] text-black dark:text-white border-black dark:border-neutral-200',
    dark: 'bg-black dark:bg-[#18181b] text-white border-black dark:border-neutral-600',
    cyan: 'bg-[#00FFC3] text-black border-black dark:border-black',
    pink: 'bg-[#FF0055] text-white border-black dark:border-black',
    lime: 'bg-[#52FF00] text-black border-black dark:border-black',
    default: 'bg-[#FFE600] text-black border-black dark:border-black'
  };

  const shadowStyles = {
    black: 'shadow-[6px_6px_0_0_#000000] dark:shadow-[6px_6px_0_0_#000000]',
    pink: 'shadow-[6px_6px_0_0_#FF0055]',
    yellow: 'shadow-[6px_6px_0_0_#FFE600]',
    cyan: 'shadow-[6px_6px_0_0_#00FFC3]',
    blue: 'shadow-[6px_6px_0_0_#0066FF]',
    white: 'shadow-[6px_6px_0_0_#FFFFFF]'
  };
</script>

<div 
  class="relative border-4 {variantStyles[variant] || variantStyles.default} {shadowStyles[shadowColor] || shadowStyles.black} p-6 {hover ? 'transition-transform duration-150 hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_0_#000]' : ''} {className}"
>
  {#if badge}
    <div class="absolute -top-3 right-4 bg-black text-white dark:bg-white dark:text-black text-xs font-black px-2.5 py-0.5 uppercase tracking-wider border-2 border-black dark:border-white shadow-[2px_2px_0_0_#000]">
      {badge}
    </div>
  {/if}

  {#if title || subtitle}
    <div class="mb-4">
      {#if title}
        <h3 class="text-xl md:text-2xl font-black uppercase tracking-tight leading-tight">
          {title}
        </h3>
      {/if}
      {#if subtitle}
        <p class="text-xs md:text-sm font-bold opacity-75 mt-1">
          {subtitle}
        </p>
      {/if}
    </div>
  {/if}

  <div class="font-bold leading-normal">
    <slot />
  </div>

  {#if $$slots.footer}
    <div class="mt-6 pt-4 border-t-2 border-current/20 flex items-center justify-between">
      <slot name="footer" />
    </div>
  {/if}
</div>