<script lang="ts">
  export let variant: 'yellow' | 'pink' | 'cyan' | 'lime' | 'dark' | 'white' = 'yellow';
  export let size: 'sm' | 'md' = 'md';
  export let className: string = '';

  const variantStyles = {
    yellow: 'bg-[#FFE600] text-black border-black shadow-[2px_2px_0_0_#000]',
    pink: 'bg-[#FF0055] text-white border-black shadow-[2px_2px_0_0_#000]',
    cyan: 'bg-[#00FFC3] text-black border-black shadow-[2px_2px_0_0_#000]',
    lime: 'bg-[#52FF00] text-black border-black shadow-[2px_2px_0_0_#000]',
    dark: 'bg-black text-white border-white dark:border-white shadow-[2px_2px_0_0_#00FFC3]',
    white: 'bg-white text-black border-black shadow-[2px_2px_0_0_#000]'
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-3 py-1 text-xs'
  };
</script>

<span class="inline-flex items-center gap-1 font-black uppercase tracking-wider border-2 {variantStyles[variant]} {sizeStyles[size]} {className}">
  <slot />
</span>
