"use client";

import { useEffect, useState, use } from "react";
import { recipeService, Recipe } from "@/services/recipeService";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { generateGoogleCalendarUrl } from "@/utils/calendarUtils";

export default function RecipeDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Next.js client components receive params as a prop.
    // In Next.js 15+, params is a Promise.
    const { id } = use(params);
    const recipeId = id;

    const { user, token } = useAuth();
    const router = useRouter();

    const [isEditing, setIsEditing] = useState(false);
    const [editFormData, setEditFormData] = useState<Partial<Recipe>>({});

    // Helper state for handling dynamic lists during edit
    const [editIngredients, setEditIngredients] = useState<{ name: string, cantidad: number, unidad: string }[]>([]);
    const [editSteps, setEditSteps] = useState<string[]>([]);
    const [editTipoCocina, setEditTipoCocina] = useState<string>("");

    useEffect(() => {
        const fetchRecipe = async () => {
            try {
                const data = await recipeService.getRecipeById(recipeId);
                setRecipe(data);
            } catch (err: any) {
                console.error(err);
                setError("No se pudo cargar la receta. " + (err.message || ""));
            } finally {
                setLoading(false);
            }
        };

        if (recipeId) {
            fetchRecipe();
        }
    }, [recipeId]);

    const startEditing = () => {
        if (!recipe) return;
        setEditFormData({ ...recipe });

        // Convert ingredients map to array
        const ingArray = Object.entries(recipe.ingredientes || {}).map(([name, details]) => ({
            name,
            cantidad: details.cantidad,
            unidad: details.unidad
        }));
        setEditIngredients(ingArray);

        // Convert steps map to array (sorted by key)
        const stepsArray = Object.entries(recipe.pasos || {})
            .sort(([a], [b]) => parseInt(a) - parseInt(b))
            .map(([_, text]) => text);
        setEditSteps(stepsArray);

        setEditTipoCocina((recipe.tipo_cocina || []).join(", "));
        setIsEditing(true);
    };

    const cancelEditing = () => {
        setIsEditing(false);
        setEditFormData({});
    };

    const handleSave = async () => {
        if (!recipe || !token) return;

        try {
            // Reconstruct ingredients object
            const newIngredientes: Record<string, { cantidad: number; unidad: string }> = {};
            editIngredients.forEach(ing => {
                if (ing.name.trim()) {
                    newIngredientes[ing.name.trim()] = {
                        cantidad: ing.cantidad,
                        unidad: ing.unidad
                    };
                }
            });

            // Reconstruct steps object
            const newPasos: Record<string, string> = {};
            editSteps.forEach((step, index) => {
                if (step.trim()) {
                    newPasos[(index + 1).toString()] = step.trim();
                }
            });

            const updatedData: Partial<Recipe> = {
                ...editFormData,
                ingredientes: newIngredientes,
                pasos: newPasos,
                tipo_cocina: editTipoCocina.split(",").map(s => s.trim()).filter(Boolean)
            };

            // Remove id fields from update data just in case
            delete (updatedData as any).id;
            delete (updatedData as any)._id;
            delete (updatedData as any).usuario_id;
            delete (updatedData as any).username;
            // Name is read-only per requirements, ensure we don't send it if not needed or it's same
            // actually if we send it it's fine, but UI is read-only.

            const result = await recipeService.updateRecipe(recipeId, updatedData, token);
            setRecipe(result);
            setIsEditing(false);
        } catch (err: any) {
            console.error(err);
            alert("Error al guardar: " + err.message);
        }
    };

    // --- Form Handlers ---

    const handleIngredientChange = (index: number, field: string, value: string | number) => {
        const newIngs = [...editIngredients];
        (newIngs[index] as any)[field] = value;
        setEditIngredients(newIngs);
    };

    const removeIngredient = (index: number) => {
        setEditIngredients(editIngredients.filter((_, i) => i !== index));
    };

    const addIngredient = () => {
        setEditIngredients([...editIngredients, { name: "", cantidad: 0, unidad: "" }]);
    };

    const handleStepChange = (index: number, value: string) => {
        const newSteps = [...editSteps];
        newSteps[index] = value;
        setEditSteps(newSteps);
    };

    const removeStep = (index: number) => {
        setEditSteps(editSteps.filter((_, i) => i !== index));
    };

    const addStep = () => {
        setEditSteps([...editSteps, ""]);
    };

    if (loading) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12 flex justify-center">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="h-12 w-12 bg-gray-200 rounded-full mb-4"></div>
                    <div className="h-4 w-48 bg-gray-200 rounded"></div>
                </div>
            </div>
        );
    }

    if (error || !recipe) {
        return (
            <div className="max-w-4xl mx-auto px-4 py-12 text-center text-red-600">
                <h2 className="text-2xl font-bold mb-2">Error</h2>
                <p>{error || "Receta no encontrada"}</p>
                <Link href="/" className="text-orange-600 hover:underline mt-4 inline-block">
                    Volver al inicio
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Header / Actions */}
            <div className="flex justify-between items-center mb-6">
                {!isEditing ? (
                    <>
                        <div className="flex-1"></div> {/* Spacer */}
                        {user && recipe && user.username === recipe.username && (
                            <button
                                onClick={startEditing}
                                className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition"
                            >
                                Editar Receta
                            </button>
                        )}
                    </>
                ) : (
                    <div className="flex justify-end gap-3 w-full">
                        <button
                            onClick={cancelEditing}
                            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={handleSave}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                        >
                            Guardar Cambios
                        </button>
                    </div>
                )}
            </div>

            {isEditing ? (
                // --- UPDATE FORM MODE ---
                <div className="space-y-8 animate-in fade-in duration-300">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nombre (No editable)</label>
                        <input
                            type="text"
                            value={editFormData.nombre || ""}
                            disabled
                            className="mt-1 block w-full bg-gray-100 border border-gray-300 rounded-md py-2 px-3 text-gray-500 shadow-sm sm:text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Imagen URL</label>
                        <input
                            type="text"
                            value={editFormData.image_url || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, image_url: e.target.value })}
                            className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Descripción</label>
                        <textarea
                            rows={3}
                            value={editFormData.descripcion || ""}
                            onChange={(e) => setEditFormData({ ...editFormData, descripcion: e.target.value })}
                            className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Tipos de Cocina (separados por coma)</label>
                            <input
                                type="text"
                                value={editTipoCocina}
                                onChange={(e) => setEditTipoCocina(e.target.value)}
                                className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Tiempo Preparación (min)</label>
                            <input
                                type="number"
                                value={editFormData.tiempo_preparacion || 0}
                                onChange={(e) => setEditFormData({ ...editFormData, tiempo_preparacion: parseInt(e.target.value) || 0 })}
                                className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3 shadow-sm focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                            />
                        </div>
                    </div>

                    {/* Ingredients Edit */}
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Ingredientes</h3>
                        <div className="space-y-2">
                            {editIngredients.map((ing, idx) => (
                                <div key={idx} className="flex gap-2 items-center">
                                    <input
                                        type="text"
                                        placeholder="Nombre"
                                        value={ing.name}
                                        onChange={(e) => handleIngredientChange(idx, 'name', e.target.value)}
                                        className="flex-1 border border-gray-300 rounded-md py-1 px-2 text-sm"
                                    />
                                    <input
                                        type="number"
                                        placeholder="Cant."
                                        value={ing.cantidad}
                                        onChange={(e) => handleIngredientChange(idx, 'cantidad', parseFloat(e.target.value))}
                                        className="w-20 border border-gray-300 rounded-md py-1 px-2 text-sm"
                                    />
                                    <input
                                        type="text"
                                        placeholder="Unidad"
                                        value={ing.unidad}
                                        onChange={(e) => handleIngredientChange(idx, 'unidad', e.target.value)}
                                        className="w-20 border border-gray-300 rounded-md py-1 px-2 text-sm"
                                    />
                                    <button onClick={() => removeIngredient(idx)} className="text-red-500 hover:text-red-700">✕</button>
                                </div>
                            ))}
                        </div>
                        <button onClick={addIngredient} className="mt-2 text-sm text-orange-600 hover:text-orange-800 font-medium">+ Añadir Ingrediente</button>
                    </div>

                    {/* Steps Edit */}
                    <div>
                        <h3 className="text-lg font-medium text-gray-900 mb-2">Pasos</h3>
                        <div className="space-y-2">
                            {editSteps.map((step, idx) => (
                                <div key={idx} className="flex gap-2 items-start">
                                    <span className="mt-2 text-gray-500 font-bold w-6">{idx + 1}.</span>
                                    <textarea
                                        rows={2}
                                        value={step}
                                        onChange={(e) => handleStepChange(idx, e.target.value)}
                                        className="flex-1 border border-gray-300 rounded-md py-1 px-2 text-sm"
                                    />
                                    <button onClick={() => removeStep(idx)} className="mt-2 text-red-500 hover:text-red-700">✕</button>
                                </div>
                            ))}
                        </div>
                        <button onClick={addStep} className="mt-2 text-sm text-orange-600 hover:text-orange-800 font-medium">+ Añadir Paso</button>
                    </div>

                </div>
            ) : (
                <>
                    {/* Header Image */}
                    <div className={`h-96 w-full rounded-2xl mb-8 flex items-center justify-center overflow-hidden ${!recipe.image_url ? 'bg-gray-200 text-gray-400' : ''}`}>
                        {recipe.image_url ? (
                            <img src={recipe.image_url} alt={recipe.nombre} className="w-full h-full object-cover" />
                        ) : (
                            <span>Sin imagen de portada</span>
                        )}
                    </div>

                    {/* Title and Meta */}
                    <div className="mb-8">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                            <div>
                                <h1 className="text-4xl font-bold mb-2 text-gray-900">{recipe.nombre}</h1>
                                <p className="text-gray-500 mb-4">
                                    Creado por <span className="font-semibold text-orange-600">{recipe.username}</span>
                                </p>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {recipe.tipo_cocina && recipe.tipo_cocina.map((tipo, idx) => (
                                        <span key={idx} className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                                            {tipo}
                                        </span>
                                    ))}
                                    {recipe.tiempo_preparacion && (
                                        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                                            ⏱ {recipe.tiempo_preparacion} min
                                        </span>
                                    )}
                                </div>
                            </div>
                            {/* Future actions: Favorite, Edit (if owner) */}
                            <button
                                onClick={() => {
                                    const url = generateGoogleCalendarUrl(recipe.nombre, window.location.href);
                                    window.open(url, '_blank');
                                }}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
                            >
                                📅 Planificar para Hoy
                            </button>
                        </div>

                        {recipe.descripcion && (
                            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 italic text-gray-700">
                                {recipe.descripcion}
                            </div>
                        )}
                    </div>

                    {/* Content Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {/* Ingredients Column */}
                        <div className="md:col-span-1">
                            <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-orange-100">Ingredientes</h2>
                            <ul className="space-y-3">
                                {Object.entries(recipe.ingredientes || {}).map(([nombre, detalles], idx) => (
                                    <li key={idx} className="flex items-start bg-white p-3 rounded shadow-sm border border-gray-100">
                                        <div className="h-2 w-2 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span className="text-gray-700">
                                            <span className="font-medium text-gray-900 capitalize">{nombre}</span>
                                            {detalles && (detalles.cantidad > 0 || detalles.unidad) && (
                                                <span className="text-gray-500 text-sm block">
                                                    {detalles.cantidad > 0 ? detalles.cantidad : ""} {detalles.unidad}
                                                </span>
                                            )}
                                        </span>
                                    </li>
                                ))}
                                {Object.keys(recipe.ingredientes || {}).length === 0 && (
                                    <li className="text-gray-500 italic">No hay ingredientes listados.</li>
                                )}
                            </ul>
                        </div>

                        {/* Steps Column */}
                        <div className="md:col-span-2">
                            <h2 className="text-2xl font-bold mb-6 pb-2 border-b-2 border-orange-100">Pasos a seguir</h2>
                            <div className="space-y-6">
                                {recipe.pasos && Object.entries(recipe.pasos)
                                    .sort(([a], [b]) => parseInt(a) - parseInt(b))
                                    .map(([stepNum, instruction], idx) => (
                                        <div key={stepNum} className="flex gap-4">
                                            <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-orange-100 text-orange-600 font-bold text-lg">
                                                {stepNum}
                                            </div>
                                            <div className="flex-grow pt-1">
                                                <p className="text-gray-700 leading-relaxed">{instruction}</p>
                                            </div>
                                        </div>
                                    ))}
                                {(!recipe.pasos || Object.keys(recipe.pasos).length === 0) && (
                                    <p className="text-gray-500 italic">No hay pasos registrados.</p>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
