export default function RecipeDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="h-96 w-full bg-gray-200 rounded-2xl mb-8 flex items-center justify-center text-gray-400">
                Sin imagen de portada
            </div>

            <div className="flex justify-between items-start mb-6">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Título de la Receta</h1>
                    <div className="flex gap-2 mb-4">
                        <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">Española</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-1">
                    <h2 className="text-2xl font-bold mb-4">Ingredientes</h2>
                    <ul className="space-y-2 text-gray-700">
                        <li>• Cargando ingredientes...</li>
                    </ul>
                </div>

                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold mb-4">Pasos a seguir</h2>
                    <div className="space-y-6 text-gray-700">
                        <p>Cargando pasos...</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
