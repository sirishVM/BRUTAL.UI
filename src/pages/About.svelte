<script lang="ts">
  import Card from '../components/ui/Card.svelte';
  import Button from '../components/ui/Button.svelte';
  import Badge from '../components/ui/Badge.svelte';
  import { ArrowRight, Zap, Target, Users, Sparkles, Award } from 'lucide-svelte';
  import { Link } from 'svelte-routing';

  const team = [
    { name: 'KAI CHEN', role: 'CHIEF ARCHITECT', bg: 'bg-[#FFE600]', text: 'text-black' },
    { name: 'DEVON MILES', role: 'DESIGN DIRECTOR', bg: 'bg-[#00FFC3]', text: 'text-black' },
    { name: 'SARA CONNOR', role: 'ENGINEERING LEAD', bg: 'bg-[#FF0055]', text: 'text-white' },
    { name: 'MARCUS VANCE', role: 'PRODUCT STRATEGIST', bg: 'bg-black', text: 'text-white' }
  ];
</script>

<div class="max-w-6xl mx-auto px-6 py-16 space-y-16">
  <!-- Title Header -->
  <div class="space-y-4">
    <Badge variant="pink" size="md">MANIFESTO & ORIGIN</Badge>
    <h1 class="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
      RAW. HONEST. <br/><span class="bg-[#FFE600] text-black px-3 py-1 inline-block -rotate-1 border-4 border-black">UNAPOLOGETIC.</span>
    </h1>
    <p class="text-lg md:text-2xl font-bold max-w-3xl leading-relaxed text-neutral-700 dark:text-neutral-300">
      We grew tired of sterile, cookie-cutter UI templates that all look like identical corporate clones. Brutal.UI was created to bring back personality, high visual impact, and conversion power to the web.
    </p>
  </div>

  <!-- Story & Vision Grid -->
  <div class="grid md:grid-cols-2 gap-8">
    <Card title="THE MISSION" variant="yellow" badge="PILLAR 01">
      <p class="text-black font-bold text-base md:text-lg leading-relaxed mb-4">
        To empower ambitious builders and SaaS creators with distinctive visual aesthetics that capture attention immediately and refuse to be forgotten.
      </p>
      <p class="text-black font-bold text-sm opacity-85">
        Every button, border, and shadow is engineered with strict contrast guarantees, zero unnecessary overhead, and instant responsiveness.
      </p>
    </Card>

    <Card title="THE ARCHITECTURE" variant="cyan" badge="PILLAR 02">
      <p class="text-black font-bold text-base md:text-lg leading-relaxed mb-4">
        Built on modern Vite, Svelte 5 runes, and Tailwind CSS v3 with robust class-based light/dark theme switching.
      </p>
      <p class="text-black font-bold text-sm opacity-85">
        No bloated external CSS libraries. Pure lightweight utility classes and reusable components that can be customized in seconds.
      </p>
    </Card>
  </div>

  <!-- Team Section -->
  <div class="space-y-8">
    <h2 class="text-3xl md:text-5xl font-black uppercase tracking-tight">THE SQUAD</h2>
    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each team as member}
        <div class="border-4 border-black dark:border-white {member.bg} {member.text} p-6 shadow-[6px_6px_0_0_#000] hover:-translate-x-1 hover:-translate-y-1 transition-transform">
          <div class="size-16 border-3 border-current flex items-center justify-center font-black text-2xl mb-4">
            {member.name.charAt(0)}
          </div>
          <h3 class="text-xl font-black uppercase">{member.name}</h3>
          <p class="text-xs font-bold uppercase tracking-wider opacity-80 mt-1">{member.role}</p>
        </div>
      {/each}
    </div>
  </div>

  <!-- CTA Box -->
  <div class="border-6 border-black dark:border-white bg-[#FF0055] text-white p-8 md:p-12 shadow-[12px_12px_0_0_#000] flex flex-col md:flex-row items-center justify-between gap-8">
    <div class="space-y-2 text-center md:text-left">
      <h3 class="text-3xl md:text-5xl font-black uppercase tracking-tight">READY TO EXPLORE THE KIT?</h3>
      <p class="text-base md:text-xl font-bold opacity-90">Test all 40+ components, colors, and dark mode interactions.</p>
    </div>
    <Link to="/components">
      <Button variant="secondary" size="xl">
        GO TO UI KIT <ArrowRight size={22} />
      </Button>
    </Link>
  </div>
</div>