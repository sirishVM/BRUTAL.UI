<script lang="ts">
  import { Link } from 'svelte-routing';
  import { 
    LayoutDashboard, Users, Settings, LogOut, 
    Box, Sun, Moon, ArrowLeft, Shield, Terminal
  } from 'lucide-svelte';
  import { theme, toggleTheme } from '../../stores/theme';
</script>

<div class="flex h-screen overflow-hidden bg-[#F4F4F0] dark:bg-[#121212] text-black dark:text-white font-mono">
  <!-- Sidebar -->
  <aside class="w-64 border-r-4 border-black dark:border-white bg-white dark:bg-[#18181b] flex flex-col justify-between shrink-0">
    <!-- Top Header -->
    <div>
      <div class="p-6 border-b-4 border-black dark:border-white flex items-center justify-between">
        <Link to="/" class="flex items-center gap-2 font-black text-xl tracking-tighter uppercase">
          <div class="size-7 bg-[#FFE600] border-2 border-black text-black flex items-center justify-center font-black">
            <Box size={16} strokeWidth={3} />
          </div>
          <span>BRUTAL<span class="text-[#FF0055]">.APP</span></span>
        </Link>
      </div>

      <!-- Navigation Links -->
      <nav class="p-4 space-y-2 font-black text-xs uppercase tracking-wider">
        <Link to="/app" class="flex items-center gap-3 p-3 border-2 border-black bg-[#FFE600] text-black shadow-[3px_3px_0_0_#000]">
          <LayoutDashboard size={18} /> Overview
        </Link>
        <Link to="/components" class="flex items-center gap-3 p-3 border-2 border-transparent hover:border-black dark:hover:border-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all">
          <Terminal size={18} /> UI Kit Library
        </Link>
        <Link to="/app" class="flex items-center gap-3 p-3 border-2 border-transparent hover:border-black dark:hover:border-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all">
          <Users size={18} /> Team Nodes
        </Link>
        <Link to="/app" class="flex items-center gap-3 p-3 border-2 border-transparent hover:border-black dark:hover:border-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all">
          <Settings size={18} /> Config
        </Link>
      </nav>
    </div>

    <!-- Bottom Controls & Logout -->
    <div class="p-4 border-t-4 border-black dark:border-white space-y-3">
      <!-- Theme Switcher -->
      <button 
        on:click={toggleTheme}
        class="w-full flex items-center justify-between p-2.5 border-2 border-black dark:border-white bg-[#F4F4F0] dark:bg-neutral-900 font-black text-xs uppercase shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff]"
      >
        <span>THEME: {$theme.toUpperCase()}</span>
        {#if $theme === 'dark'}
          <Sun size={16} class="text-[#FFE600]" />
        {:else}
          <Moon size={16} class="text-indigo-600" />
        {/if}
      </button>

      <!-- Return to Public Site -->
      <Link to="/" class="flex items-center justify-center gap-2 p-2.5 border-2 border-black bg-[#FF0055] text-white font-black text-xs uppercase shadow-[2px_2px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 transition-all">
        <ArrowLeft size={16} /> Exit to Site
      </Link>
    </div>
  </aside>

  <!-- Main Content Area -->
  <main class="flex-1 overflow-y-auto p-6 md:p-10">
    <slot />
  </main>
</div>
