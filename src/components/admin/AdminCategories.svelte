<script lang="ts">
	import { getCategories, createCategory, updateCategory, deleteCategory, type Category } from "../../lib/api";

	let { token }: { token: string } = $props();

	let categories = $state<Category[]>([]);
	let loading = $state(true);
	let newName = $state("");
	let editingId = $state<number | null>(null);
	let editingName = $state("");
	let error = $state("");

	async function load() {
		try { categories = await getCategories(); } catch {}
		loading = false;
	}
	$effect(() => { load(); });

	async function handleCreate() {
		if (!newName.trim()) return;
		error = "";
		try {
			await createCategory(newName.trim(), token);
			newName = "";
			await load();
		} catch (err: any) { error = err.message || "Error"; }
	}

	async function handleUpdate(id: number) {
		if (!editingName.trim()) return;
		error = "";
		try {
			await updateCategory(id, editingName.trim(), token);
			editingId = null;
			await load();
		} catch (err: any) { error = err.message || "Error"; }
	}

	async function handleDelete(id: number) {
		if (!confirm("¿Eliminar esta categoría?")) return;
		try {
			await deleteCategory(id, token);
			await load();
		} catch (err: any) { alert(err.message || "Error"); }
	}
</script>

<div class="max-w-3xl mx-auto">
	<h1 class="text-3xl font-black text-neutral-800 mb-8 font-serif">Categorías</h1>

	<div class="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100 mb-8">
		<div class="flex gap-3">
			<input type="text" bind:value={newName} placeholder="Nombre de la nueva categoría"
				class="flex-1 px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 outline-none focus:ring-4 focus:ring-rose-200 transition-all"
				onkeydown={(e) => { if (e.key === "Enter") handleCreate(); }}
			/>
			<button onclick={handleCreate}
				class="px-6 py-3 rounded-xl bg-linear-to-r from-rose-400 to-sky-400 text-white font-bold shadow-lg hover:shadow-xl transition-all cursor-pointer shrink-0"
			>Agregar</button>
		</div>
		{#if error}<p class="text-red-500 text-sm mt-2 font-medium">{error}</p>{/if}
	</div>

	{#if loading}
		<div class="flex items-center justify-center h-32">
			<div class="w-8 h-8 border-4 border-rose-300 border-t-transparent rounded-full animate-spin"></div>
		</div>
	{:else if categories.length === 0}
		<div class="text-center py-16 bg-white rounded-2xl border border-dashed border-neutral-200">
			<p class="text-neutral-400 font-bold">No hay categorías</p>
		</div>
	{:else}
		<div class="space-y-2">
			{#each categories as cat}
				<div class="bg-white rounded-2xl p-4 shadow-sm border border-neutral-100 flex items-center gap-4">
					{#if editingId === cat.id}
						<input type="text" bind:value={editingName}
							class="flex-1 px-4 py-2 rounded-xl border border-rose-300 bg-rose-50 text-neutral-800 outline-none transition-all"
							onkeydown={(e) => { if (e.key === "Enter") handleUpdate(cat.id); if (e.key === "Escape") editingId = null; }}
						/>
						<button onclick={() => handleUpdate(cat.id)}
							class="px-4 py-2 rounded-xl bg-rose-500 text-white text-sm font-bold hover:bg-rose-600 transition-all cursor-pointer"
						>Guardar</button>
						<button onclick={() => editingId = null}
							class="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-500 text-sm font-bold hover:bg-neutral-200 transition-all cursor-pointer"
						>Cancelar</button>
					{:else}
						<div class="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center font-bold shrink-0">
							{cat.name.charAt(0).toUpperCase()}
						</div>
						<span class="flex-1 font-medium text-neutral-800">{cat.name}</span>
						<button onclick={() => { editingId = cat.id; editingName = cat.name; }}
							class="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-600 text-sm font-bold hover:bg-neutral-200 transition-all cursor-pointer"
						>Editar</button>
						<button onclick={() => handleDelete(cat.id)}
							class="px-4 py-2 rounded-xl bg-red-50 text-red-500 text-sm font-bold hover:bg-red-100 transition-all cursor-pointer"
						>Eliminar</button>
					{/if}
				</div>
			{/each}
		</div>
	{/if}
</div>
