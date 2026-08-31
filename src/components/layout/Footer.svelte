<script lang="ts">
  import { Box, Heart, ArrowUpRight } from 'lucide-svelte';
  import { Link } from 'svelte-routing';
</script>

<footer class="bg-black text-white border-t-8 border-black dark:border-white py-16 px-6 mt-20">
  <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
    <!-- Brand Info -->
    <div class="space-y-4 md:col-span-2">
      <div class="flex items-center gap-2 font-black tracking-tighter text-2xl uppercase">
        <div class="size-8 bg-[#FFE600] border-2 border-white text-black flex items-center justify-center font-black">
          <Box size={18} strokeWidth={3} />
        </div>
        <span>BRUTAL<span class="text-[#FF0055]">.UI</span></span>
      </div>
      <p class="text-sm font-bold text-neutral-400 max-w-md leading-relaxed">
        High impact, unapologetic neo-brutalist frontend template and UI kit built for speed, contrast, and maximum conversions.
      </p>
      <div class="flex gap-3 pt-2">
        <span class="bg-[#FFE600] text-black text-xs font-black px-2.5 py-1 border-2 border-white">SVELTE 5</span>
        <span class="bg-[#00FFC3] text-black text-xs font-black px-2.5 py-1 border-2 border-white">TAILWIND 3</span>
        <span class="bg-[#FF0055] text-white text-xs font-black px-2.5 py-1 border-2 border-white">DARK MODE</span>
      </div>
    </div>

    <!-- Quick Links -->
    <div class="space-y-3 font-bold text-sm">
      <div class="font-black text-xs uppercase tracking-widest text-[#FFE600] mb-2">NAVIGATION</div>
      <ul class="space-y-2">
        <li><Link to="/" class="hover:text-[#FFE600] transition-colors flex items-center gap-1">Home <ArrowUpRight size={14} /></Link></li>
        <li><Link to="/components" class="hover:text-[#FFE600] transition-colors flex items-center gap-1">UI Kit Components <ArrowUpRight size={14} /></Link></li>
        <li><Link to="/about" class="hover:text-[#FFE600] transition-colors flex items-center gap-1">About Us <ArrowUpRight size={14} /></Link></li>
        <li><Link to="/pricing" class="hover:text-[#FFE600] transition-colors flex items-center gap-1">Pricing Plans <ArrowUpRight size={14} /></Link></li>
      </ul>
    </div>

    <!-- System Links -->
    <div class="space-y-3 font-bold text-sm">
      <div class="font-black text-xs uppercase tracking-widest text-[#00FFC3] mb-2">PAGES & APP</div>
      <ul class="space-y-2">
        <li><Link to="/contact" class="hover:text-[#00FFC3] transition-colors">Contact Support</Link></li>
        <li><Link to="/login" class="hover:text-[#00FFC3] transition-colors">Sign In</Link></li>
        <li><Link to="/register" class="hover:text-[#00FFC3] transition-colors">Create Account</Link></li>
        <li><Link to="/app" class="hover:text-[#00FFC3] transition-colors">App Dashboard</Link></li>
      </ul>
    </div>
  </div>

  <div class="max-w-7xl mx-auto mt-12 pt-8 border-t-2 border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-neutral-400">
    <div>© 2026 BRUTAL.UI TEMPLATE. ALL RIGHTS RESERVED.</div>
    <div class="flex items-center gap-6">
      <a href="#terms" class="hover:underline">TERMS</a>
      <a href="#privacy" class="hover:underline">PRIVACY</a>
      <a href="#license" class="hover:underline">MIT LICENSE</a>
    </div>
  </div>
</footer>
