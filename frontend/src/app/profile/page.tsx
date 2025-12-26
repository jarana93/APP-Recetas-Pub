export default function ProfilePage() {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white rounded-xl shadow-sm border p-8 mb-8">
                <h1 className="text-3xl font-bold mb-2">Mi Perfil</h1>
                <p className="text-gray-600">Gestiona tus recetas publicadas</p>
            </div>

            <h2 className="text-2xl font-bold mb-6">Mis Recetas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <p className="col-span-full text-center py-20 text-gray-400">
                    Aún no has creado ninguna receta.
                </p>
            </div>
        </div>
    );
}
