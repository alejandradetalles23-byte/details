<script lang="ts">
	import { changePassword, requestEmailChange } from "../../lib/api";

	let { token }: { token: string } = $props();

	let currentPassword = $state("");
	let newPassword = $state("");
	let confirmPassword = $state("");
	let newEmail = $state("");
	let saving = $state(false);
	let error = $state("");
	let success = $state("");

	async function handlePasswordChange(e: Event) {
		e.preventDefault();
		error = "";
		success = "";
		if (newPassword !== confirmPassword) { error = "Las contraseñas no coinciden"; return; }
		if (newPassword.length < 6) { error = "La contraseña debe tener al menos 6 caracteres"; return; }
		saving = true;
		try {
			await changePassword(currentPassword, newPassword, token);
			success = "Contraseña actualizada exitosamente";
			currentPassword = ""; newPassword = ""; confirmPassword = "";
		} catch (err: any) { error = err.message || "Error"; }
		finally { saving = false; }
	}

	async function handleEmailChange(e: Event) {
		e.preventDefault();
		error = "";
		success = "";
		if (!newEmail.includes("@")) { error = "Email inválido"; return; }
		saving = true;
		try {
			await requestEmailChange(newEmail, token);
			success = `Código de verificación enviado a ${newEmail}`;
			newEmail = "";
		} catch (err: any) { error = err.message || "Error"; }
		finally { saving = false; }
	}
</script>

<div class="max-w-3xl mx-auto">
	<h1 class="text-3xl font-black text-neutral-800 mb-8 font-serif">Perfil</h1>

	{#if success}
		<div class="p-4 bg-green-50 border border-green-200 rounded-2xl text-green-700 text-sm font-medium mb-6">{success}</div>
	{/if}

	<form onsubmit={handlePasswordChange} class="bg-white rounded-2xl p-8 shadow-sm border border-neutral-100 space-y-5 mb-8">
		<h2 class="text-xl font-black text-neutral-800 mb-2 font-serif">Cambiar Contraseña</h2>

		<div>
			<label class="block text-sm font-bold text-neutral-700 mb-1">Contraseña Actual</label>
			<input type="password" bind:value={currentPassword} required
				class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
		</div>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-5">
			<div>
				<label class="block text-sm font-bold text-neutral-700 mb-1">Nueva Contraseña</label>
				<input type="password" bind:value={newPassword} required
					class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
			</div>
			<div>
				<label class="block text-sm font-bold text-neutral-700 mb-1">Confirmar Contraseña</label>
				<input type="password" bind:value={confirmPassword} required
					class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
			</div>
		</div>

		{#if error}
			<div class="p-3 bg-red-50 rounded-xl text-red-600 text-sm font-medium">{error}</div>
		{/if}

		<button type="submit" disabled={saving}
			class="w-full py-4 rounded-xl bg-linear-to-r from-rose-400 to-sky-400 text-white font-bold text-lg shadow-lg disabled:opacity-50 cursor-pointer"
		>{saving ? "Guardando..." : "Cambiar Contraseña"}</button>
	</form>

	<form onsubmit={handleEmailChange} class="bg-white rounded-2xl p-8 shadow-sm border border-neutral-100 space-y-5">
		<h2 class="text-xl font-black text-neutral-800 mb-2 font-serif">Cambiar Email</h2>
		<p class="text-sm text-neutral-500 mb-4">Se enviará un código de verificación al nuevo email.</p>

		<div>
			<label class="block text-sm font-bold text-neutral-700 mb-1">Nuevo Email</label>
			<input type="email" bind:value={newEmail} required
				class="w-full px-4 py-3 rounded-xl border border-neutral-200 bg-neutral-50 outline-none focus:ring-4 focus:ring-rose-200 transition-all" />
		</div>

		<button type="submit" disabled={saving}
			class="w-full py-4 rounded-xl bg-linear-to-r from-rose-400 to-sky-400 text-white font-bold text-lg shadow-lg disabled:opacity-50 cursor-pointer"
		>{saving ? "Enviando..." : "Enviar Código Verificación"}</button>
	</form>
</div>
