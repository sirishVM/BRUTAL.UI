<script lang="ts">
  import { Link } from 'svelte-routing';
  import { theme, toggleTheme } from '../../stores/theme';
  import { Sun, Moon, Menu, X, Sparkles, Box } from 'lucide-svelte';

  let mobileOpen = false;
</script>

<nav class="sticky top-0 z-50 bg-white dark:bg-[#121212] border-b-4 border-black dark:border-white px-6 py-4 flex justify-between items-center transition-colors">
  <!-- Brand Logo -->
  <Link to="/" class="flex items-center gap-2 font-black tracking-tighter text-xl sm:text-2xl uppercase group">
    <div class="size-8 md:size-9 bg-[#FFE600] border-3 border-black text-black flex items-center justify-center font-black group-hover:rotate-6 transition-transform shadow-[2px_2px_0_0_#000]">
      <Box size={20} strokeWidth={3} />
    </div>
    <span class="text-black dark:text-white">BRUTAL<span class="text-[#FF0055]">.UI</span></span>
  </Link>

  <!-- Desktop Nav Links -->
  <div class="hidden md:flex items-center gap-6 font-black text-xs lg:text-sm uppercase tracking-wider">
    <Link to="/" class="text-black dark:text-white hover:text-[#FF0055] dark:hover:text-[#FFE600] transition-colors">Home</Link>
    <Link to="/components" class="px-2.5 py-1 bg-[#FFE600] text-black border-2 border-black shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 transition-all">UI Kit</Link>
    <Link to="/about" class="text-black dark:text-white hover:text-[#FF0055] dark:hover:text-[#FFE600] transition-colors">About</Link>
    <Link to="/pricing" class="text-black dark:text-white hover:text-[#FF0055] dark:hover:text-[#FFE600] transition-colors">Pricing</Link>
    <Link to="/contact" class="text-black dark:text-white hover:text-[#FF0055] dark:hover:text-[#FFE600] transition-colors">Contact</Link>
    <Link to="/login" class="text-black dark:text-white hover:text-[#FF0055] dark:hover:text-[#FFE600] transition-colors">Login</Link>
    <Link to="/app" class="px-3 py-1.5 bg-[#00FFC3] text-black border-2 border-black shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 transition-all">App</Link>

    <!-- Theme Switcher -->
    <button 
      on:click={toggleTheme} 
      class="p-2 border-2 border-black dark:border-white bg-white dark:bg-[#1E1E1E] text-black dark:text-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all cursor-pointer"
      title="Toggle Light / Dark Mode"
      aria-label="Toggle Theme"
    >
      {#if $theme === 'dark'}
        <Sun size={18} class="text-[#FFE600]" />
      {:else}
        <Moon size={18} class="text-indigo-600" />
      {/if}
    </button>
  </div>

  <!-- Mobile Menu Button & Theme Toggle -->
  <div class="flex items-center gap-2 md:hidden">
    <button 
      on:click={toggleTheme} 
      class="p-2 border-2 border-black dark:border-white bg-white dark:bg-[#1E1E1E] text-black dark:text-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff]"
      aria-label="Toggle Theme"
    >
      {#if $theme === 'dark'}
        <Sun size={18} class="text-[#FFE600]" />
      {:else}
        <Moon size={18} class="text-indigo-600" />
      {/if}
    </button>

    <button 
      on:click={() => mobileOpen = !mobileOpen} 
      class="p-2 border-2 border-black dark:border-white bg-[#FFE600] text-black shadow-[2px_2px_0_0_#000]"
      aria-label="Toggle Mobile Menu"
    >
      {#if mobileOpen}
        <X size={20} />
      {:else}
        <Menu size={20} />
      {/if}
    </button>
  </div>
</nav>

<!-- Mobile Dropdown Menu -->
{#if mobileOpen}
  <div class="md:hidden bg-white dark:bg-[#18181b] border-b-4 border-black dark:border-white px-6 py-6 space-y-4 font-black uppercase text-sm tracking-wider">
    <Link to="/" class="block py-2 text-black dark:text-white border-b-2 border-neutral-200 dark:border-neutral-800" on:click={() => mobileOpen = false}>Home</Link>
    <Link to="/components" class="block py-2 text-black bg-[#FFE600] px-3 border-2 border-black" on:click={() => mobileOpen = false}>UI Kit (Full Library)</Link>
    <Link to="/about" class="block py-2 text-black dark:text-white border-b-2 border-neutral-200 dark:border-neutral-800" on:click={() => mobileOpen = false}>About</Link>
    <Link to="/pricing" class="block py-2 text-black dark:text-white border-b-2 border-neutral-200 dark:border-neutral-800" on:click={() => mobileOpen = false}>Pricing</Link>
    <Link to="/contact" class="block py-2 text-black dark:text-white border-b-2 border-neutral-200 dark:border-neutral-800" on:click={() => mobileOpen = false}>Contact</Link>
    <Link to="/login" class="block py-2 text-black dark:text-white border-b-2 border-neutral-200 dark:border-neutral-800" on:click={() => mobileOpen = false}>Login</Link>
    <Link to="/app" class="block py-2 text-black bg-[#00FFC3] px-3 border-2 border-black" on:click={() => mobileOpen = false}>Dashboard App</Link>
  </div>
{/if}
