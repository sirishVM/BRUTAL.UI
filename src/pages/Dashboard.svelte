<script lang="ts">
  import DashboardLayout from '../components/layout/DashboardLayout.svelte';
  import Card from '../components/ui/Card.svelte';
  import Button from '../components/ui/Button.svelte';
  import Badge from '../components/ui/Badge.svelte';
  import { 
    Users, DollarSign, Activity, ArrowUpRight, 
    ArrowDownRight, Plus, Download, Sparkles, Zap,
    Shield, Terminal, BarChart2
  } from 'lucide-svelte';

  const stats = [
    { title: 'TOTAL USERS', value: '18,492', change: '+24.5%', trend: 'up', bg: 'bg-[#FFE600]', text: 'text-black' },
    { title: 'MONTHLY ARR', value: '$94,250', change: '+18.2%', trend: 'up', bg: 'bg-[#00FFC3]', text: 'text-black' },
    { title: 'ACTIVE SESSIONS', value: '3,810', change: '+8.1%', trend: 'up', bg: 'bg-[#FF0055]', text: 'text-white' }
  ];

  const recentOrders = [
    { id: '#ORD-9821', user: 'Nova Systems', plan: 'Enterprise Annual', amount: '$4,999', status: 'COMPLETED', badge: 'lime' as const },
    { id: '#ORD-9820', user: 'Krypton AI', plan: 'Pro Developer', amount: '$299', status: 'COMPLETED', badge: 'lime' as const },
    { id: '#ORD-9819', user: 'Vortex Design', plan: 'Pro Developer', amount: '$299', status: 'PENDING', badge: 'yellow' as const },
    { id: '#ORD-9818', user: 'Zero Labs', plan: 'Starter Pack', amount: '$49', status: 'FAILED', badge: 'pink' as const }
  ];
</script>

<DashboardLayout>
  <div class="space-y-8">
    <!-- Header Action Bar -->
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-4 border-black dark:border-white pb-6">
      <div>
        <div class="flex items-center gap-2">
          <Badge variant="cyan" size="sm">LIVE PRODUCTION</Badge>
          <span class="text-xs font-bold opacity-60">REGION: US-EAST (N. VIRGINIA)</span>
        </div>
        <h1 class="text-3xl sm:text-5xl font-black uppercase tracking-tight mt-1">
          COMMAND CENTER
        </h1>
      </div>

      <div class="flex items-center gap-3">
        <Button variant="outline" size="sm">
          <Download size={16} /> EXPORT CSV
        </Button>
        <Button variant="primary" size="sm">
          <Plus size={16} /> NEW DEPLOYMENT
        </Button>
      </div>
    </div>

    <!-- Stats Matrix -->
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {#each stats as stat}
        <div class="border-4 border-black dark:border-white {stat.bg} {stat.text} p-6 shadow-[6px_6px_0_0_#000] hover:-translate-x-1 hover:-translate-y-1 transition-transform">
          <div class="flex items-center justify-between text-xs font-black uppercase tracking-wider">
            <span>{stat.title}</span>
            <span class="bg-black text-white px-2 py-0.5 text-[10px] font-black">{stat.change}</span>
          </div>
          <div class="text-4xl sm:text-5xl font-black tracking-tight mt-3">{stat.value}</div>
          <div class="mt-4 pt-3 border-t-2 border-current/20 flex items-center justify-between text-xs font-bold">
            <span>vs previous 30 days</span>
            <span class="font-black">HEALTHY 🟢</span>
          </div>
        </div>
      {/each}
    </div>

    <!-- Main Grid: Recent Activity & Node Status -->
    <div class="grid lg:grid-cols-3 gap-8">
      <!-- Recent Orders Table -->
      <div class="lg:col-span-2 space-y-4">
        <div class="border-4 border-black dark:border-white bg-white dark:bg-[#1E1E1E] shadow-[8px_8px_0_0_#000] p-6">
          <div class="flex items-center justify-between mb-6 pb-4 border-b-2 border-black/10 dark:border-white/10">
            <h3 class="text-xl font-black uppercase tracking-tight">RECENT INCOMING ORDERS</h3>
            <Badge variant="yellow" size="sm">REALTIME</Badge>
          </div>

          <div class="overflow-x-auto">
            <table class="w-full text-left font-bold text-xs sm:text-sm">
              <thead>
                <tr class="border-b-2 border-black dark:border-white text-neutral-500 dark:text-neutral-400 uppercase text-[11px]">
                  <th class="pb-3">Order ID</th>
                  <th class="pb-3">Customer</th>
                  <th class="pb-3">Plan</th>
                  <th class="pb-3">Amount</th>
                  <th class="pb-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-black/10 dark:divide-white/10">
                {#each recentOrders as order}
                  <tr class="hover:bg-[#FFE600]/10 transition-colors">
                    <td class="py-3 font-mono">{order.id}</td>
                    <td class="py-3 font-black">{order.user}</td>
                    <td class="py-3">{order.plan}</td>
                    <td class="py-3 font-black">{order.amount}</td>
                    <td class="py-3 text-right">
                      <Badge variant={order.badge} size="sm">{order.status}</Badge>
                    </td>
                  </tr>
                {/each}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- System Health Card -->
      <div class="space-y-6">
        <Card title="CLUSTER METRICS" variant="yellow">
          <div class="space-y-4 text-black font-bold text-xs sm:text-sm">
            <div>
              <div class="flex justify-between mb-1">
                <span>CPU UTILIZATION</span>
                <span class="font-black">28%</span>
              </div>
              <div class="w-full h-4 border-2 border-black bg-white p-0.5">
                <div class="h-full bg-[#FF0055] w-[28%]"></div>
              </div>
            </div>

            <div>
              <div class="flex justify-between mb-1">
                <span>MEMORY POOL</span>
                <span class="font-black">64%</span>
              </div>
              <div class="w-full h-4 border-2 border-black bg-white p-0.5">
                <div class="h-full bg-black w-[64%]"></div>
              </div>
            </div>

            <div>
              <div class="flex justify-between mb-1">
                <span>DISK IOPS</span>
                <span class="font-black">12%</span>
              </div>
              <div class="w-full h-4 border-2 border-black bg-white p-0.5">
                <div class="h-full bg-[#0066FF] w-[12%]"></div>
              </div>
            </div>

            <div class="pt-2 border-t-2 border-black flex items-center justify-between text-xs">
              <span>SYSTEM STATUS:</span>
              <span class="bg-black text-white px-2 py-0.5 font-black uppercase">ALL OK</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
</DashboardLayout>