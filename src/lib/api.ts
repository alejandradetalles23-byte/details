const API_URL = import.meta.env.PUBLIC_API_URL || "http://localhost:8000";

export interface Arrangement {
	id: number;
	title: string;
	description: string;
	price: number;
	category_id: number | null;
	views: number;
	likes: number;
	photos: string[];
	created_at: string;
	category_name?: string;
}

export interface Category {
	id: number;
	name: string;
	slug: string;
}

export interface SiteSettings {
	whatsapp_number: string;
	about_us: string;
	logo_url: string | null;
	icon_url: string | null;
	admin_name: string;
	admin_avatar_url: string | null;
	address: string;
	maps_url: string | null;
	instagram_url: string | null;
	footer_text: string | null;
}

export interface Comment {
	id: number;
	arrangement_id: number;
	author_name: string;
	content: string;
	is_approved: boolean;
	created_at: string;
}

export interface Stats {
	completed_sales: number;
	cancelled_sales: number;
	most_viewed: { name: string; count: number }[];
	most_liked: { name: string; count: number }[];
	most_ordered: { name: string; count: number }[];
}

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
	const url = `${API_URL}${endpoint}`;
	const res = await fetch(url, {
		headers: { "Content-Type": "application/json", ...options?.headers },
		...options,
	});
	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(`API error ${res.status}: ${text || res.statusText}`);
	}
	return res.json();
}

function slugify(text: string): string {
	return text.toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g, "-").replace(/^-+|-+$/g, "");
}

export async function getArrangements(categoryId?: number): Promise<Arrangement[]> {
	const params = categoryId ? `?category_id=${categoryId}` : "";
	const arrs = await fetchAPI<Arrangement[]>(`/arrangements${params}`);
	const cats = await getCategories().catch(() => [] as Category[]);
	const catMap = new Map(cats.map((c) => [c.id, c.name]));
	return arrs.map((a) => ({ ...a, category_name: a.category_id ? catMap.get(a.category_id) : undefined }));
}

export async function getArrangement(id: number): Promise<Arrangement> {
	const a = await fetchAPI<Arrangement>(`/arrangements/${id}`);
	const cats = await getCategories().catch(() => [] as Category[]);
	const catMap = new Map(cats.map((c) => [c.id, c.name]));
	return { ...a, category_name: a.category_id ? catMap.get(a.category_id) : undefined };
}

export async function getCategories(): Promise<Category[]> {
	const data = await fetchAPI<{ id: number; name: string }[]>("/categories");
	return data.map((c) => ({ ...c, slug: slugify(c.name) }));
}

export async function getSettings(): Promise<SiteSettings> {
	return fetchAPI<SiteSettings>("/settings");
}

export async function getStats(token: string): Promise<Stats> {
	return fetchAPI<Stats>("/stats", { headers: { Authorization: `Bearer ${token}` } });
}

export async function registerView(id: number): Promise<{ views: number }> {
	const res = await fetch(`${API_URL}/stats/view/${id}`, { method: "POST" });
	return res.json();
}

export async function registerLike(id: number): Promise<{ likes: number }> {
	const res = await fetch(`${API_URL}/stats/like/${id}`, { method: "POST" });
	return res.json();
}

export async function registerUnlike(id: number): Promise<{ likes: number }> {
	const res = await fetch(`${API_URL}/stats/unlike/${id}`, { method: "POST" });
	return res.json();
}

export async function getComments(arrangementId: number): Promise<Comment[]> {
	return fetchAPI<Comment[]>(`/arrangements/${arrangementId}/comments`);
}

export async function postComment(arrangementId: number, author: string, content: string): Promise<Comment> {
	return fetchAPI<Comment>(`/arrangements/${arrangementId}/comments`, {
		method: "POST",
		body: JSON.stringify({ author_name: author, content }),
	});
}

export async function deleteComment(commentId: number, token: string): Promise<void> {
	await fetch(`${API_URL}/arrangements/comments/${commentId}`, {
		method: "DELETE",
		headers: { Authorization: `Bearer ${token}` },
	});
}

export async function login(username: string, password: string): Promise<string> {
	const formData = new URLSearchParams();
	formData.append("username", username);
	formData.append("password", password);
	const res = await fetch(`${API_URL}/auth/login`, {
		method: "POST",
		headers: { "Content-Type": "application/x-www-form-urlencoded" },
		body: formData,
	});
	if (!res.ok) {
		const text = await res.text().catch(() => "");
		throw new Error(text || "Credenciales inválidas");
	}
	const data = await res.json();
	return data.access_token;
}

export async function createArrangement(formData: FormData, token: string): Promise<Arrangement> {
	const res = await fetch(`${API_URL}/arrangements/`, {
		method: "POST",
		headers: { Authorization: `Bearer ${token}` },
		body: formData,
	});
	if (!res.ok) throw new Error("Error al crear arreglo");
	return res.json();
}

export async function updateArrangement(id: number, formData: FormData, token: string): Promise<Arrangement> {
	const res = await fetch(`${API_URL}/arrangements/${id}`, {
		method: "PUT",
		headers: { Authorization: `Bearer ${token}` },
		body: formData,
	});
	if (!res.ok) throw new Error("Error al actualizar arreglo");
	return res.json();
}

export async function deleteArrangement(id: number, token: string): Promise<void> {
	await fetch(`${API_URL}/arrangements/${id}`, {
		method: "DELETE",
		headers: { Authorization: `Bearer ${token}` },
	});
}

export async function createCategory(name: string, token: string): Promise<Category> {
	return fetchAPI<Category>("/categories", {
		method: "POST",
		headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
		body: JSON.stringify({ name }),
	});
}

export async function updateCategory(id: number, name: string, token: string): Promise<Category> {
	return fetchAPI<Category>(`/categories/${id}`, {
		method: "PUT",
		headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
		body: JSON.stringify({ name }),
	});
}

export async function deleteCategory(id: number, token: string): Promise<void> {
	await fetch(`${API_URL}/categories/${id}`, {
		method: "DELETE",
		headers: { Authorization: `Bearer ${token}` },
	});
}

export async function updateSettings(formData: FormData, token: string): Promise<void> {
	const res = await fetch(`${API_URL}/settings/`, {
		method: "POST",
		headers: { Authorization: `Bearer ${token}` },
		body: formData,
	});
	if (!res.ok) throw new Error("Error al actualizar configuración");
}

export async function changePassword(currentPassword: string, newPassword: string, token: string): Promise<void> {
	const formData = new FormData();
	formData.append("current_password", currentPassword);
	formData.append("new_password", newPassword);
	const res = await fetch(`${API_URL}/auth/change-password`, {
		method: "POST",
		headers: { Authorization: `Bearer ${token}` },
		body: formData,
	});
	if (!res.ok) throw new Error("Error al cambiar contraseña");
}

export async function requestEmailChange(newEmail: string, token: string): Promise<void> {
	const formData = new FormData();
	formData.append("new_email", newEmail);
	const res = await fetch(`${API_URL}/auth/request-email-change`, {
		method: "POST",
		headers: { Authorization: `Bearer ${token}` },
		body: formData,
	});
	if (!res.ok) throw new Error("Error al solicitar cambio de email");
}
