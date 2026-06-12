<script lang="ts">
	import { getArrangements, createArrangement, updateArrangement, deleteArrangement, type Arrangement, getCategories } from "../../lib/api";

	let { token }: { token: string } = $props();

	let arrangements = $state<Arrangement[]>([]);
	let categories: Awaited<ReturnType<typeof getCategories>> = $state([]);
	let loading = $state(true);
	let showModal = $state(false);
	let editing = $state<Arrangement | null>(null);
	let title = $state("");
	let description = $state("");
	let price = $state("");
	let categoryId = $state("");
	let photos: File[] = $state([]);
	let saving = $state(false);
	let error = $state("");

	async function load() {
		try {
			[arrangements, categories] = await Promise.all([getArrangements(), getCategories()]);
		} catch {}
		loading = false;
	}
	$effect(() => { load(); });

	function openCreate() {
		editing = null;
		title = ""; description = ""; price = ""; categoryId = ""; photos = []; error = "";
		showModal = true;
	}

	function openEdit(a: Arrangement) {
		editing = a;
		title = a.title;
		description = a.description || "";
		price = String(a.price);
		categoryId = a.category_id ? String(a.category_id) : "";
		photos = [];
		error = "";
		showModal = true;
	}

	async function handleSave() {
		if (!title.trim()) { error = "El título es obligatorio"; return; }
		saving = true;
		error = "";
		try {
			const fd = new FormData();
			fd.append("title", title.trim());
			fd.append("description", description.trim());
			fd.append("price", price);
			if (categoryId) fd.append("category_id", categoryId);
			photos.forEach((f, i) => { if (i < 4) fd.append(`photo${i + 1}`, f); });

			if (editing) {
				await updateArrangement(editing.id, fd, token);
			} else {
				await createArrangement(fd, token);
			}
			showModal = false;
			await load();
		} catch (err: any) {
			error = err.message || "Error al guardar";
		} finally {
			saving = false;
		}
	}

	async function handleDelete(id: number) {
		if (!confirm("¿Eliminar este arreglo?")) return;
		try {
			await deleteArrangement(id, token);
			await load();
		} catch (err: any) {
			alert(err.message || "Error al eliminar");
		}
	}

	function handlePhotoChange(e: Event) {
		const input = e.target as HTMLInputElement;
		if (input.files) photos = Array.from(input.files).slice(0, 4);
	}
</script>

<div class="max-w-6xl mx-auto">
	<div class="flex justify-between items-center mb-8">
		<h1 class="text-3xl font-black text-neutral-800 font-serif">Arreglos</h1>
		<button onclick={openCreate}
			class="px-6 py-3 rounded-xl bg-linear-to-r from-rose-400 to-sky-400 text-white font-bold shadow-lg hover:shadow-xl transition-all cursor-pointer"
		>+ Nuevo Arreglo</button>
	</div>

	{#if loading}
		<div class="flex items-center justify-center h-64">
			<div class="w-10 h-10 border-4 border-rose-300 border-t-transparent rounded-full animate-spin"></div>
		</div>
	{:else if arrangements.length === 0}
		<div class="text-center py-24 bg-white rounded-2xl border border-dashed border-neutral-200">
			<p class="text-neutral-400 font-bold">No hay arreglos aún. ¡Crea el primero!</p>
		</div>
	{:else}
		<div class="grid gap-4">
			{#each arrangements as a}
				<div class="bg-white rounded-2xl p-5 shadow-sm border border-neutral-100 flex items-center gap-5">
					<div class="w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-neutral-100">
						{#if a.photos?.[0]}
							<img src={a.photos[0]} alt={a.title} class="w-full h-full object-cover" />
						{:else}
							<div class="w-full h-full flex items-center justify-center text-neutral-300">
								<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>
							</div>
						{/if}
					</div>
					<div class="flex-1 min-w-0">
						<h3 class="font-bold text-neutral-800 truncate">{a.title}</h3>
						<p class="text-sm text-neutral-500">${Number(a.price).toFixed(2)} · {a.views} vistas · {a.likes} likes</p>
						{#if a.category_name}
							<span class="inline-block mt-1 px-2 py-0.5 bg-rose-50 text-rose-600 text-xs font-bold rounded-full">{a.category_name}</span>
						{/if}
					</div>
					<div class="flex gap-2 shrink-0">
						<button onclick={() => openEdit(a)}
							class="px-4 py-2 rounded-xl bg-neutral-100 text-neutral-600 text-sm font-bold hover:bg-neutral-200 transition-all cursor-pointer"
						>Editar</button>
						<button onclick={() => handleDelete(a.id)}
							class="px-4 py-2 rounded-xl bg-red-50 text-red-500 text-sm font-bold hover:bg-red-100 transition-all cursor-pointer"
						>Eliminar</button>
					</div>
				</div>
			{/each}
		</div>
	{/if}
</div>

<!-- Modal -->
{#if showModal}
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onclick={() => showModal = false}>
		<div class="bg-white rounded-3xl p-8 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto" onclick={(e) => e.stopPropagation()}>
			<h2 class="text-2xl font-black text-neutral-800 mb-6 font-serif">{editing ? "Editar" : "Nuevo"} Arreglo</h2>
			<form onsubmit={(e) => { e.preventDefault(); handleSave(); }} class="space-y-4">
				<div>
					<label class="block text-sm font-bold text-neutral-700 mb-1">Título</label>
					<input type="text" bind:value={title} required class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
				</div>
				<div>
					<label class="block text-sm font-bold text-neutral-700 mb-1">Descripción</label>
					<textarea bind:value={description} rows={3} class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 outline-none focus:ring-4 focus:ring-rose-200 transition-all"></textarea>
				</div>
				<div class="grid grid-cols-2 gap-4">
					<div>
						<label class="block text-sm font-bold text-neutral-700 mb-1">Precio ($)</label>
						<input type="number" step="0.01" min="0" bind:value={price} required class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
					</div>
					<div>
						<label class="block text-sm font-bold text-neutral-700 mb-1">Categoría</label>
						<select bind:value={categoryId} class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-800 outline-none focus:ring-4 focus:ring-rose-200 transition-all">
							<option value="">Sin categoría</option>
							{#each categories as c}
								<option value={c.id}>{c.name}</option>
							{/each}
						</select>
					</div>
				</div>
				<div>
					<label class="block text-sm font-bold text-neutral-700 mb-1">Fotos (máx 4)</label>
					<input type="file" accept="image/*" multiple onchange={handlePhotoChange} class="w-full text-sm text-neutral-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-rose-50 file:text-rose-600 hover:file:bg-rose-100" />
					{#if photos.length > 0}
						<p class="text-xs text-neutral-400 mt-1">{photos.length} foto(s) seleccionada(s)</p>
					{/if}
				</div>
				{#if error}
					<div class="p-3 bg-red-50 rounded-xl text-red-600 text-sm font-medium">{error}</div>
				{/if}
				<div class="flex gap-3 pt-2">
					<button type="button" onclick={() => showModal = false}
						class="flex-1 py-3 rounded-xl border border-neutral-200 text-neutral-600 font-bold hover:bg-neutral-50 transition-all cursor-pointer"
					>Cancelar</button>
					<button type="submit" disabled={saving}
						class="flex-1 py-3 rounded-xl bg-linear-to-r from-rose-400 to-sky-400 text-white font-bold shadow-lg disabled:opacity-50 cursor-pointer"
					>{saving ? "Guardando..." : "Guardar"}</button>
				</div>
			</form>
		</div>
	</div>
{/if}
