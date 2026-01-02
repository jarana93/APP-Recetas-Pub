"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [query, setQuery] = useState("");
  const router = useRouter();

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
            <h2 className="text-3xl font-bold text-gray-900">Recetas Recientes</h2>
            <p className="text-gray-500 mt-2">Lo último que ha salido de nuestros fogones</p>
          </div>
          <Link href="/search" className="text-orange-600 font-semibold hover:underline">
            Ver todas &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Placeholder for recipe cards */}
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-100 animate-pulse h-80 rounded-2xl border"></div>
          ))}
        </div>
      </section>
    </div>
  );
}
