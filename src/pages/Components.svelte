<script lang="ts">
  import { 
    Zap, ArrowRight, Check, Star, Plus, Trash2, Download, Copy,
    Search, Mail, Lock, User, Sparkles, Sliders, Shield, Terminal,
    ExternalLink, Eye, ChevronRight, BarChart3, AlertCircle, CheckCircle2,
    Sun, Moon, Filter, Play, Heart, Send, Layers, Box, Cpu
  } from 'lucide-svelte';
  
  import Card from '../components/ui/Card.svelte';
  import Button from '../components/ui/Button.svelte';
  import Input from '../components/ui/Input.svelte';
  import Accordion from '../components/ui/Accordion.svelte';
  import Badge from '../components/ui/Badge.svelte';
  import Alert from '../components/ui/Alert.svelte';
  import Checkbox from '../components/ui/Checkbox.svelte';
  import Switch from '../components/ui/Switch.svelte';
  import { theme, toggleTheme } from '../stores/theme';

  let activeSection = 'all';
  let copiedColor = '';
  let clickCount = 0;
  let showModal = false;
  let sampleText = '';
  let sampleSelect = 'option1';
  let sampleCheck1 = true;
  let sampleCheck2 = false;
  let sampleSwitch1 = true;
  let sampleSwitch2 = false;
  let sampleRadio = 'radio1';
  let toastMessage = '';

  const colors = [
    { name: 'Brutal Yellow', hex: '#FFE600', textClass: 'text-black', bgClass: 'bg-[#FFE600]' },
    { name: 'Hot Pink', hex: '#FF0055', textClass: 'text-white', bgClass: 'bg-[#FF0055]' },
    { name: 'Cyber Cyan', hex: '#00FFC3', textClass: 'text-black', bgClass: 'bg-[#00FFC3]' },
    { name: 'Acid Lime', hex: '#52FF00', textClass: 'text-black', bgClass: 'bg-[#52FF00]' },
    { name: 'Electric Blue', hex: '#0066FF', textClass: 'text-white', bgClass: 'bg-[#0066FF]' },
    { name: 'Void Black', hex: '#000000', textClass: 'text-white', bgClass: 'bg-black' },
    { name: 'Pure White', hex: '#FFFFFF', textClass: 'text-black', bgClass: 'bg-white' }
  ];

  function copyHex(hex: string) {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(hex);
    }
    copiedColor = hex;
    showToast(`Copied ${hex} to clipboard!`);
    setTimeout(() => {
      copiedColor = '';
    }, 2000);
  }

  function showToast(msg: string) {
    toastMessage = msg;
    setTimeout(() => {
      if (toastMessage === msg) toastMessage = '';
    }, 2500);
  }

  const sections = [
    { id: 'all', label: 'All Components' },
    { id: 'colors', label: 'Colors' },
    { id: 'buttons', label: 'Buttons' },
    { id: 'cards', label: 'Cards' },
    { id: 'forms', label: 'Form Controls' },
    { id: 'badges', label: 'Badges & Alerts' },
    { id: 'accordions', label: 'Accordions' },
    { id: 'tables', label: 'Tables & Stats' },
    { id: 'modals', label: 'Modals & Interactive' }
  ];
</script>

