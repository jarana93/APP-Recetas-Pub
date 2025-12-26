import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="border-b bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-2xl font-bold text-orange-600">
                            RecetasApp
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            <Link href="/search" className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium">
                                Buscar
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link href="/login" className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium">
                            Login
                        </Link>
                        <Link href="/register" className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-700 transition">
                            Registrarse
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
