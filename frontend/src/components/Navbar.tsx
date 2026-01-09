"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useEffect, useState } from "react";

export default function Navbar() {
    const { isAuthenticated, logout, user } = useAuth();
    const [mounted, setMounted] = useState(false);

    // Evitar errores de hidratación asegurando que el contenido del cliente
    // solo se renderice después del montaje inicial.
    useEffect(() => {
        setMounted(true);
    }, []);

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
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        {!mounted ? null : isAuthenticated ? (
                            <>
                                <span className="text-gray-700 text-sm">Hola, {user?.username}</span>
                                <Link href="/recipe/create" className="bg-green-600 text-white px-3 py-2 rounded-md text-sm font-medium hover:bg-green-700 transition">
                                    Nueva Receta
                                </Link>
                                <Link href="/profile" className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Perfil
                                </Link>
                                <button
                                    onClick={logout}
                                    className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium"
                                >
                                    Cerrar Sesión
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="text-gray-600 hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium">
                                    Login
                                </Link>
                                <Link href="/register" className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-700 transition">
                                    Registrarse
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
