<script lang="ts">
	import { getSettings, updateSettings, type SiteSettings } from "../../lib/api";

	let { token }: { token: string } = $props();

	let settings = $state<SiteSettings | null>(null);
	let loading = $state(true);
	let saving = $state(false);
	let error = $state("");
	let success = $state("");

	let whatsappNumber = $state("");
	let aboutUs = $state("");
	let adminName = $state("");
	let address = $state("");
	let mapsUrl = $state("");
	let instagramUrl = $state("");
	let footerText = $state("");
	let logo: File | null = $state(null);
	let avatar: File | null = $state(null);

	async function load() {
		try {
			const s = await getSettings();
			settings = s;
			whatsappNumber = s.whatsapp_number || "";
			aboutUs = s.about_us || "";
			adminName = s.admin_name || "";
			address = s.address || "";
			mapsUrl = s.maps_url || "";
			instagramUrl = s.instagram_url || "";
			footerText = s.footer_text || "";
		} catch {}
		loading = false;
	}
	$effect(() => { load(); });

	async function handleSave(e: Event) {
		e.preventDefault();
		saving = true;
		error = "";
		success = "";
		try {
			const fd = new FormData();
			if (whatsappNumber) fd.append("whatsapp_number", whatsappNumber);
			if (aboutUs) fd.append("about_us", aboutUs);
			if (adminName) fd.append("admin_name", adminName);
			if (address) fd.append("address", address);
			if (mapsUrl) fd.append("maps_url", mapsUrl);
			if (instagramUrl) fd.append("instagram_url", instagramUrl);
			if (footerText) fd.append("footer_text", footerText);
			if (logo) fd.append("logo", logo);
			if (avatar) fd.append("avatar", avatar);
			await updateSettings(fd, token);
			success = "Configuración actualizada";
			logo = null;
			avatar = null;
		} catch (err: any) { error = err.message || "Error"; }
		finally { saving = false; }
	}
</script>

<div class="max-w-3xl mx-auto">
	<h1 class="text-3xl font-black text-neutral-800 mb-8 font-serif">Configuración</h1>

	{#if loading}
		<div class="flex items-center justify-center h-64">
			<div class="w-10 h-10 border-4 border-rose-300 border-t-transparent rounded-full animate-spin"></div>
		</div>
	{:else}
		<form onsubmit={handleSave} class="bg-white rounded-2xl p-8 shadow-sm border border-neutral-100 space-y-5">
			<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
				<div>
					<label class="block text-sm font-bold text-neutral-700 mb-1">WhatsApp</label>
					<input type="text" bind:value={whatsappNumber} placeholder="584120000000"
						class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
				</div>
				<div>
					<label class="block text-sm font-bold text-neutral-700 mb-1">Instagram URL</label>
					<input type="url" bind:value={instagramUrl} placeholder="https://instagram.com/..."
						class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
				</div>
			</div>
			<div>
				<label class="block text-sm font-bold text-neutral-700 mb-1">Nombre del Admin</label>
				<input type="text" bind:value={adminName}
					class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
			</div>
			<div>
				<label class="block text-sm font-bold text-neutral-700 mb-1">Dirección</label>
				<input type="text" bind:value={address}
					class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
			</div>
			<div>
				<label class="block text-sm font-bold text-neutral-700 mb-1">Google Maps URL</label>
				<input type="url" bind:value={mapsUrl}
					class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
			</div>
			<div>
				<label class="block text-sm font-bold text-neutral-700 mb-1">Sobre Nosotros</label>
				<textarea bind:value={aboutUs} rows={5}
					class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all"></textarea>
			</div>
			<div>
				<label class="block text-sm font-bold text-neutral-700 mb-1">Texto del Footer</label>
				<textarea bind:value={footerText} rows={3}
					class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all"></textarea>
			</div>
			<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
				<div>
					<label class="block text-sm font-bold text-neutral-700 mb-1">Logo</label>
					<input type="file" accept="image/*"
						onchange={(e) => { const el = e.target as HTMLInputElement; if (el.files?.[0]) logo = el.files[0]; }}
						class="w-full text-sm text-neutral-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-rose-50 file:text-rose-600 hover:file:bg-rose-100" />
				</div>
				<div>
					<label class="block text-sm font-bold text-neutral-700 mb-1">Avatar Admin</label>
					<input type="file" accept="image/*"
						onchange={(e) => { const el = e.target as HTMLInputElement; if (el.files?.[0]) avatar = el.files[0]; }}
						class="w-full text-sm text-neutral-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-rose-50 file:text-rose-600 hover:file:bg-rose-100" />
				</div>
			</div>

			{#if error}
				<div class="p-4 bg-red-50 rounded-xl text-red-600 text-sm font-medium">{error}</div>
			{/if}
			{#if success}
				<div class="p-4 bg-green-50 rounded-xl text-green-600 text-sm font-medium">{success}</div>
			{/if}

			<button type="submit" disabled={saving}
				class="w-full py-4 rounded-xl bg-linear-to-r from-rose-400 to-sky-400 text-white font-bold text-lg shadow-lg disabled:opacity-50 cursor-pointer"
			>{saving ? "Guardando..." : "Guardar Configuración"}</button>
		</form>
	{/if}
</div>
