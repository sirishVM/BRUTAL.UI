<script lang="ts">
  export let label: string = '';
  export let placeholder: string = '';
  export let type: string = 'text';
  export let value: string = '';
  export let error: string = '';
  export let helper: string = '';
  export let disabled: boolean = false;
  export let required: boolean = false;
  export let id: string = 'inp-' + Math.random().toString(36).substring(2, 8);
  export let className: string = '';
</script>

<div class="w-full space-y-1.5 {className}">
  {#if label}
    <label for={id} class="block text-xs md:text-sm font-black uppercase tracking-wider text-black dark:text-neutral-200">
      {label}
      {#if required}<span class="text-[#FF0055]">*</span>{/if}
    </label>
  {/if}

  <input
    {id}
    {type}
    {placeholder}
    {disabled}
    {required}
    bind:value
    class="w-full border-3 md:border-4 border-black dark:border-white bg-white dark:bg-[#1E1E1E] text-black dark:text-white px-4 py-3 font-bold placeholder:text-neutral-400 dark:placeholder:text-neutral-500 shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#FFE600] focus:outline-none focus:ring-0 focus:shadow-[6px_6px_0_0_#00FFC3] transition-all disabled:opacity-50 disabled:bg-neutral-200"
    on:input
    on:change
    on:focus
    on:blur
  />

  {#if error}
    <p class="text-xs font-black text-[#FF0055] uppercase tracking-wide flex items-center gap-1 mt-1">
      <span>⚠</span> {error}
    </p>
  {:else if helper}
    <p class="text-xs font-bold text-neutral-600 dark:text-neutral-400 mt-1">
      {helper}
    </p>
  {/if}
</div>