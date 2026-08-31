<script lang="ts">
  import { 
    Zap, ArrowRight, Check, Star, ShoppingCart, 
    Shield, Globe, Mail, MapPin, Package, HelpCircle, 
    Plus, Sparkles, Box, Cpu, ChevronRight, Layers
  } from 'lucide-svelte';
  import { Link } from 'svelte-routing';
  import Button from '../components/ui/Button.svelte';
  import Card from '../components/ui/Card.svelte';
  import Badge from '../components/ui/Badge.svelte';
  import Accordion from '../components/ui/Accordion.svelte';

  let data = {
    siteName: 'HYPER-GROWTH AI',
    hero: {
      headline: 'BUILD BOLD. SELL HARD.',
      subheadline: 'The high-converting Neo-Brutalist template designed for creators, SaaS founders, and rebel brands who refuse to be boring.',
      ctaText: 'EXPLORE UI KIT',
      heroImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80'
    },
    features: [
      { 
        icon: Zap, 
        title: 'LIGHTNING FAST', 
        description: 'Instant zero-lag Vite + Svelte 5 engine with optimized bundle size.',
        badge: 'SPEED'
      },
      { 
        icon: Shield, 
        title: 'HIGH CONTRAST', 
        description: 'Strict 100% accessible contrast ratio in both light & dark modes.',
        badge: 'ACCESSIBLE'
      },
      { 
        icon: Globe, 
        title: '40+ COMPONENTS', 
        description: 'Complete UI kit with buttons, cards, modals, tables, and form controls.',
        badge: 'COMPLETE'
      }
    ],
    products: [
      {
        name: 'CYBER-DECK PRO',
        price: '$49',
        tag: 'BESTSELLER',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80'
      },
      {
        name: 'BRUTAL SAAS KIT',
        price: '$79',
        tag: 'POPULAR',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80'
      }
    ],
    testimonials: [
      {
        name: 'ELENA ROSTOVA',
        role: 'FOUNDER @ VELOCITY',
        content: 'Our conversion rate jumped 48% after switching to this brutalist design. People literally cannot look away.'
      },
      {
        name: 'MARCUS VANCE',
        role: 'LEAD DESIGNER @ APEX',
        content: 'Finally a brutalist template where dark mode actually works and text is 100% readable everywhere.'
      }
    ],
    faqs: [
      {
        question: 'IS DARK MODE FULLY SUPPORTED?',
        answer: 'Yes! Tailwind is configured with class-based dark mode, and every single card variant enforces crystal clear, readable text contrast.'
      },
      {
        question: 'WHERE CAN I SEE ALL UI COMPONENTS?',
        answer: 'Navigate to the UI Kit page (/components) to explore over 40+ interactive buttons, cards, inputs, switches, badges, and modals.'
      },
      {
        question: 'CAN I USE THIS FOR COMMERCIAL PROJECTS?',
        answer: 'Yes, this template is 100% ready for commercial SaaS apps, landing pages, digital stores, and portfolios.'
      }
    ]
  };
</script>

