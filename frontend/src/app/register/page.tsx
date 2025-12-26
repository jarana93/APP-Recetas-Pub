export default function RegisterPage() {
    return (
        <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-md border">
            <h1 className="text-2xl font-bold text-center mb-6">Registrarse</h1>
            <form className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Usuario</label>
                    <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <input type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Contraseña</label>
                    <input type="password" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500" />
                </div>
                <button type="submit" className="w-full bg-orange-600 text-white py-2 rounded-md hover:bg-orange-700 transition">
                    Crear cuenta
                </button>
            </form>
        </div>
    );
}