<div class="min-h-screen pb-32">
  <!-- Toast Notification -->
  {#if toastMessage}
    <div class="fixed bottom-6 right-6 z-50 animate-bounce">
      <div class="bg-[#FFE600] text-black border-4 border-black p-4 font-black text-sm uppercase tracking-wider shadow-[6px_6px_0_0_#000] flex items-center gap-3">
        <Zap size={20} class="fill-black" />
        <span>{toastMessage}</span>
      </div>
    </div>
  {/if}

  <!-- Header Banner -->
  <header class="border-b-8 border-black dark:border-white bg-[#FFE600] text-black py-16 px-6 relative overflow-hidden">
    <div class="max-w-7xl mx-auto">
      <div class="flex flex-wrap items-center justify-between gap-6 mb-8">
        <div class="inline-flex items-center gap-2 bg-black text-white px-4 py-1.5 font-black uppercase text-xs md:text-sm tracking-widest border-2 border-black -rotate-1 shadow-[4px_4px_0_0_#fff]">
          <Sparkles size={16} class="text-[#00FFC3]" />
          DESIGN SYSTEM V2.0
        </div>

        <!-- Live Theme Toggle Button -->
        <button 
          on:click={toggleTheme}
          class="flex items-center gap-2 bg-white text-black border-3 border-black px-4 py-2 font-black uppercase text-xs md:text-sm shadow-[4px_4px_0_0_#000] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all active:scale-95"
        >
          {#if $theme === 'dark'}
            <Sun size={18} class="text-amber-500" />
            <span>SWITCH TO LIGHT MODE</span>
          {:else}
            <Moon size={18} class="text-indigo-600" />
            <span>SWITCH TO DARK MODE</span>
          {/if}
        </button>
      </div>

      <h1 class="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-6">
        BRUTALIST <span class="bg-black text-white px-3 py-1 inline-block -rotate-1 shadow-[6px_6px_0_0_#FF0055]">UI KIT</span>
      </h1>
      <p class="text-lg md:text-2xl font-black max-w-3xl leading-snug border-l-8 border-black pl-6 my-6">
        High-energy, high-contrast, battle-tested neo-brutalist component library. Optimized for crystal clear readability in both light & dark themes.
      </p>

      <!-- Quick Badges -->
      <div class="flex flex-wrap gap-3 pt-4">
        <Badge variant="pink" size="md">40+ COMPONENTS</Badge>
        <Badge variant="cyan" size="md">100% CONTRAST ACCESSIBLE</Badge>
        <Badge variant="lime" size="md">TAILWIND V3 READY</Badge>
        <Badge variant="dark" size="md">DARK MODE SYNCED</Badge>
      </div>
    </div>
  </header>

  <!-- Sticky Nav Filter -->
  <nav class="sticky top-[69px] z-40 bg-white dark:bg-[#18181b] border-b-4 border-black dark:border-white px-6 py-3 shadow-[0_4px_0_0_rgba(0,0,0,0.1)]">
    <div class="max-w-7xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
      {#each sections as s}
        <button
          on:click={() => activeSection = s.id}
          class="shrink-0 px-3.5 py-1.5 font-black uppercase text-xs md:text-sm tracking-wider border-2 border-black dark:border-white transition-all {activeSection === s.id ? 'bg-[#FF0055] text-white shadow-[3px_3px_0_0_#000] dark:shadow-[3px_3px_0_0_#FFE600]' : 'bg-transparent text-black dark:text-white hover:bg-neutral-200 dark:hover:bg-neutral-800'}"
        >
          {s.label}
        </button>
      {/each}
    </div>
  </nav>

  <!-- Main Container -->
  <div class="max-w-7xl mx-auto px-6 py-12 space-y-20">

    <!-- 1. COLOR PALETTE -->
    {#if activeSection === 'all' || activeSection === 'colors'}
      <section id="colors" class="space-y-6">
        <div class="flex items-center gap-3 border-b-4 border-black dark:border-white pb-3">
          <div class="p-2 bg-[#FFE600] text-black border-2 border-black font-black">01</div>
          <h2 class="text-2xl md:text-4xl font-black uppercase tracking-tight">Design Tokens & Palette</h2>
        </div>
        <p class="text-sm md:text-base font-bold text-neutral-600 dark:text-neutral-400">
          Click any color block to copy its hex code to clipboard. Every color has calibrated high-contrast typography.
        </p>

        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {#each colors as c}
            <button
              on:click={() => copyHex(c.hex)}
              class="group relative border-4 border-black dark:border-white p-4 {c.bgClass} {c.textClass} text-left shadow-[5px_5px_0_0_#000] dark:shadow-[5px_5px_0_0_#fff] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[7px_7px_0_0_#000] transition-all cursor-pointer aspect-square flex flex-col justify-between"
            >
              <div class="flex justify-between items-start">
                <span class="text-xs font-black uppercase opacity-90">{c.name}</span>
                <Copy size={16} class="opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
              </div>
              <div>
                <div class="text-sm md:text-base font-black tracking-wider">{c.hex}</div>
                <div class="text-[10px] font-bold opacity-75">
                  {copiedColor === c.hex ? 'COPIED!' : 'CLICK TO COPY'}
                </div>
              </div>
            </button>
          {/each}
        </div>
      </section>
    {/if}

    <!-- 2. BUTTONS ARSENAL -->
    {#if activeSection === 'all' || activeSection === 'buttons'}
      <section id="buttons" class="space-y-8">
        <div class="flex items-center gap-3 border-b-4 border-black dark:border-white pb-3">
          <div class="p-2 bg-[#FF0055] text-white border-2 border-black font-black">02</div>
          <h2 class="text-2xl md:text-4xl font-black uppercase tracking-tight">Buttons & Actions</h2>
        </div>

        <!-- Variant Showcase -->
        <div class="bg-white dark:bg-[#1E1E1E] border-4 border-black dark:border-white p-6 md:p-8 shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#FFE600] space-y-6">
          <h3 class="text-xl font-black uppercase tracking-wide">Button Variants</h3>
          <div class="flex flex-wrap gap-4 items-center">
            <Button variant="primary" on:click={() => showToast('Primary button clicked!')}>
              <Zap size={18} /> Primary Pink
            </Button>
            <Button variant="secondary" on:click={() => showToast('Secondary button clicked!')}>
              <Sparkles size={18} /> Secondary Yellow
            </Button>
            <Button variant="accent" on:click={() => showToast('Cyan Accent clicked!')}>
              <Cpu size={18} /> Cyber Cyan
            </Button>
            <Button variant="dark" on:click={() => showToast('Dark button clicked!')}>
              <Terminal size={18} /> Dark Brutal
            </Button>
            <Button variant="outline" on:click={() => showToast('Outline button clicked!')}>
              Outline Mode
            </Button>
            <Button variant="danger" on:click={() => showToast('Danger button clicked!')}>
              <Trash2 size={18} /> Destructive
            </Button>
            <Button variant="ghost" on:click={() => showToast('Ghost button clicked!')}>
              Ghost Button
            </Button>
          </div>
        </div>

        <!-- Sizing & Icons -->
        <div class="grid md:grid-cols-2 gap-8">
          <div class="bg-white dark:bg-[#1E1E1E] border-4 border-black dark:border-white p-6 shadow-[6px_6px_0_0_#000] space-y-4">
            <h3 class="text-lg font-black uppercase">Size Scales</h3>
            <div class="flex flex-wrap items-center gap-3">
              <Button size="sm" variant="secondary">Small (sm)</Button>
              <Button size="md" variant="primary">Medium (md)</Button>
              <Button size="lg" variant="accent">Large (lg)</Button>
            </div>
            <div class="pt-2">
              <Button size="xl" variant="dark" className="w-full">
                Extra Large (xl) CTA Banner
              </Button>
            </div>
          </div>

          <div class="bg-white dark:bg-[#1E1E1E] border-4 border-black dark:border-white p-6 shadow-[6px_6px_0_0_#000] space-y-4">
            <h3 class="text-lg font-black uppercase">Icon & Interactive States</h3>
            <div class="flex flex-wrap items-center gap-3">
              <Button size="icon" variant="primary" on:click={() => showToast('Favorited!')} aria-label="Favorite">
                <Heart size={20} />
              </Button>
              <Button size="icon" variant="secondary" on:click={() => showToast('Downloaded!')} aria-label="Download">
                <Download size={20} />
              </Button>
              <Button size="icon" variant="accent" on:click={() => showToast('Sent!')} aria-label="Send">
                <Send size={20} />
              </Button>
              <Button size="icon" variant="dark" on:click={() => showToast('Settings!')} aria-label="Settings">
                <Sliders size={20} />
              </Button>
              <Button disabled variant="primary">
                Disabled State
              </Button>
            </div>
            
            <!-- Live Clicker Demo -->
            <div class="pt-4 border-t-2 border-black/10 dark:border-white/10 flex items-center justify-between">
              <span class="text-sm font-bold">Interactive Click Counter:</span>
              <Button 
                variant="secondary" 
                size="sm" 
                on:click={() => { clickCount += 1; showToast(`Clicked ${clickCount} times!`); }}
              >
                CLICKS: {clickCount} 🚀
              </Button>
            </div>
          </div>
        </div>
      </section>
    {/if}

    <!-- 3. CARDS & CONTAINERS -->
    {#if activeSection === 'all' || activeSection === 'cards'}
      <section id="cards" class="space-y-8">
        <div class="flex items-center gap-3 border-b-4 border-black dark:border-white pb-3">
          <div class="p-2 bg-[#00FFC3] text-black border-2 border-black font-black">03</div>
          <h2 class="text-2xl md:text-4xl font-black uppercase tracking-tight">Cards & Containers</h2>
        </div>
        <p class="text-sm md:text-base font-bold text-neutral-600 dark:text-neutral-400">
          All cards guarantee 100% text readability. High-contrast typography is strictly enforced on all backgrounds.
        </p>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- Card 1: Brutal Yellow -->
          <Card 
            title="BRUTAL YELLOW" 
            subtitle="Default signature card"
            variant="yellow" 
            badge="FEATURED"
          >
            <p class="text-black font-bold text-sm md:text-base leading-relaxed">
              Crisp jet-black typography on electric yellow. Includes bold 4px outer borders, deep hard shadows, and micro-hover lifts.
            </p>
            <div slot="footer">
              <span class="text-xs font-black uppercase text-black">STATUS: ACTIVE</span>
              <Button size="sm" variant="dark">EXPLORE</Button>
            </div>
          </Card>

          <!-- Card 2: Cyber Cyan -->
          <Card 
            title="CYBER CYAN" 
            subtitle="High energy accent card"
            variant="cyan" 
            badge="POPULAR"
          >
            <p class="text-black font-bold text-sm md:text-base leading-relaxed">
              Maximum contrast cyan container. Perfect for highlighted tools, SaaS features, and priority announcements.
            </p>
            <div slot="footer">
              <span class="text-xs font-black uppercase text-black">TIER: PRO</span>
              <Button size="sm" variant="primary">UPGRADE</Button>
            </div>
          </Card>

          <!-- Card 3: Hot Pink -->
          <Card 
            title="HOT PINK" 
            subtitle="Destructive & Attention"
            variant="pink" 
            badge="HOT"
          >
            <p class="text-white font-bold text-sm md:text-base leading-relaxed">
              Vibrant saturated pink card with stark white readable typography. Great for sales, limited offers, and alerts.
            </p>
            <div slot="footer">
              <span class="text-xs font-black uppercase text-white">SAVE 50%</span>
              <Button size="sm" variant="secondary">CLAIM</Button>
            </div>
          </Card>

          <!-- Card 4: Stark White / Dark Adaptable -->
          <Card 
            title="ADAPTIVE CARD" 
            subtitle="Switches light/dark cleanly"
            variant="white" 
            shadowColor="black"
            badge="THEMED"
          >
            <p class="font-bold text-sm md:text-base leading-relaxed">
              Adapts dynamically from clean white to dark charcoal, keeping text sharp, clear, and perfectly readable.
            </p>
            <div slot="footer">
              <span class="text-xs font-black uppercase opacity-75">THEME SAFE</span>
              <Button size="sm" variant="accent">LEARN</Button>
            </div>
          </Card>

          <!-- Card 5: KPI / Metric Stat Card -->
          <div class="border-4 border-black dark:border-white bg-[#52FF00] text-black p-6 shadow-[6px_6px_0_0_#000] space-y-4 hover:-translate-x-1 hover:-translate-y-1 transition-transform">
            <div class="flex items-center justify-between">
              <span class="text-xs font-black uppercase tracking-wider">MONTHLY REVENUE</span>
              <span class="bg-black text-white text-[10px] font-black px-2 py-0.5 uppercase">+42.8%</span>
            </div>
            <div class="text-4xl md:text-5xl font-black tracking-tight">$128,450</div>
            <div class="border-t-2 border-black pt-3 flex items-center justify-between text-xs font-bold">
              <span>Target: $100K</span>
              <span class="font-black">128% OF GOAL 🎯</span>
            </div>
          </div>

          <!-- Card 6: Testimonial Card -->
          <div class="border-4 border-black dark:border-white bg-black text-white p-6 shadow-[6px_6px_0_0_#00FFC3] space-y-4 hover:-translate-x-1 hover:-translate-y-1 transition-transform">
            <div class="flex items-center gap-1 text-[#FFE600]">
              {#each [1,2,3,4,5] as _}
                <Star size={18} class="fill-current" />
              {/each}
            </div>
            <p class="text-sm md:text-base font-bold italic leading-relaxed text-neutral-200">
              "This template is pure fire. The brutalist style stands out immediately and the dark mode is razor sharp."
            </p>
            <div class="flex items-center gap-3 pt-2 border-t-2 border-neutral-700">
              <div class="size-10 border-2 border-white bg-[#FF0055] text-white flex items-center justify-center font-black">
                A
              </div>
              <div>
                <div class="font-black text-xs uppercase text-white">Alex Rivera</div>
                <div class="text-[10px] font-bold text-[#00FFC3]">Founder @ CyberForge</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    {/if}

    <!-- 4. FORM CONTROLS & INPUTS -->
    {#if activeSection === 'all' || activeSection === 'forms'}
      <section id="forms" class="space-y-8">
        <div class="flex items-center gap-3 border-b-4 border-black dark:border-white pb-3">
          <div class="p-2 bg-[#52FF00] text-black border-2 border-black font-black">04</div>
          <h2 class="text-2xl md:text-4xl font-black uppercase tracking-tight">Form Inputs & Controls</h2>
        </div>

        <div class="grid md:grid-cols-2 gap-8">
          <!-- Text Inputs & Select -->
          <div class="bg-white dark:bg-[#1E1E1E] border-4 border-black dark:border-white p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
            <h3 class="text-xl font-black uppercase">Text Fields</h3>
            
            <Input 
              label="Full Name" 
              placeholder="e.g. Satoshi Nakamoto" 
              helper="Your public legal or pseudonym name"
              required
            />

            <Input 
              label="Email Address" 
              type="email"
              placeholder="you@domain.xyz" 
            />

            <Input 
              label="Validation Error State" 
              value="invalid_api_key_format" 
              error="API Key must begin with 'brut_live_'" 
            />

            <div class="space-y-1.5">
              <label for="plan-select-input" class="block text-xs md:text-sm font-black uppercase tracking-wider text-black dark:text-neutral-200">
                Plan Selection
              </label>
              <select 
                id="plan-select-input"
                bind:value={sampleSelect}
                class="w-full border-3 md:border-4 border-black dark:border-white bg-white dark:bg-[#1E1E1E] text-black dark:text-white px-4 py-3 font-bold shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#FFE600] focus:outline-none cursor-pointer"
              >
                <option value="option1">⚡ Starter Tier — $0/mo</option>
                <option value="option2">🚀 Pro Tier — $29/mo</option>
                <option value="option3">👑 Enterprise Tier — $199/mo</option>
              </select>
            </div>
          </div>

          <!-- Toggles, Checkboxes, Textarea & Dropzone -->
          <div class="bg-white dark:bg-[#1E1E1E] border-4 border-black dark:border-white p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
            <h3 class="text-xl font-black uppercase">Switches & Selectors</h3>

            <div class="space-y-4">
              <div class="p-4 border-3 border-black dark:border-white bg-[#F4F4F0] dark:bg-neutral-900 flex items-center justify-between">
                <span class="font-black text-sm uppercase">Automatic Backups</span>
                <Switch bind:checked={sampleSwitch1} />
              </div>

              <div class="p-4 border-3 border-black dark:border-white bg-[#F4F4F0] dark:bg-neutral-900 flex items-center justify-between">
                <span class="font-black text-sm uppercase">Developer Dark Mode API</span>
                <Switch bind:checked={sampleSwitch2} />
              </div>
            </div>

            <div class="space-y-3 pt-2">
              <h4 class="text-xs font-black uppercase tracking-wider text-neutral-600 dark:text-neutral-400">Checkboxes</h4>
              <div class="flex flex-col gap-3">
                <Checkbox label="Agree to Terms & High Octane Policies" bind:checked={sampleCheck1} />
                <Checkbox label="Subscribe to weekly brutalist newsletter" bind:checked={sampleCheck2} />
              </div>
            </div>

            <!-- Brutalist Dropzone -->
            <div class="pt-2">
              <span class="block text-xs md:text-sm font-black uppercase tracking-wider mb-2">
                File Attachment
              </span>
              <div class="border-4 border-dashed border-black dark:border-white p-6 text-center bg-[#F4F4F0] dark:bg-neutral-900 hover:bg-[#FFE600]/20 cursor-pointer transition-colors">
                <Download size={28} class="mx-auto mb-2 text-black dark:text-white" />
                <p class="font-black text-xs md:text-sm uppercase">DRAG & DROP ASSETS HERE</p>
                <p class="text-[10px] font-bold text-neutral-500 mt-1">PNG, JPG, SVG UP TO 25MB</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    {/if}

    <!-- 5. BADGES & ALERTS -->
    {#if activeSection === 'all' || activeSection === 'badges'}
      <section id="badges" class="space-y-8">
        <div class="flex items-center gap-3 border-b-4 border-black dark:border-white pb-3">
          <div class="p-2 bg-[#FF5C00] text-white border-2 border-black font-black">05</div>
          <h2 class="text-2xl md:text-4xl font-black uppercase tracking-tight">Badges & Notification Banners</h2>
        </div>

        <!-- Badges Matrix -->
        <div class="bg-white dark:bg-[#1E1E1E] border-4 border-black dark:border-white p-6 md:p-8 shadow-[8px_8px_0_0_#000] space-y-6">
          <h3 class="text-xl font-black uppercase">Status Badges</h3>
          <div class="flex flex-wrap gap-3 items-center">
            <Badge variant="yellow">⚡ FEATURED</Badge>
            <Badge variant="pink">🔥 SALE -50%</Badge>
            <Badge variant="cyan">🚀 BETA V2</Badge>
            <Badge variant="lime">✓ ONLINE</Badge>
            <Badge variant="dark">👑 PRO ONLY</Badge>
            <Badge variant="white">⚙ STAGING</Badge>
          </div>

          <h3 class="text-xl font-black uppercase pt-4">Small Indicator Badges</h3>
          <div class="flex flex-wrap gap-3 items-center">
            <Badge variant="lime" size="sm">ACTIVE</Badge>
            <Badge variant="pink" size="sm">FAILED</Badge>
            <Badge variant="yellow" size="sm">QUEUED</Badge>
            <Badge variant="cyan" size="sm">SYNCED</Badge>
            <Badge variant="dark" size="sm">LOCKED</Badge>
          </div>
        </div>

        <!-- Alerts Gallery -->
        <div class="space-y-4">
          <Alert variant="success" title="PAYMENT PROCESSED SUCCESSFULLY" dismissible>
            Your transaction of $499.00 has been verified on the ledger. Receipt #84920.
          </Alert>

          <Alert variant="warning" title="STORAGE LIMIT WARNING" dismissible>
            You have used 85% of your high-speed cloud bandwidth. Consider upgrading to Enterprise.
          </Alert>

          <Alert variant="error" title="DEPLOYMENT FAILED" dismissible>
            Build pipeline encountered 0 errors but was aborted due to unauthorized access token.
          </Alert>

          <Alert variant="info" title="SYSTEM MAINTENANCE NOTICE" dismissible>
            Scheduled cluster performance upgrade this Sunday at 02:00 UTC. Zero downtime expected.
          </Alert>
        </div>
      </section>
    {/if}

    <!-- 6. ACCORDIONS & FAQS -->
    {#if activeSection === 'all' || activeSection === 'accordions'}
      <section id="accordions" class="space-y-8">
        <div class="flex items-center gap-3 border-b-4 border-black dark:border-white pb-3">
          <div class="p-2 bg-[#0066FF] text-white border-2 border-black font-black">06</div>
          <h2 class="text-2xl md:text-4xl font-black uppercase tracking-tight">Accordions & Disclosures</h2>
        </div>

        <div class="max-w-4xl space-y-4">
          <Accordion title="HOW DOES THE DUAL THEME ENGINE WORK?" variant="yellow" open={true}>
            <p>
              Tailwind CSS v3 operates with class-based dark mode (<code class="bg-black text-white px-1.5 py-0.5 font-mono text-xs">darkMode: 'class'</code>). The theme state is bound to a reactive Svelte store synchronized with <code class="bg-black text-white px-1.5 py-0.5 font-mono text-xs">localStorage</code> and updates the root HTML tag instantly.
            </p>
          </Accordion>

          <Accordion title="IS CONTRAST GUARANTEED IN CARDS AND BANNERS?" variant="white">
            <p>
              Yes! Every card variant sets explicit background and foreground color pairings. Yellow, cyan, and lime containers always use bold jet-black typography, while dark containers enforce crisp white text.
            </p>
          </Accordion>

          <Accordion title="CAN I CUSTOMIZE THE NEO-BRUTALIST SHADOWS?" variant="cyan">
            <p>
              Absolutely. Tailwind is preconfigured with custom shadow tokens like <code class="bg-black text-white px-1.5 py-0.5 font-mono text-xs">shadow-brutal</code>, <code class="bg-black text-white px-1.5 py-0.5 font-mono text-xs">shadow-brutal-lg</code>, and multi-colored shadows (<code class="bg-black text-white px-1.5 py-0.5 font-mono text-xs">#FF0055</code>, <code class="bg-black text-white px-1.5 py-0.5 font-mono text-xs">#FFE600</code>, <code class="bg-black text-white px-1.5 py-0.5 font-mono text-xs">#00FFC3</code>).
            </p>
          </Accordion>

          <Accordion title="ARE THESE COMPONENTS FULLY RESPONSIVE?" variant="dark">
            <p>
              Every element adapts flawlessly from mobile screens to ultrawide displays with fluid font scalings and responsive grid layouts.
            </p>
          </Accordion>
        </div>
      </section>
    {/if}

    <!-- 7. TABLES & DATA STATS -->
    {#if activeSection === 'all' || activeSection === 'tables'}
      <section id="tables" class="space-y-8">
        <div class="flex items-center gap-3 border-b-4 border-black dark:border-white pb-3">
          <div class="p-2 bg-[#7928CA] text-white border-2 border-black font-black">07</div>
          <h2 class="text-2xl md:text-4xl font-black uppercase tracking-tight">Tables & Data Stats</h2>
        </div>

        <!-- Metric Counter Grid -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div class="border-4 border-black dark:border-white bg-[#FFE600] text-black p-5 shadow-[5px_5px_0_0_#000]">
            <div class="text-xs font-black uppercase">ACTIVE USERS</div>
            <div class="text-3xl md:text-4xl font-black mt-2">128,490</div>
            <div class="text-xs font-bold mt-1 text-black/80">+14% vs last week</div>
          </div>
          <div class="border-4 border-black dark:border-white bg-[#00FFC3] text-black p-5 shadow-[5px_5px_0_0_#000]">
            <div class="text-xs font-black uppercase">CONVERSION RATE</div>
            <div class="text-3xl md:text-4xl font-black mt-2">14.8%</div>
            <div class="text-xs font-bold mt-1 text-black/80">+3.2% vs benchmark</div>
          </div>
          <div class="border-4 border-black dark:border-white bg-[#FF0055] text-white p-5 shadow-[5px_5px_0_0_#000]">
            <div class="text-xs font-black uppercase">API UPTIME</div>
            <div class="text-3xl md:text-4xl font-black mt-2">99.99%</div>
            <div class="text-xs font-bold mt-1 text-white/90">0 outages 30d</div>
          </div>
          <div class="border-4 border-black dark:border-white bg-black text-white p-5 shadow-[5px_5px_0_0_#00FFC3]">
            <div class="text-xs font-black uppercase text-[#FFE600]">LATENCY (P99)</div>
            <div class="text-3xl md:text-4xl font-black mt-2">18ms</div>
            <div class="text-xs font-bold mt-1 text-neutral-300">Global edge CDN</div>
          </div>
        </div>

        <!-- Brutalist Data Table -->
        <div class="border-4 border-black dark:border-white bg-white dark:bg-[#1E1E1E] shadow-[8px_8px_0_0_#000] overflow-x-auto">
          <table class="w-full text-left border-collapse">
            <thead>
              <tr class="bg-black text-white border-b-4 border-black dark:border-white text-xs md:text-sm font-black uppercase">
                <th class="p-4">Customer</th>
                <th class="p-4">Plan</th>
                <th class="p-4">Status</th>
                <th class="p-4">Amount</th>
                <th class="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="font-bold text-xs md:text-sm divide-y-2 divide-black dark:divide-white/20">
              <tr class="hover:bg-[#FFE600]/20 transition-colors">
                <td class="p-4 flex items-center gap-3">
                  <div class="size-8 bg-[#FFE600] text-black border-2 border-black flex items-center justify-center font-black">
                    N
                  </div>
                  <div>
                    <div class="font-black">Nexus Labs</div>
                    <div class="text-[10px] opacity-60">nexus@cyber.io</div>
                  </div>
                </td>
                <td class="p-4">Enterprise Plus</td>
                <td class="p-4"><Badge variant="lime" size="sm">ACTIVE</Badge></td>
                <td class="p-4 font-black">$4,999/mo</td>
                <td class="p-4 text-right">
                  <Button size="sm" variant="dark">Manage</Button>
                </td>
              </tr>
              <tr class="hover:bg-[#FFE600]/20 transition-colors">
                <td class="p-4 flex items-center gap-3">
                  <div class="size-8 bg-[#00FFC3] text-black border-2 border-black flex items-center justify-center font-black">
                    K
                  </div>
                  <div>
                    <div class="font-black">Krypton AI</div>
                    <div class="text-[10px] opacity-60">contact@krypton.dev</div>
                  </div>
                </td>
                <td class="p-4">Pro Developer</td>
                <td class="p-4"><Badge variant="cyan" size="sm">PROCESSING</Badge></td>
                <td class="p-4 font-black">$299/mo</td>
                <td class="p-4 text-right">
                  <Button size="sm" variant="outline">View</Button>
                </td>
              </tr>
              <tr class="hover:bg-[#FFE600]/20 transition-colors">
                <td class="p-4 flex items-center gap-3">
                  <div class="size-8 bg-[#FF0055] text-white border-2 border-black flex items-center justify-center font-black">
                    V
                  </div>
                  <div>
                    <div class="font-black">Vortex Studio</div>
                    <div class="text-[10px] opacity-60">hi@vortex.design</div>
                  </div>
                </td>
                <td class="p-4">Starter</td>
                <td class="p-4"><Badge variant="pink" size="sm">OVERDUE</Badge></td>
                <td class="p-4 font-black">$29/mo</td>
                <td class="p-4 text-right">
                  <Button size="sm" variant="danger">Retry</Button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    {/if}

    <!-- 8. MODALS & INTERACTIVE OVERLAYS -->
    {#if activeSection === 'all' || activeSection === 'modals'}
      <section id="modals" class="space-y-8">
        <div class="flex items-center gap-3 border-b-4 border-black dark:border-white pb-3">
          <div class="p-2 bg-black text-white border-2 border-black font-black">08</div>
          <h2 class="text-2xl md:text-4xl font-black uppercase tracking-tight">Interactive Modals & Dialogs</h2>
        </div>

        <div class="bg-white dark:bg-[#1E1E1E] border-4 border-black dark:border-white p-8 shadow-[8px_8px_0_0_#000] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 class="text-2xl font-black uppercase">Live Modal Demonstration</h3>
            <p class="text-sm font-bold text-neutral-600 dark:text-neutral-400 mt-1 max-w-xl">
              Trigger a brutalist dialog box featuring backdrop blur, hard offset drop shadows, and high-visibility action buttons.
            </p>
          </div>
          <Button variant="primary" size="lg" on:click={() => showModal = true}>
            <Eye size={20} /> OPEN MODAL DEMO
          </Button>
        </div>
      </section>
    {/if}

  </div>

  <!-- Interactive Modal Box -->
  {#if showModal}
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in">
      <div 
        class="w-full max-w-lg border-6 border-black dark:border-white bg-[#FFE600] text-black p-8 shadow-[12px_12px_0_0_#000] dark:shadow-[12px_12px_0_0_#FF0055] space-y-6 relative"
      >
        <div class="flex items-center justify-between border-b-4 border-black pb-4">
          <h3 class="text-2xl md:text-3xl font-black uppercase tracking-tight">
            CONFIRM ACTION
          </h3>
          <button 
            on:click={() => showModal = false}
            class="size-10 border-3 border-black bg-white flex items-center justify-center font-black hover:bg-[#FF0055] hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        <div class="space-y-4">
          <p class="text-base font-black leading-snug">
            Are you ready to deploy these high-converting neo-brutalist components to production?
          </p>
          <div class="p-4 border-3 border-black bg-white text-black font-mono text-xs font-bold space-y-1">
            <div>✓ Tailwind darkMode configured</div>
            <div>✓ High contrast typography active</div>
            <div>✓ 40+ Components tested</div>
          </div>
        </div>

        <div class="flex flex-wrap gap-4 pt-4 border-t-4 border-black justify-end">
          <Button variant="outline" on:click={() => showModal = false}>
            Cancel
          </Button>
          <Button variant="dark" on:click={() => { showModal = false; showToast('Deployment Triggered! 🚀'); }}>
            Confirm & Deploy
          </Button>
        </div>
      </div>
    </div>
  {/if}
</div>