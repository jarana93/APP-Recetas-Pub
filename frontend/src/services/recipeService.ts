import { API_BASE_URL } from "./apiConfig";

export interface Recipe {
    id: string;
    nombre: string;
    descripcion?: string;
    tipo_cocina?: string[];
    ingredientes: Record<string, { cantidad: number; unidad: string }>;
    pasos: Record<string, string>;
    image_url?: string;
    tiempo_preparacion?: number;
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
        const res = await fetch(`${API_BASE_URL}/recipes/${id}`);
        if (!res.ok) {
            if (res.status === 404) throw new Error("Recipe not found");
            throw new Error("Failed to fetch recipe");
        }
        return res.json();
    },

    async createRecipe(recipeData: Partial<Recipe>, token: string): Promise<Recipe> {
        const res = await fetch(`${API_BASE_URL}/recipes/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(recipeData)
        });

        if (!res.ok) {
            const error = await res.json();
            throw new Error(error.detail || "Failed to create recipe");
        }
        return res.json();
    },

    async updateRecipe(id: string, recipeData: Partial<Recipe>, token: string): Promise<Recipe> {
        const res = await fetch(`${API_BASE_URL}/recipes/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(recipeData)
        });

        if (!res.ok) {
            const error = await res.json();
            throw new Error(error.detail || "Failed to update recipe");
        }
        return res.json();
    },

    async searchRecipes(query: string): Promise<Recipe[]> {
        const res = await fetch(`${API_BASE_URL}/recipes/search?nombre=${query}`);
        if (!res.ok) throw new Error("Search failed");
        return res.json();
    },

    async getMyRecipes(token: string): Promise<Recipe[]> {
        const res = await fetch(`${API_BASE_URL}/recipes/mis_recetas`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });
        if (!res.ok) {
            const error = new Error("Failed to fetch my recipes") as any;
            error.status = res.status;
            throw error;
        }
        return res.json();
    },

    async getRandomRecipes(limit: number = 3): Promise<Recipe[]> {
        const res = await fetch(`${API_BASE_URL}/recipes/random?limit=${limit}`);
        if (!res.ok) throw new Error("Failed to fetch random recipes");
        return res.json();
    },

    async uploadImage(file: File): Promise<string> {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch(`${API_BASE_URL}/upload/image`, {
            method: "POST",
            body: formData,
        });

        if (!res.ok) {
            const error = await res.json();
            throw new Error(error.detail || "Failed to upload image");
        }

        const data = await res.json();
        // Construct full URL since the images are served by the backend
        return `${API_BASE_URL}${data.url}`;
    }
};
