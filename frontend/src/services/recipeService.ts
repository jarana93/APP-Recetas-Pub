import { API_BASE_URL } from "./apiConfig";

export interface Recipe {
    id: string;
    nombre: string;
    descripcion?: string;
    tipo_cocina?: string[];
    ingredientes: Record<string, { cantidad: number; unidad: string }>;
    pasos: Record<string, string>;
    image_url?: string;
    username: string;
    usuario_id?: string;
}

export const recipeService = {
    async getAllRecipes(): Promise<Recipe[]> {
        const res = await fetch(`${API_BASE_URL}/recipes/search`);
        if (!res.ok) throw new Error("Failed to fetch recipes");
        return res.json();
    },

    async getRecipeById(id: string): Promise<Recipe> {
        // Currently no direct GET by ID in the backend, we might need to add it 
        // or search by name/id in search endpoint if supported.
        // For now, let's assume search can work or we'll add it.
        const res = await fetch(`${API_BASE_URL}/recipes/search?id=${id}`);
        const data = await res.json();
        return data[0];
    },

    async searchRecipes(query: string): Promise<Recipe[]> {
        const res = await fetch(`${API_BASE_URL}/recipes/search?nombre=${query}`);
        if (!res.ok) throw new Error("Search failed");
        return res.json();
    }
};
