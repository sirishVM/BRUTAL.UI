<script lang="ts">
  import Card from '../components/ui/Card.svelte';
  import Button from '../components/ui/Button.svelte';
  import Badge from '../components/ui/Badge.svelte';
  import { Check, Zap, Sparkles, Shield, ArrowRight } from 'lucide-svelte';
  import { Link } from 'svelte-routing';

  let annual = false;

  const plans = [
    {
      name: 'STARTER',
      subtitle: 'For solo creators & hackers',
      monthlyPrice: '$0',
      annualPrice: '$0',
      variant: 'white' as const,
      shadowColor: 'black' as const,
      popular: false,
      features: [
        '1 Production Project',
        'Standard UI Components',
        'Community Discord Support',
        'MIT Commercial License'
      ],
      cta: 'GET STARTED FREE',
      btnVariant: 'outline' as const
    },
    {
      name: 'PRO DEVELOPER',
      subtitle: 'For fast-moving SaaS founders',
      monthlyPrice: '$29',
      annualPrice: '$24',
      variant: 'yellow' as const,
      shadowColor: 'pink' as const,
      popular: true,
      badge: 'MOST POPULAR',
      features: [
        'Unlimited Projects & Apps',
        'Full 40+ UI Kit Access',
        'Light & Dark Theme Engine',
        'Priority 24/7 Slack Access',
        'Lifetime Free Updates',
        'Private GitHub Repo Access'
      ],
      cta: 'CLAIM PRO ACCESS',
      btnVariant: 'primary' as const
    },
    {
      name: 'ENTERPRISE',
      subtitle: 'For design agencies & scale-ups',
      monthlyPrice: '$99',
      annualPrice: '$79',
      variant: 'dark' as const,
      shadowColor: 'cyan' as const,
      popular: false,
      features: [
        'Everything in Pro Developer',
        'Custom Token & Brand Kit',
        '1-on-1 Architecture Review',
        'Dedicated SLA & Support',
        'Custom Component Requests'
      ],
      cta: 'TALK TO TEAM',
      btnVariant: 'accent' as const
    }
  ];
</script>

<div class="max-w-7xl mx-auto px-6 py-16 space-y-16">
  <!-- Header -->
  <div class="text-center max-w-3xl mx-auto space-y-4">
    <Badge variant="lime" size="md">TRANSPARENT PRICING</Badge>
    <h1 class="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter">
      SIMPLE TIERS. <br/><span class="bg-[#FFE600] text-black px-3 py-1 inline-block -rotate-1 border-4 border-black">MAX VALUE.</span>
    </h1>
    <p class="text-base md:text-xl font-bold text-neutral-700 dark:text-neutral-300">
      No hidden fees, no subscriptions you can't cancel. Pick your plan and ship unforgettable interfaces today.
    </p>

    <!-- Billing Cycle Toggle -->
    <div class="pt-6 flex items-center justify-center gap-4">
      <span class="font-black text-sm uppercase {!annual ? 'text-[#FF0055]' : 'opacity-60'}">MONTHLY</span>
      <button 
        on:click={() => annual = !annual}
        class="w-16 h-8 border-3 border-black dark:border-white p-1 bg-white dark:bg-neutral-800 shadow-[3px_3px_0_0_#000] flex items-center transition-colors"
        aria-label="Toggle Annual Billing"
      >
        <div class="size-5 bg-[#FFE600] border-2 border-black transition-transform {annual ? 'translate-x-8' : 'translate-x-0'}"></div>
      </button>
      <span class="font-black text-sm uppercase {annual ? 'text-[#00FFC3]' : 'opacity-60'} flex items-center gap-2">
        ANNUAL <span class="bg-[#52FF00] text-black text-[10px] font-black px-2 py-0.5 border border-black">SAVE 20%</span>
      </span>
    </div>
  </div>

  <!-- Plans Grid -->
  <div class="grid md:grid-cols-3 gap-8 items-stretch">
    {#each plans as plan}
      <div class="relative flex flex-col">
        <Card 
          title={plan.name}
          subtitle={plan.subtitle}
          variant={plan.variant}
          shadowColor={plan.shadowColor}
          badge={plan.badge || ''}
          className="flex-1 flex flex-col justify-between"
        >
          <div>
            <!-- Price Display -->
            <div class="my-6 pb-6 border-b-2 border-current/20">
              <div class="text-4xl sm:text-5xl font-black tracking-tight flex items-baseline gap-1">
                <span>{annual ? plan.annualPrice : plan.monthlyPrice}</span>
                <span class="text-sm font-bold opacity-60">/month</span>
              </div>
              {#if annual && plan.monthlyPrice !== '$0'}
                <p class="text-xs font-bold mt-1 opacity-75">Billed annually (${parseInt(plan.annualPrice.slice(1)) * 12}/yr)</p>
              {/if}
            </div>

            <!-- Features Checklist -->
            <ul class="space-y-3 mb-8">
              {#each plan.features as f}
                <li class="flex items-start gap-2.5 text-xs sm:text-sm font-bold leading-snug">
                  <div class="size-5 border-2 border-current flex items-center justify-center shrink-0 mt-0.5">
                    <Check size={12} strokeWidth={4} />
                  </div>
                  <span>{f}</span>
                </li>
              {/each}
            </ul>
          </div>

          <!-- Action Button -->
          <div class="pt-4">
            <Link to="/register" class="block">
              <Button variant={plan.btnVariant} size="lg" className="w-full">
                {plan.cta}
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    {/each}
  </div>

  <!-- FAQ Teaser -->
  <div class="border-4 border-black dark:border-white bg-[#00FFC3] text-black p-8 shadow-[8px_8px_0_0_#000] flex flex-col sm:flex-row items-center justify-between gap-6">
    <div>
      <h3 class="text-2xl font-black uppercase">NEED A CUSTOM CONTRACT OR INVOICE?</h3>
      <p class="text-sm font-bold mt-1">We support direct wire transfers, purchase orders, and bespoke agency licenses.</p>
    </div>
    <Link to="/contact">
      <Button variant="dark" size="md">
        CONTACT SALES
      </Button>
    </Link>
  </div>
</div>