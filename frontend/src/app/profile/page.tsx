"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { recipeService, Recipe } from "@/services/recipeService";
import Link from "next/link";

export default function ProfilePage() {
    const { token, user, loading: authLoading, logout } = useAuth();
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchRecipes = async () => {
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const data = await recipeService.getMyRecipes(token);
                setRecipes(data);
            } catch (err: any) {
                console.error("Error fetching recipes:", err);
                if (err.status === 401) {
                    // Token invalid or expired
                    logout();
                    return;
                }
                setError("No se pudieron cargar tus recetas.");
            } finally {
                setLoading(false);
            }
        };

        if (!authLoading) {
            fetchRecipes();
        }
    }, [token, authLoading]);

    if (authLoading || loading) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-12 text-center">
                <p className="text-gray-500">Cargando...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white rounded-xl shadow-sm border p-8 mb-8">
                <h1 className="text-3xl font-bold mb-2">Mi Perfil</h1>
                <p className="text-gray-600">Hola, {user?.username}. Gestiona tus recetas publicadas</p>
            </div>

            <h2 className="text-2xl font-bold mb-6">Mis Recetas</h2>

            {error && <p className="text-red-500 mb-6">{error}</p>}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recipes.length > 0 ? (
                    recipes.map((recipe) => (
                        <div key={recipe.id} className="bg-white rounded-xl shadow-sm border overflow-hidden hover:shadow-md transition-shadow">
                            {recipe.image_url && (
                                <img
                                    src={recipe.image_url}
                                    alt={recipe.nombre}
                                    className="w-full h-48 object-cover"
                                />
                            )}
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2">{recipe.nombre}</h3>
                                <p className="text-gray-600 line-clamp-2 mb-4">
                                    {recipe.descripcion || "Sin descripción"}
                                </p>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-gray-400 capitalize">
                                        {recipe.tipo_cocina?.join(", ") || "General"}
                                    </span>
                                    <Link
                                        href={`/recipe/${recipe.id}`}
                                        className="text-orange-600 font-semibold hover:text-orange-700"
                                    >
                                        Ver detalles →
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="col-span-full text-center py-20 text-gray-400 border-2 border-dashed rounded-xl">
                        Aún no has creado ninguna receta.
                    </p>
                )}
            </div>
        </div>
    );
}
