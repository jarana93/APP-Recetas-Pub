"use client";

import { useState } from "react";
import { userService } from "@/services/userService";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function RegisterPage() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            // 1. Registrar usuario
            await userService.register(username, email, password);

            // 2. Auto-login tras registro exitoso
            // Nota: En un flujo real, quizás quieras pedir login manual o verificar email.
            // Para simplificar, intentamos login directo si el backend lo permite, 
            // o redirigimos a login. Aquí haremos login directo.
            const response = await userService.login(email, password);
            const user = { username, email }; // El backend devuelve token, construimos usuario basico

            login(response.access_token, user);

            // 3. Redirigir a la home
            router.push("/");
        } catch (err) {
            setError("Error al registrarse. Verifica los datos.");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-md border">
            <h1 className="text-2xl font-bold text-center mb-6 text-black">Registrarse</h1>
            {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
            <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                    <label className="block text-sm font-medium text-black">Usuario</label>
                    <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 p-2 border text-black"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-black">Email</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 p-2 border text-black"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-black">Contraseña</label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-orange-500 focus:ring-orange-500 p-2 border text-black"
                    />
                </div>
                <button type="submit" className="w-full bg-orange-600 text-white py-2 rounded-md hover:bg-orange-700 transition">
                    Crear cuenta
                </button>
            </form>
        </div>
    );
}
