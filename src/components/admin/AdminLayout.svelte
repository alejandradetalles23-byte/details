<script lang="ts">
	let { children }: { children?: import("svelte").Snippet } = $props();

	function logout() {
		localStorage.removeItem("token");
		window.location.href = "/admin/login";
	}

	const pages = [
		{ label: "Dashboard", href: "/admin", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
		{ label: "Arreglos", href: "/admin/arreglos", icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z" },
		{ label: "Categorías", href: "/admin/categorias", icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" },
		{ label: "Configuración", href: "/admin/config", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
		{ label: "Perfil", href: "/admin/perfil", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
	];
</script>

<div class="flex h-screen bg-neutral-50">
	<aside class="w-64 bg-white border-r border-neutral-200 flex flex-col shrink-0">
		<div class="p-6 border-b border-neutral-100">
			<a href="/" class="flex items-center gap-3 no-underline">
				<div class="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold bg-linear-to-br from-rose-400 via-amber-300 to-sky-400 overflow-hidden">
					<img src="/logo.jpg" alt="AD" class="w-full h-full object-cover" />
				</div>
				<div>
					<p class="font-black text-neutral-800 text-sm leading-tight">Alejandra</p>
					<p class="font-black text-neutral-800 text-sm leading-tight">Detalles</p>
				</div>
			</a>
		</div>
		<nav class="flex-1 p-4 space-y-1">
			{#each pages as p}
				<a href={p.href}
					class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all no-underline {window.location.pathname === p.href ? 'bg-rose-50 text-rose-700' : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700'}"
				>
					<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d={p.icon}/></svg>
					{p.label}
				</a>
			{/each}
		</nav>
		<div class="p-4 border-t border-neutral-200">
			<button onclick={logout}
				class="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all cursor-pointer"
			>
				<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
				Cerrar Sesión
			</button>
		</div>
	</aside>
	<main class="flex-1 overflow-y-auto p-8">
		{@render children?.()}
	</main>
</div>
