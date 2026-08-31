<script lang="ts">
  export let variant: 'primary' | 'secondary' | 'accent' | 'dark' | 'outline' | 'ghost' | 'danger' = 'primary';
  export let size: 'sm' | 'md' | 'lg' | 'xl' | 'icon' = 'md';
  export let type: 'button' | 'submit' | 'reset' = 'button';
  export let disabled: boolean = false;
  export let className: string = '';

  const variantStyles = {
    primary: 'bg-[#FF0055] text-white hover:bg-[#E0004C] active:bg-[#B8003E]',
    secondary: 'bg-[#FFE600] text-black hover:bg-[#F0D800] active:bg-[#D4BE00]',
    accent: 'bg-[#00FFC3] text-black hover:bg-[#00E5B0] active:bg-[#00CC9C]',
    dark: 'bg-black text-white hover:bg-neutral-800 active:bg-neutral-900 dark:bg-white dark:text-black dark:hover:bg-neutral-200',
    outline: 'bg-white dark:bg-neutral-900 text-black dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800',
    ghost: 'bg-transparent text-black dark:text-white border-transparent shadow-none hover:bg-black/10 dark:hover:bg-white/10 hover:shadow-none hover:translate-x-0 hover:translate-y-0',
    danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800'
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs border-2 shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#000]',
    md: 'px-6 py-3 text-sm md:text-base border-3 border-black dark:border-black shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#000]',
    lg: 'px-8 py-4 text-lg md:text-xl border-4 border-black dark:border-black shadow-[6px_6px_0_0_#000] dark:shadow-[6px_6px_0_0_#000]',
    xl: 'px-10 py-5 text-xl md:text-2xl border-4 border-black dark:border-black shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#000]',
    icon: 'p-3 border-3 border-black dark:border-black shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#000] aspect-square flex items-center justify-center'
  };
</script>

<button
  {type}
  {disabled}
  class="inline-flex items-center justify-center gap-2 font-black uppercase tracking-wider transition-all select-none border-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:shadow-[4px_4px_0_0_#000] active:translate-x-1 active:translate-y-1 active:shadow-none hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#000] {variantStyles[variant]} {sizeStyles[size]} {className}"
  on:click
>
  <slot />
</button>