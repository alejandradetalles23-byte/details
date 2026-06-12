<script lang="ts">
	import AdminLogin from "./AdminLogin.svelte";
	import AdminDashboard from "./AdminDashboard.svelte";
	import AdminArrangements from "./AdminArrangements.svelte";
	import AdminCategories from "./AdminCategories.svelte";
	import AdminSettings from "./AdminSettings.svelte";
	import AdminProfile from "./AdminProfile.svelte";

	let currentPage = $state("");
	let token = $state<string | null>(null);

	function getToken(): string | null {
		if (typeof localStorage === "undefined") return null;
		return localStorage.getItem("token");
	}

	function getPage(): string {
		const path = window.location.pathname.replace(/^\/admin\/?/, "") || "dashboard";
		return path;
	}

	$effect(() => {
		token = getToken();
		currentPage = getPage();
	});

	function navigate(href: string) {
		window.history.pushState({}, "", href);
		currentPage = getPage();
	}

	function handleLogin(t: string) {
		localStorage.setItem("token", t);
		token = t;
		navigate("/admin");
	}

	function handleLogout() {
		localStorage.removeItem("token");
		token = null;
		navigate("/admin/login");
	}

	const navItems = [
		{ page: "dashboard", label: "Dashboard", href: "/admin", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
		{ page: "arreglos", label: "Arreglos", href: "/admin/arreglos", icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z" },
		{ page: "categorias", label: "Categorías", href: "/admin/categorias", icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" },
		{ page: "config", label: "Configuración", href: "/admin/config", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" },
		{ page: "perfil", label: "Perfil", href: "/admin/perfil", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
	];
</script>

{#if currentPage === "login"}
	<AdminLogin {onLogin} />
{:else if !token}
	<AdminLogin {onLogin} />
{:else}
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
				{#each navItems as item}
					<button onclick={() => navigate(item.href)}
						class="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer {currentPage === item.page ? 'bg-rose-50 text-rose-700' : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700'}"
					>
						<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d={item.icon}/></svg>
						{item.label}
					</button>
				{/each}
			</nav>
			<div class="p-4 border-t border-neutral-200">
				<button onclick={handleLogout}
					class="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-bold text-red-500 hover:bg-red-50 transition-all cursor-pointer"
				>
					<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/></svg>
					Cerrar Sesión
				</button>
			</div>
		</aside>
		<main class="flex-1 overflow-y-auto p-8">
			{#if currentPage === "dashboard"}
				<AdminDashboard {token} />
			{:else if currentPage === "arreglos"}
				<AdminArrangements {token} />
			{:else if currentPage === "categorias"}
				<AdminCategories {token} />
			{:else if currentPage === "config"}
				<AdminSettings {token} />
			{:else if currentPage === "perfil"}
				<AdminProfile {token} />
			{:else}
				<AdminDashboard {token} />
			{/if}
		</main>
	</div>
{/if}

<svelte:window onpopstate={() => { currentPage = getPage(); }} />
