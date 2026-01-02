"use client";

import { useState } from "react";
import { userService } from "@/services/userService";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        try {
            const response = await userService.login(email, password);

            // TODO: Idealmente el endpoint de login devolvía info del usuario o hacíamos otra llamada a /me
            // Por ahora asumimos algo básico o guardamos el email si el token no lleva info decodificable en frontend fácilmente sin lib externa
            const user = { username: "Usuario", email };

            login(response.access_token, user);
            router.push("/");
        } catch (err) {
            setError("Credenciales inválidas");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-md border">
            <h1 className="text-2xl font-bold text-center mb-6 text-black">Iniciar Sesión</h1>
            {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}
            <form className="space-y-4" onSubmit={handleSubmit}>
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
                    Entrar
                </button>
            </form>
        </div>
    );
}
