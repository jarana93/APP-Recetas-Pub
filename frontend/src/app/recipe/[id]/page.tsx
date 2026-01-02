"use client";

import { useEffect, useState, use } from "react";
import { recipeService, Recipe } from "@/services/recipeService";
import Link from "next/link";

export default function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Next.js client components receive params as a prop.
    // In Next.js 15+, params is a Promise.
    const { id } = use(params);
    const recipeId = id;

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const data = await recipeService.getRecipeById(recipeId);
                setRecipe(data);
            } catch (err: any) {
                console.error(err);
                setError("No se pudo cargar la receta. " + (err.message || ""));
            } finally {
                setLoading(false);
            }
        };

        if (recipeId) {
            fetchRecipe();
        }
    }, [recipeId]);

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12 flex justify-center">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="h-12 w-12 bg-gray-200 rounded-full mb-4"></div>
                    <div className="h-4 w-48 bg-gray-200 rounded"></div>
                </div>
            </div>
        );
    }

    if (error || !recipe) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12 text-center text-red-600">
                <h2 className="text-2xl font-bold mb-2">Error</h2>
                <p>{error || "Receta no encontrada"}</p>
                <Link href="/" className="text-orange-600 hover:underline mt-4 inline-block">
                    Volver al inicio
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Header Image */}
            <div className={`h-96 w-full rounded-2xl mb-8 flex items-center justify-center overflow-hidden ${!recipe.image_url ? 'bg-gray-200 text-gray-400' : ''}`}>
                {recipe.image_url ? (
                    <img src={recipe.image_url} alt={recipe.nombre} className="w-full h-full object-cover" />
                ) : (
                    <span>Sin imagen de portada</span>
                )}
            </div>

            {/* Title and Meta */}
            <div className="mb-8">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                    <div>
                        <h1 className="text-4xl font-bold mb-2 text-gray-900">{recipe.nombre}</h1>
                        <p className="text-gray-500 mb-4">
                            Creado por <span className="font-semibold text-orange-600">{recipe.username}</span>
                        </p>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {recipe.tipo_cocina && recipe.tipo_cocina.map((tipo, idx) => (
                                <span key={idx} className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                                    {tipo}
                                </span>
                            ))}
                            {recipe.tiempo_preparacion && (
                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                    ⏱ {recipe.tiempo_preparacion} min
                                </span>
                            )}
                        </div>
                    </div>
                    {/* Future actions: Favorite, Edit (if owner) */}
                </div>

                {recipe.descripcion && (
                    <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 italic text-gray-700">
                        {recipe.descripcion}
                    </div>
                )}
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                {/* Ingredients Column */}
                <div className="md:col-span-1">
                    <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-orange-100">Ingredientes</h2>
                    <ul className="space-y-3">
                        {Object.entries(recipe.ingredientes || {}).map(([nombre, detalles], idx) => (
                            <li key={idx} className="flex items-start bg-white p-3 rounded shadow-sm border border-gray-100">
                                <div className="h-2 w-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                <span className="text-gray-700">
                                    <span className="font-medium text-gray-900 capitalize">{nombre}</span>
                                    {detalles && (detalles.cantidad > 0 || detalles.unidad) && (
                                        <span className="text-gray-500 text-sm block">
                                            {detalles.cantidad > 0 ? detalles.cantidad : ""} {detalles.unidad}
                                        </span>
                                    )}
                                </span>
                            </li>
                        ))}
                        {Object.keys(recipe.ingredientes || {}).length === 0 && (
                            <li className="text-gray-500 italic">No hay ingredientes listados.</li>
                        )}
                    </ul>
                </div>

                {/* Steps Column */}
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-orange-100">Pasos a seguir</h2>
                    <div className="space-y-6">
                        {recipe.pasos && Object.entries(recipe.pasos)
                            .sort(([a], [b]) => parseInt(a) - parseInt(b))
                            .map(([stepNum, instruction], idx) => (
                                <div key={stepNum} className="flex gap-4">
                                    <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 text-orange-600 font-bold text-lg">
                                        {stepNum}
                                    </div>
                                    <div className="flex-grow pt-1">
                                        <p className="text-gray-700 leading-relaxed">{instruction}</p>
                                    </div>
                                </div>
                            ))}
                        {(!recipe.pasos || Object.keys(recipe.pasos).length === 0) && (
                            <p className="text-gray-500 italic">No hay pasos registrados.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
