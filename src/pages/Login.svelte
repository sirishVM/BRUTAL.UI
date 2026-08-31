<script lang="ts">
  import { Link } from 'svelte-routing';
  import Card from '../components/ui/Card.svelte';
  import Button from '../components/ui/Button.svelte';
  import Input from '../components/ui/Input.svelte';
  import { Box, Lock, Mail, ArrowRight, Code2 } from 'lucide-svelte';

  let email = '';
  let password = '';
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
      AUTHENTICATE
    </h1>
    <p class="text-xs font-bold text-neutral-600 dark:text-neutral-400">
      Access your account and component workspace
    </p>
  </div>

  <Card variant="yellow">
    <form class="space-y-5 text-black">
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

      <Button type="submit" variant="dark" size="lg" className="w-full">
        SIGN IN <ArrowRight size={18} />
      </Button>

      <div class="relative flex items-center justify-center my-4">
        <div class="border-t-2 border-black w-full"></div>
        <span class="bg-[#FFE600] px-3 font-black text-xs uppercase tracking-wider shrink-0 text-black">OR CONTINUE WITH</span>
      </div>

      <Button type="button" variant="outline" size="md" className="w-full">
        <Code2 size={18} /> SIGN IN WITH GITHUB
      </Button>

      <div class="text-center pt-2 text-xs font-bold text-black">
        DON'T HAVE AN ACCOUNT? 
        <Link to="/register" class="font-black underline hover:text-[#FF0055] ml-1">SIGN UP</Link>
      </div>
    </form>
  </Card>
</div>