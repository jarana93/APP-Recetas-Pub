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
    const { isAuthenticated, token, loading: authLoading } = useAuth();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [tiempoPreparacion, setTiempoPreparacion] = useState("");
    const [tipoCocina, setTipoCocina] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [file, setFile] = useState<File | null>(null);

    const [ingredientes, setIngredientes] = useState<IngredientInput[]>([
        { nombre: "", cantidad: "", unidad: "" }
    ]);
    const [pasos, setPasos] = useState<string[]>([""]);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        if (mounted && !authLoading && !isAuthenticated) {
            router.push("/login");
        }
    }, [isAuthenticated, authLoading, mounted, router]);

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

            let finalImageUrl = imageUrl;
            if (file) {
                finalImageUrl = await recipeService.uploadImage(file);
            }

            const recipeData = {
                nombre,
                descripcion,
                tiempo_preparacion: parseInt(tiempoPreparacion) || 0,
                tipo_cocina: tipoCocina.split(",").map(t => t.trim()).filter(Boolean),
                image_url: finalImageUrl,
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

    if (!mounted || authLoading) return null;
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
                        <div>
                            <label className="block text-sm font-medium text-black mb-1">Imagen de la Receta</label>

                            <div className="flex flex-col gap-4">
                                {!file && !imageUrl ? (
                                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <svg className="w-8 h-8 mb-3 text-gray-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                                            </svg>
                                            <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Haz clic para subir imagen</span></p>
                                            <p className="text-xs text-gray-500">SVG, PNG, JPG (MAX. 5MB)</p>
                                        </div>
                                        <input
                                            type="file"
                                            className="hidden"
                                            accept="image/*"
                                            onChange={(e) => {
                                                if (e.target.files && e.target.files[0]) {
                                                    setFile(e.target.files[0]);
                                                    // Clear existing imageUrl if any
                                                    setImageUrl("");
                                                }
                                            }}
                                        />
                                    </label>
                                ) : (
                                    <div className="relative w-full h-64 rounded-lg overflow-hidden border border-gray-300 group">
                                        <img
                                            src={file ? URL.createObjectURL(file) : imageUrl}
                                            alt="Preview"
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setFile(null);
                                                    setImageUrl("");
                                                }}
                                                className="bg-white text-red-600 px-4 py-2 rounded-full font-medium hover:bg-red-50 transition"
                                            >
                                                Eliminar Imagen
                                            </button>
                                        </div>
                                    </div>
                                )}

                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                                        <div className="w-full border-t border-gray-300"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-2 bg-white text-gray-500">O usa una URL</span>
                                    </div>
                                </div>

                                <input
                                    type="url"
                                    value={imageUrl}
                                    onChange={(e) => {
                                        setImageUrl(e.target.value);
                                        setFile(null);
                                    }}
                                    className="w-full px-3 py-2 border border-gray-300 text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                                    placeholder="https://ejemplo.com/imagen.jpg"
                                />
                            </div>
                        </div>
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
