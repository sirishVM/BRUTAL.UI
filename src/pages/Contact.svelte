<script lang="ts">
  import Card from '../components/ui/Card.svelte';
  import Button from '../components/ui/Button.svelte';
  import Input from '../components/ui/Input.svelte';
  import Badge from '../components/ui/Badge.svelte';
  import { Mail, MapPin, Phone, Send, Zap, MessageSquare } from 'lucide-svelte';

  let name = '';
  let email = '';
  let message = '';
  let sent = false;

  function handleSubmit() {
    sent = true;
    setTimeout(() => {
      sent = false;
      name = '';
      email = '';
      message = '';
    }, 4000);
  }
</script>

<div class="max-w-6xl mx-auto px-6 py-16 space-y-12">
  <div class="text-center max-w-2xl mx-auto space-y-4">
    <Badge variant="cyan" size="md">DIRECT TRANSMISSION</Badge>
    <h1 class="text-4xl sm:text-6xl md:text-8xl font-black uppercase tracking-tighter">
      SEND A <span class="bg-[#FF0055] text-white px-3 py-1 inline-block -rotate-1">SIGNAL</span>
    </h1>
    <p class="text-base md:text-xl font-bold text-neutral-700 dark:text-neutral-300">
      Got a project, custom feature request, or partnership inquiry? Drop us a line below.
    </p>
  </div>

  <div class="grid lg:grid-cols-5 gap-8 items-start">
    <!-- Contact Info Column -->
    <div class="lg:col-span-2 space-y-6">
      <Card title="TRANSMISSION NODES" variant="yellow">
        <div class="space-y-6 text-black">
          <div class="flex items-start gap-4">
            <div class="size-12 border-3 border-black bg-white flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_#000]">
              <Mail size={22} />
            </div>
            <div>
              <div class="text-xs font-black uppercase opacity-75">EMAIL ADDRESS</div>
              <div class="text-base sm:text-lg font-black break-all">HELLO@BRUTAL.UI</div>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="size-12 border-3 border-black bg-white flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_#000]">
              <MessageSquare size={22} />
            </div>
            <div>
              <div class="text-xs font-black uppercase opacity-75">COMMUNITY DISCORD</div>
              <div class="text-base sm:text-lg font-black">DISCORD.GG/BRUTALUI</div>
            </div>
          </div>

          <div class="flex items-start gap-4">
            <div class="size-12 border-3 border-black bg-white flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_#000]">
              <MapPin size={22} />
            </div>
            <div>
              <div class="text-xs font-black uppercase opacity-75">BASE STATION</div>
              <div class="text-base sm:text-lg font-black">CYBERSPACE / 404 EARTH</div>
            </div>
          </div>
        </div>
      </Card>

      <div class="border-4 border-black dark:border-white bg-[#00FFC3] text-black p-6 shadow-[6px_6px_0_0_#000]">
        <div class="flex items-center gap-2 font-black text-sm uppercase mb-2">
          <Zap size={18} class="fill-black" />
          <span>AVERAGE RESPONSE TIME</span>
        </div>
        <p class="text-3xl font-black">&lt; 2 HOURS</p>
        <p class="text-xs font-bold mt-1">Our engineering team monitors channels 24/7 across all global timezones.</p>
      </div>
    </div>

    <!-- Contact Form Column -->
    <div class="lg:col-span-3">
      <Card title="DISPATCH MESSAGE" variant="white">
        {#if sent}
          <div class="p-8 bg-[#52FF00] text-black border-4 border-black text-center space-y-3 animate-in fade-in">
            <h3 class="text-3xl font-black uppercase">MESSAGE TRANSMITTED! 🚀</h3>
            <p class="font-bold text-sm">We've received your signal and will reply promptly to your inbox.</p>
          </div>
        {:else}
          <form on:submit|preventDefault={handleSubmit} class="space-y-6">
            <Input 
              label="Your Name" 
              placeholder="e.g. Alex Morgan" 
              bind:value={name}
              required 
            />

            <Input 
              label="Email Address" 
              type="email"
              placeholder="you@domain.com" 
              bind:value={email}
              required 
            />

            <div class="space-y-1.5">
              <label for="contact-message" class="block text-xs md:text-sm font-black uppercase tracking-wider text-black dark:text-neutral-200">
                Message Content <span class="text-[#FF0055]">*</span>
              </label>
              <textarea 
                id="contact-message"
                bind:value={message}
                required
                rows={5}
                placeholder="Tell us about your project scope, requirements, or inquiry..."
                class="w-full border-3 md:border-4 border-black dark:border-white bg-white dark:bg-[#1E1E1E] text-black dark:text-white px-4 py-3 font-bold placeholder:text-neutral-400 dark:placeholder:text-neutral-500 shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#FFE600] focus:outline-none focus:shadow-[6px_6px_0_0_#00FFC3] transition-all"
              ></textarea>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              <Send size={18} /> TRANSMIT MESSAGE
            </Button>
          </form>
        {/if}
      </Card>
    </div>
  </div>
</div>