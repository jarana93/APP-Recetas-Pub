import Link from "next/link";

export default function Home() {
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
        <div className="flex justify-center gap-4">
          <Link href="/search" className="bg-orange-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-700 transition shadow-lg shadow-orange-200">
            Explorar Recetas
          </Link>
          <Link href="/register" className="bg-white text-orange-600 border-2 border-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-50 transition">
            Unirse Ahora
          </Link>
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