<div class="brutalist-template">
  <!-- HERO SECTION -->
  <section class="relative pt-12 md:pt-20 pb-16 md:pb-24 border-b-8 border-black dark:border-white bg-[#00FFC3] text-black">
    <div class="max-w-7xl mx-auto px-6">
      <div class="flex flex-col lg:flex-row items-center gap-12">
        <div class="flex-1 space-y-6 md:space-y-8">
          <div class="inline-flex items-center gap-2 bg-black text-white px-4 md:px-6 py-2 border-4 border-black font-black uppercase tracking-tighter -rotate-1 shadow-[4px_4px_0_0_#fff] md:shadow-[6px_6px_0_0_#fff] text-xs md:text-sm">
            <Sparkles size={16} class="text-[#FFE600]" />
            {data.siteName}
          </div>

          <h1 class="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] text-black break-words">
            {data.hero.headline}
          </h1>

          <p class="text-base sm:text-lg md:text-xl font-black text-black max-w-xl leading-snug border-l-8 border-black pl-6">
            {data.hero.subheadline}
          </p>

          <div class="flex flex-wrap gap-4 pt-4">
            <Link to="/components">
              <Button size="lg" variant="primary">
                {data.hero.ctaText} <ArrowRight size={20} />
              </Button>
            </Link>
            <Link to="/pricing">
              <Button size="lg" variant="dark">
                VIEW PRICING
              </Button>
            </Link>
          </div>
        </div>

        <div class="flex-1 w-full max-w-lg lg:max-w-none">
          <div class="border-8 border-black p-4 bg-white shadow-[16px_16px_0_0_#FF0055] -rotate-2">
            <img 
              src={data.hero.heroImage} 
              alt="Hero Preview" 
              class="w-full h-auto object-cover border-4 border-black grayscale hover:grayscale-0 transition-all duration-500" 
            />
            <div class="mt-4 flex items-center justify-between font-black text-black text-xs md:text-sm uppercase">
              <span>● LIVE PREVIEW V2.0</span>
              <span class="bg-[#FFE600] px-2 py-0.5 border-2 border-black">100% RESPONSIVE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- MARQUEE BANNER -->
  <div class="bg-black text-white py-5 overflow-hidden border-b-8 border-black dark:border-white select-none">
    <div class="flex items-center gap-12 animate-marquee whitespace-nowrap font-black uppercase italic tracking-widest text-2xl md:text-4xl">
      {#each [1, 2, 3, 4] as _}
        <span class="flex items-center gap-4">
          <Star class="text-[#FFE600] fill-[#FFE600]" size={28} />
          HIGH VOLTAGE DESIGN
        </span>
        <span class="flex items-center gap-4">
          <Zap class="text-[#00FFC3] fill-[#00FFC3]" size={28} />
          ZERO FLUFF
        </span>
        <span class="flex items-center gap-4">
          <Sparkles class="text-[#FF0055] fill-[#FF0055]" size={28} />
          MAXIMUM CONTRAST
        </span>
      {/each}
    </div>
  </div>

  <!-- FEATURES GRID -->
  <section class="py-20 md:py-28 bg-[#F4F4F0] dark:bg-[#121212] border-b-8 border-black dark:border-white">
    <div class="max-w-7xl mx-auto px-6">
      <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
        <h2 class="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter text-black dark:text-white">
          WHY GO <span class="bg-[#FFE600] text-black px-3 py-1 inline-block -rotate-1 border-4 border-black">BRUTALIST?</span>
        </h2>
        <p class="text-base md:text-xl font-bold text-neutral-700 dark:text-neutral-300">
          Clean lines, loud statements, instant load times, and components that never blend into the background.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        {#each data.features as feature}
          {@const Icon = feature.icon}
          <div class="border-6 border-black bg-[#FFE600] text-black p-8 shadow-[10px_10px_0_0_#000] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[14px_14px_0_0_#000] transition-all flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between mb-6">
                <div class="size-16 border-4 border-black bg-white flex items-center justify-center shadow-[4px_4px_0_0_#000]">
                  <Icon class="size-8 text-black" />
                </div>
                <span class="bg-black text-white text-xs font-black px-2.5 py-1 uppercase">
                  {feature.badge}
                </span>
              </div>
              <h3 class="text-2xl sm:text-3xl font-black uppercase mb-3 leading-tight text-black">
                {feature.title}
              </h3>
              <p class="text-base font-bold text-black leading-snug">
                {feature.description}
              </p>
            </div>
            <div class="mt-8 pt-4 border-t-3 border-black flex items-center justify-between font-black text-xs uppercase">
              <span>EXPLORE CAPABILITIES</span>
              <ArrowRight size={16} />
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- PRODUCTS SHOWCASE -->
  <section class="py-20 md:py-28 bg-[#0066FF] text-white border-b-8 border-black dark:border-white relative overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <span class="bg-black text-[#00FFC3] px-3 py-1 text-xs font-black uppercase border-2 border-white mb-3 inline-block">PRE-BUILT ASSETS</span>
          <h2 class="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
            READY-TO-SHIP
          </h2>
        </div>
        <Link to="/components">
          <Button variant="secondary" size="lg">
            BROWSE ALL IN UI KIT <ArrowRight size={20} />
          </Button>
        </Link>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        {#each data.products as product}
          <div class="border-8 border-white bg-black p-6 shadow-[14px_14px_0_0_#FF0055] hover:-translate-x-1 hover:-translate-y-1 transition-all">
            <div class="aspect-video bg-neutral-900 overflow-hidden mb-6 border-4 border-white relative">
              <img src={product.image} alt={product.name} class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300" />
              <div class="absolute top-3 right-3 bg-[#FF0055] text-white text-xs font-black px-3 py-1 border-2 border-white">
                {product.tag}
              </div>
            </div>
            <div class="flex items-center justify-between gap-4">
              <div>
                <h3 class="text-2xl sm:text-3xl font-black uppercase text-white">{product.name}</h3>
                <div class="text-2xl font-black text-[#00FFC3]">{product.price}</div>
              </div>
              <Link to="/pricing">
                <Button variant="primary" size="md">
                  BUY NOW
                </Button>
              </Link>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="py-20 md:py-28 bg-[#FF0055] text-white border-b-8 border-black dark:border-white">
    <div class="max-w-7xl mx-auto px-6">
      <div class="inline-block bg-black text-white px-6 py-2 border-4 border-white font-black text-2xl md:text-4xl uppercase -rotate-1 mb-12 shadow-[6px_6px_0_0_#FFE600]">
        WHAT THEY SAY
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        {#each data.testimonials as t, i}
          <div class="border-8 border-black bg-white text-black p-8 shadow-[12px_12px_0_0_#000] {i % 2 === 0 ? 'rotate-1' : '-rotate-1'}">
            <div class="text-xl sm:text-2xl font-black mb-6 leading-snug">
              "{t.content}"
            </div>
            <div class="flex items-center gap-4 border-t-4 border-black pt-4">
              <div class="size-12 border-3 border-black bg-[#FFE600] flex items-center justify-center font-black text-lg">
                {t.name.charAt(0)}
              </div>
              <div>
                <div class="font-black text-base uppercase">{t.name}</div>
                <div class="text-xs font-bold text-neutral-600">{t.role}</div>
              </div>
            </div>
          </div>
        {/each}
      </div>
    </div>
  </section>

  <!-- FAQ SECTION -->
  <section class="py-20 md:py-28 bg-[#FFE600] text-black border-b-8 border-black dark:border-white">
    <div class="max-w-4xl mx-auto px-6">
      <h2 class="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter mb-12 italic text-center">
        FREQUENTLY ASKED
      </h2>
      <div class="space-y-4">
        {#each data.faqs as faq, i}
          <Accordion title={faq.question} variant="white" open={i === 0}>
            <p>{faq.answer}</p>
          </Accordion>
        {/each}
      </div>
    </div>
  </section>

  <!-- CTA BANNER -->
  <section class="py-20 md:py-28 bg-[#F4F4F0] dark:bg-[#121212] text-black dark:text-white text-center">
    <div class="max-w-4xl mx-auto px-6 space-y-8">
      <h2 class="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">
        START BUILDING <br/><span class="bg-[#FF0055] text-white px-4 py-1 inline-block -rotate-1">RIGHT NOW</span>
      </h2>
      <p class="text-lg md:text-2xl font-bold max-w-2xl mx-auto">
        Explore 40+ components, customizable tokens, and seamless dark mode synchronization.
      </p>
      <div class="flex flex-wrap justify-center gap-4">
        <Link to="/components">
          <Button size="xl" variant="secondary">
            OPEN UI KIT REPOSITORY <ArrowRight size={24} />
          </Button>
        </Link>
      </div>
    </div>
  </section>
</div>

<style>
  @keyframes marquee {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }
  .animate-marquee {
    animation: marquee 25s linear infinite;
    display: flex;
    width: fit-content;
  }
</style>
