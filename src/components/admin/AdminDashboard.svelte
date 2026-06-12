<script lang="ts">
	import { getStats } from "../../lib/api";

	let { token }: { token: string } = $props();

	let stats: Awaited<ReturnType<typeof getStats>> | null = $state(null);
	let loading = $state(true);

	$effect(() => {
		getStats(token).then((s) => { stats = s; loading = false; }).catch(() => { loading = false; });
	});
</script>

<div class="max-w-6xl mx-auto">
	<h1 class="text-3xl font-black text-neutral-800 mb-8 font-serif">Dashboard</h1>

	{#if loading}
		<div class="flex items-center justify-center h-64">
			<div class="w-10 h-10 border-4 border-rose-300 border-t-transparent rounded-full animate-spin"></div>
		</div>
	{:else if stats}
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
			<div class="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
				<p class="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-1">Ventas Completadas</p>
				<p class="text-4xl font-black text-green-600">{stats.completed_sales}</p>
			</div>
			<div class="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
				<p class="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-1">Ventas Canceladas</p>
				<p class="text-4xl font-black text-red-500">{stats.cancelled_sales}</p>
			</div>
			<div class="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
				<p class="text-sm font-bold uppercase tracking-widest text-neutral-400 mb-1">Total Arreglos</p>
				<p class="text-4xl font-black text-rose-500">{stats.most_viewed.length + stats.most_liked.length || "—"}</p>
			</div>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
			<div class="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
				<h2 class="text-lg font-black text-neutral-800 mb-4 font-serif">Más Vistos</h2>
				{#if stats.most_viewed.length > 0}
					<ul class="space-y-3">
						{#each stats.most_viewed as item}
							<li class="flex justify-between items-center pb-3 border-b border-neutral-100 last:border-0">
								<span class="font-medium text-neutral-700 text-sm truncate mr-4">{item.name}</span>
								<span class="text-rose-500 font-bold text-sm shrink-0">{item.count} vistas</span>
							</li>
						{/each}
					</ul>
				{:else}
					<p class="text-neutral-400 text-sm">Sin datos</p>
				{/if}
			</div>
			<div class="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
				<h2 class="text-lg font-black text-neutral-800 mb-4 font-serif">Más Gustados</h2>
				{#if stats.most_liked.length > 0}
					<ul class="space-y-3">
						{#each stats.most_liked as item}
							<li class="flex justify-between items-center pb-3 border-b border-neutral-100 last:border-0">
								<span class="font-medium text-neutral-700 text-sm truncate mr-4">{item.name}</span>
								<span class="text-rose-500 font-bold text-sm shrink-0">{item.count} likes</span>
							</li>
						{/each}
					</ul>
				{:else}
					<p class="text-neutral-400 text-sm">Sin datos</p>
				{/if}
			</div>
		</div>
	{:else}
		<div class="text-center py-16 bg-white rounded-2xl border border-dashed border-neutral-200">
			<p class="text-neutral-400 font-bold">No se pudieron cargar las estadísticas</p>
		</div>
	{/if}
</div>
