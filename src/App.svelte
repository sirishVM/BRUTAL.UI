<script lang="ts">
  import { onMount } from 'svelte';
  import { Router, Route } from 'svelte-routing';
  import Navbar from './components/layout/Navbar.svelte';
  import Footer from './components/layout/Footer.svelte';
  import { initTheme } from './stores/theme';
  
  import Home from './pages/Home.svelte';
  import About from './pages/About.svelte';
  import Pricing from './pages/Pricing.svelte';
  import Components from './pages/Components.svelte';
  import Contact from './pages/Contact.svelte';
  import Login from './pages/Login.svelte';
  import Register from './pages/Register.svelte';
  import Dashboard from './pages/Dashboard.svelte';

  export let url = "";

  onMount(() => {
    initTheme();
  });
</script>

<div class="bg-[#F4F4F0] dark:bg-[#121212] font-mono text-black dark:text-neutral-100 min-h-screen flex flex-col transition-colors duration-200">
  <Router {url}>
    <!-- Public Routes -->
    <Route path="/">
      <Navbar />
      <main class="flex-1"><Home /></main>
      <Footer />
    </Route>
    <Route path="/about">
      <Navbar />
      <main class="flex-1"><About /></main>
      <Footer />
    </Route>
    <Route path="/pricing">
      <Navbar />
      <main class="flex-1"><Pricing /></main>
      <Footer />
    </Route>
    <Route path="/components">
      <Navbar />
      <main class="flex-1"><Components /></main>
      <Footer />
    </Route>
    <Route path="/contact">
      <Navbar />
      <main class="flex-1"><Contact /></main>
      <Footer />
    </Route>
    
    <!-- Auth Routes -->
    <Route path="/login">
      <main class="flex-1 flex items-center justify-center min-h-screen p-4 sm:p-6"><Login /></main>
    </Route>
    <Route path="/register">
      <main class="flex-1 flex items-center justify-center min-h-screen p-4 sm:p-6"><Register /></main>
    </Route>
    
    <!-- App Routes -->
    <Route path="/app/*">
      <Dashboard />
    </Route>
  </Router>
</div>
