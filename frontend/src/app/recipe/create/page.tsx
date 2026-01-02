"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { recipeService } from "@/services/recipeService";

interface IngredientInput {
    nombre: string;
    cantidad: string;
    unidad: string;
}

export default function CreateRecipePage() {
    const { isAuthenticated, token } = useAuth();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [tiempoPreparacion, setTiempoPreparacion] = useState("");
    const [tipoCocina, setTipoCocina] = useState("");
    const [imageUrl, setImageUrl] = useState("");

    const [ingredientes, setIngredientes] = useState<IngredientInput[]>([
        { nombre: "", cantidad: "", unidad: "" }
    ]);
    const [pasos, setPasos] = useState<string[]>([""]);

    useEffect(() => {
        if (!isAuthenticated && !localStorage.getItem("token")) {
            router.push("/login");
        }
    }, [isAuthenticated, router]);

    const handleAddIngredient = () => {
        setIngredientes([...ingredientes, { nombre: "", cantidad: "", unidad: "" }]);
    };

    const handleRemoveIngredient = (index: number) => {
        const newIngredientes = [...ingredientes];
        newIngredientes.splice(index, 1);
        setIngredientes(newIngredientes);
    };

    const handleIngredientChange = (index: number, field: keyof IngredientInput, value: string) => {
        const newIngredientes = [...ingredientes];
        newIngredientes[index][field] = value;
        setIngredientes(newIngredientes);
    };

    const handleAddStep = () => {
        setPasos([...pasos, ""]);
    };

    const handleRemoveStep = (index: number) => {
        const newPasos = [...pasos];
        newPasos.splice(index, 1);
        setPasos(newPasos);
    };

    const handleStepChange = (index: number, value: string) => {
        const newPasos = [...pasos];
        newPasos[index] = value;
        setPasos(newPasos);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            if (!token) throw new Error("No estás autenticado");

            // Transformar ingredientes a formato backend (Dict[str, {cantidad, unidad}])
            const ingredientesDict: Record<string, { cantidad: number; unidad: string }> = {};
            ingredientes.forEach(ing => {
                if (ing.nombre.trim()) {
                    ingredientesDict[ing.nombre] = {
                        cantidad: parseFloat(ing.cantidad) || 0,
                        unidad: ing.unidad
                    };
                }
            });

            // Transformar pasos a formato backend (Dict[str, str] indexados "1", "2"...)
            const pasosDict: Record<string, string> = {};
            pasos.forEach((paso, index) => {
                if (paso.trim()) {
                    pasosDict[(index + 1).toString()] = paso;
                }
            });

            const recipeData = {
                nombre,
                descripcion,
                tiempo_preparacion: parseInt(tiempoPreparacion) || 0,
                tipo_cocina: tipoCocina.split(",").map(t => t.trim()).filter(Boolean),
                image_url: imageUrl,
                ingredientes: ingredientesDict,
                pasos: pasosDict
            };

            await recipeService.createRecipe(recipeData, token);
            router.push("/profile"); // O redirigir a la receta creada
        } catch (err: any) {
            setError(err.message || "Error al crear la receta");
        } finally {
            setLoading(false);
        }
    };

    if (!isAuthenticated) return null;

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-gray-800">Crear Nueva Receta</h1>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-white shadow-md rounded-lg p-6 space-y-4">
                    <h2 className="text-xl font-semibold border-b pb-2 mb-4">Información Básica</h2>

                    <div>
                        <label className="block text-sm font-medium text-black mb-1">Nombre de la Receta</label>
                        <input
                            type="text"
                            required
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            placeholder="Ej: Paella Valenciana"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-black mb-1">Descripción</label>
                        <textarea
                            value={descripcion}
                            onChange={(e) => setDescripcion(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            rows={3}
                            placeholder="Breve descripción de la receta..."
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-black mb-1">Tiempo de Preparación (minutos)</label>
                            <input
                                type="number"
                                value={tiempoPreparacion}
                                onChange={(e) => setTiempoPreparacion(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-black mb-1">Tipo de Cocina (separado por comas)</label>
                            <input
                                type="text"
                                value={tipoCocina}
                                onChange={(e) => setTipoCocina(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                                placeholder="Ej: Española, Mediterránea"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-black mb-1">URL de Imagen</label>
                        <input
                            type="url"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                            placeholder="https://ejemplo.com/imagen.jpg"
                        />
                    </div>
                </div>

                <div className="bg-white shadow-md rounded-lg p-6 space-y-4">
                    <div className="flex justify-between items-center border-b pb-2 mb-4">
                        <h2 className="text-xl font-semibold">Ingredientes</h2>
                    </div>

                    {ingredientes.map((ing, index) => (
                        <div key={index} className="flex gap-2 items-start">
                            <div className="flex-grow">
                                <input
                                    type="text"
                                    placeholder="Ingrediente (ej: Arroz)"
                                    value={ing.nombre}
                                    onChange={(e) => handleIngredientChange(index, "nombre", e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md text-sm"
                                />
                            </div>
                            <div className="w-24">
                                <input
                                    type="number"
                                    placeholder="Cant."
                                    value={ing.cantidad}
                                    onChange={(e) => handleIngredientChange(index, "cantidad", e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md text-sm"
                                />
                            </div>
                            <div className="w-24">
                                <input
                                    type="text"
                                    placeholder="Unidad"
                                    value={ing.unidad}
                                    onChange={(e) => handleIngredientChange(index, "unidad", e.target.value)}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md text-sm"
                                />
                            </div>
                            {ingredientes.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => handleRemoveIngredient(index)}
                                    className="text-red-500 hover:text-red-700 px-2 py-2"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={handleAddIngredient}
                        className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                    >
                        + Añadir ingrediente
                    </button>
                </div>

                <div className="bg-white shadow-md rounded-lg p-6 space-y-4">
                    <div className="flex justify-between items-center border-b pb-2 mb-4">
                        <h2 className="text-xl font-semibold">Pasos</h2>
                    </div>

                    {pasos.map((paso, index) => (
                        <div key={index} className="flex gap-2 items-start">
                            <span className="mt-2 text-gray-500 font-medium w-6">{index + 1}.</span>
                            <textarea
                                value={paso}
                                onChange={(e) => handleStepChange(index, e.target.value)}
                                className="flex-grow px-3 py-2 border border-gray-300 text-black rounded-md text-sm"
                                rows={2}
                                placeholder={`Describe el paso ${index + 1}`}
                            />
                            {pasos.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => handleRemoveStep(index)}
                                    className="text-red-500 hover:text-red-700 px-2 py-2"
                                >
                                    ✕
                                </button>
                            )}
                        </div>
                    ))}
                    <button
                        type="button"
                        onClick={handleAddStep}
                        className="text-sm text-orange-600 hover:text-orange-700 font-medium"
                    >
                        + Añadir paso
                    </button>
                </div>

                <div className="flex justify-end gap-4">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
                    >
                        Cancelar
                    </button>
                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition disabled:opacity-50"
                    >
                        {loading ? "Creando..." : "Crear Receta"}
                    </button>
                </div>
            </form>
        </div>
    );
}
