<script lang="ts">
	import { login } from "../../lib/api";

	let { onLogin }: { onLogin: (token: string) => void } = $props();

	let username = $state("");
	let password = $state("");
	let error = $state("");
	let loading = $state(false);

	async function handleSubmit(e: Event) {
		e.preventDefault();
		error = "";
		loading = true;
		try {
			const token = await login(username, password);
			onLogin(token);
		} catch (err: any) {
			error = err.message || "Error al iniciar sesión";
		} finally {
			loading = false;
		}
	}
</script>

<div class="min-h-screen flex items-center justify-center bg-linear-to-br from-rose-50 via-amber-50 to-sky-50 p-4">
	<div class="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10 border border-rose-100">
		<div class="text-center mb-8">
			<div class="w-20 h-20 rounded-2xl mx-auto mb-4 overflow-hidden bg-linear-to-br from-rose-400 via-amber-300 to-sky-400 flex items-center justify-center shadow-lg">
				<img src="/logo.jpg" alt="AD" class="w-full h-full object-cover" />
			</div>
			<h1 class="text-2xl font-black text-neutral-800 font-serif">Alejandra Detalles</h1>
			<p class="text-neutral-500 text-sm font-medium mt-1">Panel de Administración</p>
		</div>

		<form onsubmit={handleSubmit} class="space-y-5">
			<div>
				<label class="block text-sm font-bold text-neutral-700 mb-2">Usuario</label>
				<input
					type="text"
					bind:value={username}
					placeholder="Ingresa tu usuario"
					required
					class="w-full px-5 py-4 rounded-2xl border border-neutral-200 bg-neutral-50 text-neutral-800 font-medium outline-none focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all placeholder:text-neutral-400"
				/>
			</div>
			<div>
				<label class="block text-sm font-bold text-neutral-700 mb-2">Contraseña</label>
				<input
					type="password"
					bind:value={password}
					placeholder="Ingresa tu contraseña"
					required
					class="w-full px-5 py-4 rounded-2xl border border-neutral-200 bg-neutral-50 text-neutral-800 font-medium outline-none focus:ring-4 focus:ring-rose-200 focus:border-rose-400 transition-all placeholder:text-neutral-400"
				/>
			</div>

			{#if error}
				<div class="p-4 bg-red-50 border border-red-200 rounded-2xl text-red-700 text-sm font-medium">{error}</div>
			{/if}

			<button type="submit" disabled={loading}
				class="w-full py-4 rounded-2xl bg-linear-to-r from-rose-400 to-sky-400 text-white font-black text-lg shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
			>
				{loading ? "Iniciando sesión..." : "Iniciar Sesión"}
			</button>
		</form>
	</div>
</div>
