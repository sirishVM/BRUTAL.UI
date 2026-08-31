<script lang="ts">
  import { Link } from 'svelte-routing';
  import Card from '../components/ui/Card.svelte';
  import Button from '../components/ui/Button.svelte';
  import Input from '../components/ui/Input.svelte';
  import Checkbox from '../components/ui/Checkbox.svelte';
  import { Box, Lock, Mail, ArrowRight, Code2 } from 'lucide-svelte';

  let name = '';
  let email = '';
  let password = '';
  let agreed = false;
</script>

<div class="w-full max-w-md mx-auto py-12">
  <!-- Brand Logo Header -->
  <div class="text-center mb-8 space-y-2">
    <Link to="/" class="inline-flex items-center gap-2 font-black text-2xl uppercase tracking-tighter">
      <div class="size-8 bg-[#FFE600] border-2 border-black text-black flex items-center justify-center font-black">
        <Box size={18} strokeWidth={3} />
      </div>
      <span class="text-black dark:text-white">BRUTAL<span class="text-[#FF0055]">.UI</span></span>
    </Link>
    <h1 class="text-3xl sm:text-4xl font-black uppercase tracking-tight text-black dark:text-white">
      CREATE ACCOUNT
    </h1>
    <p class="text-xs font-bold text-neutral-600 dark:text-neutral-400">
      Join creators building high-converting interfaces
    </p>
  </div>

  <Card variant="cyan">
    <form class="space-y-5 text-black">
      <Input 
        label="Full Name" 
        placeholder="e.g. Alex Vance" 
        bind:value={name}
        required 
      />

      <Input 
        label="Email Address" 
        type="email" 
        placeholder="you@domain.xyz" 
        bind:value={email}
        required 
      />

      <Input 
        label="Password"
        type="password" 
        placeholder="••••••••••••" 
        bind:value={password}
        required 
      />

      <div class="pt-1">
        <Checkbox label="I agree to terms & high contrast manifesto" bind:checked={agreed} />
      </div>

      <Button type="submit" variant="primary" size="lg" className="w-full">
        CREATE ACCOUNT <ArrowRight size={18} />
      </Button>

      <div class="text-center pt-2 text-xs font-bold text-black">
        ALREADY REGISTERED? 
        <Link to="/login" class="font-black underline hover:text-[#FF0055] ml-1">SIGN IN</Link>
      </div>
    </form>
  </Card>
</div>