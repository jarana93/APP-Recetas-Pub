"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { recipeService, Recipe } from "@/services/recipeService";

export default function Home() {
  const [query, setQuery] = useState("");
  const [randomRecipes, setRandomRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchRandomRecipes = async () => {
      try {
        const recipes = await recipeService.getRandomRecipes(3);
        setRandomRecipes(recipes);
      } catch (error) {
        console.error("Error fetching random recipes:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchRandomRecipes();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    } else {
      router.push("/search");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      {/* Hero Section */}
      <section className="text-center mb-20">
        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6">
          Descubre y Comparte <span className="text-orange-600">Recetas Increíbles</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
          La mayor comunidad de amantes de la cocina. Encuentra inspiración para tu próxima comida o comparte tus secretos culinarios.
        </p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <form
            onSubmit={handleSearch}
            className="flex w-full max-w-md bg-white border-2 border-orange-100 rounded-xl overflow-hidden shadow-sm focus-within:border-orange-600 transition-colors"
          >
            <input
              type="text"
              placeholder="¿Qué quieres cocinar?"
              className="flex-grow px-4 py-3 text-gray-700 focus:outline-none"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              suppressHydrationWarning
            />
            <button
              type="submit"
              className="bg-orange-600 text-white px-6 py-3 font-bold hover:bg-orange-700 transition"
            >
              Buscar
            </button>
          </form>
          <div className="flex gap-4">
            <Link href="/search" className="bg-orange-50 text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-100 transition">
              Explorar Todas
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Recipes Section */}
      <section>
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Nuestras Recetas</h2>
            <p className="text-gray-500 mt-2">¿Qué quieres cocinar hoy?</p>
          </div>
          <Link href="/search" className="text-orange-600 font-semibold hover:underline">
            Ver todas &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="bg-gray-100 animate-pulse h-80 rounded-2xl border"></div>
            ))
          ) : randomRecipes.length > 0 ? (
            randomRecipes.map((recipe) => (
              <Link
                key={recipe.id}
                href={`/recipe/${recipe.id}`}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-video relative overflow-hidden bg-gray-100">
                  {recipe.image_url ? (
                    <img
                      src={recipe.image_url}
                      alt={recipe.nombre}
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-orange-600 uppercase tracking-wider">
                      {recipe.tipo_cocina?.[0] || "General"}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                    {recipe.nombre}
                  </h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">
                    {recipe.descripcion}
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-700 font-medium font-serif italic">por {recipe.username}</span>
                    <div className="flex items-center text-orange-600 font-semibold">
                      <span>Ver receta</span>
                      <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500 py-20 bg-gray-50 rounded-2xl">
              No hay recetas disponibles todavía.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
