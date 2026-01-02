export default function SearchPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold mb-8">Buscar Recetas</h1>
            <div className="flex gap-4 mb-8">
                <input
                    type="text"
                    placeholder="Nombre, ingredientes, tipo de cocina..."
                    className="flex-grow p-3 rounded-lg border focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none text-black"
                />
                <button className="bg-orange-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-orange-700 transition">
                    Buscar
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Aquí irán los resultados */}
                <p className="text-gray-500 col-span-3 text-center py-20 border-2 border-dashed rounded-xl">
                    Ingresa un término para comenzar la búsqueda
                </p>
            </div>
        </div>
    );
}
