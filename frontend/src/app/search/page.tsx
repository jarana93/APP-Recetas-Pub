"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { recipeService, Recipe } from "@/services/recipeService";
import Link from "next/link";

function SearchResults() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const queryParam = searchParams.get("q") || "";

    const [query, setQuery] = useState(queryParam);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSearch = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const results = await recipeService.searchRecipes(query);
            setRecipes(results);

            // Update URL without refreshing
            if (query) {
                router.push(`/search?q=${encodeURIComponent(query)}`, { scroll: false });
            } else {
                router.push("/search", { scroll: false });
            }
        } catch (err: any) {
            console.error(err);
            setError("Error al buscar recetas");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (queryParam) {
            setQuery(queryParam);
            const performInitialSearch = async () => {
                setLoading(true);
                try {
                    const results = await recipeService.searchRecipes(queryParam);
                    setRecipes(results);
                } catch (err) {
                    setError("Error al cargar resultados");
                } finally {
                    setLoading(false);
                }
            };
            performInitialSearch();
        } else {
            setRecipes([]);
        }
    }, [queryParam]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">Buscar Recetas</h1>

            <form onSubmit={handleSearch} className="flex gap-4 mb-12">
                <div className="relative flex-grow">
                    <input
                        type="text"
                        placeholder="Escribe el nombre de una receta..."
                        className="w-full p-4 pl-12 rounded-xl border-2 border-gray-100 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-black transition-all"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="bg-orange-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-orange-700 transition shadow-lg shadow-orange-200 disabled:opacity-50"
                >
                    {loading ? "Buscando..." : "Buscar"}
                </button>
            </form>

            {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-8 border border-red-100 text-center">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {loading ? (
                    [1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="bg-gray-50 animate-pulse h-80 rounded-2xl border border-gray-100"></div>
                    ))
                ) : recipes.length > 0 ? (
                    recipes.map((recipe) => (
                        <Link href={`/recipe/${recipe.id}`} key={recipe.id} className="group">
                            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                                <div className="h-48 bg-gray-200 relative overflow-hidden">
                                    {recipe.image_url ? (
                                        <img src={recipe.image_url} alt={recipe.nombre} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                    )}
                                    {recipe.tipo_cocina && recipe.tipo_cocina.length > 0 && (
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-orange-600 uppercase">
                                            {recipe.tipo_cocina[0]}
                                        </div>
                                    )}
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">{recipe.nombre}</h3>
                                    <p className="text-gray-500 text-sm line-clamp-2 mb-4">{recipe.descripcion || "Sin descripción disponible"}</p>
                                    <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                        <span className="text-xs font-medium text-gray-400">Por {recipe.username}</span>
                                        {recipe.tiempo_preparacion && (
                                            <div className="flex items-center text-gray-500 text-xs">
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                {recipe.tiempo_preparacion} min
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))
                ) : queryParam ? (
                    <div className="col-span-full py-20 text-center">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-orange-50 text-orange-600 mb-4">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No encontramos nada</h3>
                        <p className="text-gray-500">Intenta con otro término de búsqueda</p>
                    </div>
                ) : (
                    <div className="col-span-full py-32 text-center border-2 border-dashed border-gray-100 rounded-3xl">
                        <p className="text-gray-400 text-lg">Ingresa un término para comenzar la búsqueda</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<div className="text-center py-20">Cargando buscador...</div>}>
            <SearchResults />
        </Suspense>
    );
}

